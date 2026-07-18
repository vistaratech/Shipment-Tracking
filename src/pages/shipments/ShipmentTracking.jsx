import { useState, useEffect, useRef, Suspense } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Sphere, Line, Html } from '@react-three/drei';
import * as THREE from 'three';
import {
  Globe, Ship, Plane, Truck, MapPin, Clock, Package, CheckCircle,
  ChevronDown, ChevronUp, FileText, Image, MessageSquare, User,
  AlertTriangle, Navigation
} from 'lucide-react';
import db from '../../database/db';
import { HealthBadge, ShippingMethodBadge } from '../../components/ui/Badge';
import { SHIPMENT_STAGES, STAGE_MAP, ROUTE_POINTS } from '../../config/constants';
import { format, formatDistanceToNow } from 'date-fns';

/* ─── 3D Globe Helpers ────────────────────────────────────────────────────── */
function latLngToVector3(lat, lng, radius = 2.02) {
  const phi = (90 - lat) * (Math.PI / 180);
  const theta = (lng + 180) * (Math.PI / 180);
  return new THREE.Vector3(
    -(radius * Math.sin(phi) * Math.cos(theta)),
    radius * Math.cos(phi),
    radius * Math.sin(phi) * Math.sin(theta)
  );
}

function createCurve(start, end, segments = 64) {
  const vStart = latLngToVector3(start.lat, start.lng);
  const vEnd = latLngToVector3(end.lat, end.lng);
  const mid = vStart.clone().add(vEnd).multiplyScalar(0.5);
  const dist = vStart.distanceTo(vEnd);
  mid.normalize().multiplyScalar(2.02 + dist * 0.25);
  const curve = new THREE.QuadraticBezierCurve3(vStart, mid, vEnd);
  return curve.getPoints(segments);
}

/* ─── Earth Globe ──────────────────────────────────────────────────────────── */
function EarthGlobe() {
  const meshRef = useRef();
  useFrame((_, delta) => {
    if (meshRef.current) meshRef.current.rotation.y += delta * 0.03;
  });

  return (
    <group ref={meshRef}>
      {/* Ocean sphere */}
      <Sphere args={[2, 64, 64]}>
        <meshPhongMaterial color="#0a1628" transparent opacity={0.95} />
      </Sphere>
      {/* Atmosphere glow */}
      <Sphere args={[2.15, 32, 32]}>
        <meshBasicMaterial color="#4F63F4" transparent opacity={0.04} side={THREE.BackSide} />
      </Sphere>
      {/* Grid lines */}
      {Array.from({ length: 12 }, (_, i) => {
        const lat = -90 + (i + 1) * (180 / 13);
        const pts = [];
        for (let lng = -180; lng <= 180; lng += 5) {
          pts.push(latLngToVector3(lat, lng));
        }
        return <Line key={`lat-${i}`} points={pts} color="#1a2a4a" lineWidth={0.5} />;
      })}
      {Array.from({ length: 24 }, (_, i) => {
        const lng = -180 + i * 15;
        const pts = [];
        for (let lat = -90; lat <= 90; lat += 5) {
          pts.push(latLngToVector3(lat, lng));
        }
        return <Line key={`lng-${i}`} points={pts} color="#1a2a4a" lineWidth={0.5} />;
      })}
      {/* Continents approx outlines — key points */}
      {[
        { lat: 35, lng: 105, label: 'China', color: '#F59E0B' },
        { lat: 20, lng: 78, label: 'India', color: '#10B981' },
      ].map((c) => (
        <mesh key={c.label} position={latLngToVector3(c.lat, c.lng, 2.01).toArray()}>
          <sphereGeometry args={[0.08, 16, 16]} />
          <meshBasicMaterial color={c.color} />
          <Html distanceFactor={6} style={{ pointerEvents: 'none' }}>
            <div style={{ color: c.color, fontSize: 11, fontWeight: 700, textShadow: '0 0 6px rgba(0,0,0,0.8)', whiteSpace: 'nowrap' }}>
              {c.label}
            </div>
          </Html>
        </mesh>
      ))}
    </group>
  );
}

/* ─── Route Arc ────────────────────────────────────────────────────────────── */
function RouteArc({ from, to, color = '#4F63F4', progress = 1 }) {
  const points = createCurve(from, to);
  const visiblePoints = points.slice(0, Math.floor(points.length * progress));

  return (
    <>
      {/* Full route (dimmed) */}
      <Line points={points} color={color} lineWidth={1.5} transparent opacity={0.15} />
      {/* Progress route */}
      {visiblePoints.length > 1 && (
        <Line points={visiblePoints} color={color} lineWidth={2.5} />
      )}
    </>
  );
}

/* ─── Ship Marker ──────────────────────────────────────────────────────────── */
function ShipMarker({ lat, lng, label, method = 'sea' }) {
  const pos = latLngToVector3(lat, lng, 2.06);
  const ref = useRef();

  useFrame((state) => {
    if (ref.current) {
      ref.current.position.y = pos.y + Math.sin(state.clock.elapsedTime * 2) * 0.015;
    }
  });

  const emoji = method === 'air' ? '✈️' : method === 'road' ? '🚛' : '🚢';

  return (
    <group ref={ref} position={pos.toArray()}>
      {/* Glow ring */}
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <ringGeometry args={[0.04, 0.06, 32]} />
        <meshBasicMaterial color="#4F63F4" transparent opacity={0.6} />
      </mesh>
      <Html distanceFactor={5} style={{ pointerEvents: 'none' }}>
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: 20 }}>{emoji}</div>
          <div style={{
            background: 'rgba(15,18,30,0.85)', color: '#fff', padding: '2px 8px',
            borderRadius: 6, fontSize: 10, fontWeight: 600, marginTop: 2,
            border: '1px solid rgba(79,99,244,0.3)', whiteSpace: 'nowrap',
          }}>
            {label}
          </div>
        </div>
      </Html>
    </group>
  );
}

/* ─── Port Marker ──────────────────────────────────────────────────────────── */
function PortMarker({ lat, lng, name, type = 'port' }) {
  const pos = latLngToVector3(lat, lng, 2.02);
  const color = type === 'warehouse' ? '#8B5CF6' : '#06B6D4';

  return (
    <group position={pos.toArray()}>
      <mesh>
        <sphereGeometry args={[0.025, 16, 16]} />
        <meshBasicMaterial color={color} />
      </mesh>
      <Html distanceFactor={7} style={{ pointerEvents: 'none' }}>
        <div style={{
          color: color, fontSize: 9, fontWeight: 600, whiteSpace: 'nowrap',
          textShadow: '0 0 4px rgba(0,0,0,0.9)',
        }}>
          {name}
        </div>
      </Html>
    </group>
  );
}

/* ─── 3D Scene ─────────────────────────────────────────────────────────────── */
function TrackingScene({ shipment, routes }) {
  if (!shipment) return <EarthGlobe />;

  const stageIndex = SHIPMENT_STAGES.findIndex(s => s.id === shipment.current_status);
  const progress = Math.min((stageIndex + 1) / SHIPMENT_STAGES.length, 1);

  const origin = { lat: 22.5431, lng: 114.0579 }; // Shenzhen default
  const destination = shipment.destination_port?.includes('Mumbai')
    ? { lat: 19.076, lng: 72.8777 }
    : shipment.destination_port?.includes('Chennai')
      ? { lat: 13.0827, lng: 80.2707 }
      : { lat: 22.5726, lng: 88.3639 }; // Kolkata

  return (
    <>
      <EarthGlobe />
      <RouteArc from={origin} to={destination} progress={progress} />
      {/* Route waypoints */}
      {routes.map((r, i) => (
        <PortMarker key={i} lat={r.gps_lat} lng={r.gps_lng} name={r.location_name} type={r.location_type} />
      ))}
      {/* Current position */}
      {shipment.current_lat && shipment.current_lng && (
        <ShipMarker
          lat={shipment.current_lat}
          lng={shipment.current_lng}
          label={shipment.shipment_number}
          method={shipment.shipping_method}
        />
      )}
    </>
  );
}

/* ─── Main Page ────────────────────────────────────────────────────────────── */
export default function ShipmentTracking() {
  const [shipments, setShipments] = useState([]);
  const [selectedId, setSelectedId] = useState(null);
  const [shipment, setShipment] = useState(null);
  const [updates, setUpdates] = useState([]);
  const [routes, setRoutes] = useState([]);
  const [expandedStage, setExpandedStage] = useState(null);
  const [searchParams] = useSearchParams();

  useEffect(() => {
    db.shipments.toArray().then(data => {
      setShipments(data);
      const paramId = searchParams.get('shipment');
      if (paramId) {
        setSelectedId(Number(paramId));
      } else if (data.length > 0) {
        // Select first active shipment
        const active = data.find(s => s.current_status !== 'DELIVERED') || data[0];
        setSelectedId(active.id);
      }
    });
  }, []);

  useEffect(() => {
    if (!selectedId) return;
    db.shipments.get(selectedId).then(s => {
      setShipment(s);
      db.trackingUpdates.where('shipment_id').equals(selectedId).toArray().then(u => {
        setUpdates(u.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp)));
      });
      db.shipmentRoutes.where('shipment_id').equals(selectedId).toArray().then(r => {
        setRoutes(r.sort((a, b) => a.sequence - b.sequence));
      });
    });
  }, [selectedId]);

  const stageIndex = shipment ? SHIPMENT_STAGES.findIndex(s => s.id === shipment.current_status) : -1;

  return (
    <div className="animate-fade-in">
      <div className="page-header">
        <div>
          <h1 className="page-title"><Globe size={28} style={{ color: 'var(--accent-primary)' }} /> Live Tracking</h1>
          <p className="page-subtitle">Real-time 3D shipment tracking from China to India</p>
        </div>
      </div>

      <div className="tracking-page">
        {/* 3D Globe */}
        <div className="tracking-globe-container">
          <Canvas camera={{ position: [0, 0, 5.5], fov: 45 }}>
            <ambientLight intensity={0.4} />
            <directionalLight position={[5, 3, 5]} intensity={0.8} />
            <pointLight position={[-5, -3, -5]} intensity={0.3} color="#4F63F4" />
            <Suspense fallback={null}>
              <TrackingScene shipment={shipment} routes={routes} />
            </Suspense>
            <OrbitControls enableZoom enablePan={false} minDistance={3.5} maxDistance={8} autoRotate={!shipment} autoRotateSpeed={0.3} />
          </Canvas>

          {/* Overlay info */}
          {shipment && (
            <div className="tracking-globe-overlay">
              <div style={{
                background: 'rgba(10,12,18,0.85)', backdropFilter: 'blur(12px)',
                border: '1px solid rgba(255,255,255,0.08)', borderRadius: 'var(--radius-xl)',
                padding: 'var(--space-base)', minWidth: 200,
              }}>
                <div style={{ fontSize: 'var(--text-xs)', color: 'var(--text-tertiary)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                  Current Status
                </div>
                <div style={{ fontSize: 'var(--text-lg)', fontWeight: 700, color: 'var(--text-primary)', margin: '4px 0' }}>
                  {STAGE_MAP[shipment.current_status]?.label}
                </div>
                <div style={{ fontSize: 'var(--text-sm)', color: 'var(--text-secondary)' }}>
                  Stage {stageIndex + 1} of {SHIPMENT_STAGES.length}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Sidebar */}
        <div className="tracking-sidebar">
          {/* Shipment Selector */}
          <div className="tracking-shipment-select">
            <label className="form-label">Select Shipment</label>
            <select
              className="form-select"
              value={selectedId || ''}
              onChange={(e) => setSelectedId(Number(e.target.value))}
            >
              {shipments.map(s => (
                <option key={s.id} value={s.id}>{s.shipment_number}</option>
              ))}
            </select>
          </div>

          {/* Info Card */}
          {shipment && (
            <div className="tracking-info-card">
              {/* Header */}
              <div className="flex items-center justify-between" style={{ marginBottom: 'var(--space-lg)' }}>
                <div>
                  <div style={{ fontWeight: 800, fontFamily: 'var(--font-mono)', fontSize: 'var(--text-sm)' }}>{shipment.shipment_number}</div>
                  <div style={{ fontSize: 'var(--text-xs)', color: 'var(--text-tertiary)', marginTop: 2 }}>Order: {shipment.order_id}</div>
                </div>
                <div className="flex gap-sm">
                  <ShippingMethodBadge method={shipment.shipping_method} />
                  <HealthBadge health={shipment.health_status} />
                </div>
              </div>

              {/* ETA */}
              <div className="tracking-eta">
                <Clock size={20} style={{ color: 'var(--accent-primary)', flexShrink: 0 }} />
                <div>
                  <div className="tracking-eta-label">Estimated Delivery</div>
                  <div className="tracking-eta-value">
                    {shipment.estimated_delivery
                      ? format(new Date(shipment.estimated_delivery), 'dd MMM yyyy')
                      : 'TBD'}
                  </div>
                  {shipment.estimated_delivery && (
                    <div style={{ fontSize: 'var(--text-xs)', color: 'var(--text-secondary)' }}>
                      {formatDistanceToNow(new Date(shipment.estimated_delivery), { addSuffix: true })}
                    </div>
                  )}
                </div>
              </div>

              {/* Route info */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-md)', marginBottom: 'var(--space-lg)' }}>
                <div>
                  <div style={{ fontSize: 'var(--text-xs)', color: 'var(--text-tertiary)' }}>Origin</div>
                  <div style={{ fontSize: 'var(--text-sm)', fontWeight: 600 }}>{shipment.origin_port || 'N/A'}</div>
                </div>
                <div>
                  <div style={{ fontSize: 'var(--text-xs)', color: 'var(--text-tertiary)' }}>Destination</div>
                  <div style={{ fontSize: 'var(--text-sm)', fontWeight: 600 }}>{shipment.destination_port || 'N/A'}</div>
                </div>
                <div>
                  <div style={{ fontSize: 'var(--text-xs)', color: 'var(--text-tertiary)' }}>Vessel</div>
                  <div style={{ fontSize: 'var(--text-sm)', fontWeight: 600 }}>{shipment.vessel_name || 'TBD'}</div>
                </div>
                <div>
                  <div style={{ fontSize: 'var(--text-xs)', color: 'var(--text-tertiary)' }}>Packages</div>
                  <div style={{ fontSize: 'var(--text-sm)', fontWeight: 600 }}>{shipment.total_packages || 0}</div>
                </div>
              </div>

              {/* Stage Progress */}
              <div style={{ marginBottom: 'var(--space-lg)' }}>
                <div style={{ fontSize: 'var(--text-xs)', color: 'var(--text-tertiary)', marginBottom: 'var(--space-sm)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                  Tracking Timeline
                </div>
                <div className="stage-progress" style={{ marginBottom: 'var(--space-sm)' }}>
                  {SHIPMENT_STAGES.map((stage, i) => (
                    <div key={stage.id}
                      className={`stage-dot ${i <= stageIndex ? 'completed' : ''} ${i === stageIndex ? 'current' : ''}`}
                    />
                  ))}
                </div>
              </div>

              {/* Timeline */}
              <div className="timeline">
                {SHIPMENT_STAGES.map((stage, i) => {
                  const isCompleted = i <= stageIndex;
                  const isCurrent = i === stageIndex;
                  const update = updates.find(u => u.status === stage.id);
                  const isExpanded = expandedStage === stage.id;

                  return (
                    <div key={stage.id} className="timeline-item">
                      <div className={`timeline-dot ${isCompleted ? 'completed' : ''} ${isCurrent ? 'current' : ''}`}>
                        {isCompleted ? <CheckCircle size={14} /> : <div style={{ width: 8, height: 8, borderRadius: '50%', background: 'var(--text-muted)' }} />}
                      </div>

                      <div
                        className="timeline-content"
                        style={{ cursor: update ? 'pointer' : 'default', opacity: isCompleted ? 1 : 0.4 }}
                        onClick={() => update && setExpandedStage(isExpanded ? null : stage.id)}
                      >
                        <div className="timeline-header">
                          <span className="timeline-title" style={{ fontSize: 'var(--text-sm)' }}>
                            {stage.label}
                          </span>
                          {update && (
                            <span className="timeline-time">
                              {format(new Date(update.timestamp), 'dd MMM HH:mm')}
                            </span>
                          )}
                        </div>

                        {update && (
                          <div className="timeline-description">
                            {update.location_name || ''}
                            {update && !isExpanded && (
                              <ChevronDown size={12} style={{ marginLeft: 4, verticalAlign: 'middle' }} />
                            )}
                          </div>
                        )}

                        {/* Expanded details */}
                        {isExpanded && update && (
                          <div style={{ marginTop: 'var(--space-md)', paddingTop: 'var(--space-md)', borderTop: '1px solid var(--border-light)' }}>
                            {update.notes && (
                              <div style={{ fontSize: 'var(--text-xs)', color: 'var(--text-secondary)', marginBottom: 'var(--space-sm)' }}>
                                <MessageSquare size={11} style={{ marginRight: 4, verticalAlign: 'middle' }} />
                                {update.notes}
                              </div>
                            )}
                            {update.gps_lat && (
                              <div style={{ fontSize: 'var(--text-xs)', color: 'var(--text-tertiary)' }}>
                                <MapPin size={11} style={{ marginRight: 4, verticalAlign: 'middle' }} />
                                GPS: {update.gps_lat?.toFixed(4)}, {update.gps_lng?.toFixed(4)}
                              </div>
                            )}
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
