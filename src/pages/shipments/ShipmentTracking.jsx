import { useState, useEffect, useRef, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import L from 'leaflet';
import {
  Globe, Ship, Plane, Truck, MapPin, Clock, Package, CheckCircle,
  ChevronDown, ChevronUp, FileText, Image, MessageSquare, User,
  AlertTriangle, Navigation
} from 'lucide-react';
import db from '../../database/db';
import { HealthBadge, ShippingMethodBadge } from '../../components/ui/Badge';
import { SHIPMENT_STAGES, STAGE_MAP, ROUTE_POINTS } from '../../config/constants';
import { format, formatDistanceToNow } from 'date-fns';
import Modal from '../../components/ui/Modal';
import { toast } from 'react-hot-toast';

// Leaflet default icon fix (prevents missing images crash in production bundlers)
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
});
/* ─── Main Page ────────────────────────────────────────────────────────────── */
export default function ShipmentTracking() {
  const [shipments, setShipments] = useState([]);
  const [selectedId, setSelectedId] = useState(null);
  const [shipment, setShipment] = useState(null);
  const [updates, setUpdates] = useState([]);
  const [routes, setRoutes] = useState([]);
  const [expandedStage, setExpandedStage] = useState(null);
  const [searchParams] = useSearchParams();

  // Update Status States
  const [showUpdateModal, setShowUpdateModal] = useState(false);
  const [nextStage, setNextStage] = useState('');
  const [locName, setLocName] = useState('');
  const [latVal, setLatVal] = useState('');
  const [lngVal, setLngVal] = useState('');
  const [notesVal, setNotesVal] = useState('');

  // Map References and Style
  const mapContainerRef = useRef(null);
  const mapRef = useRef(null);
  const [mapStyle, setMapStyle] = useState('roadmap'); // roadmap, satellite, dark

  // Effect 1: Initialize Leaflet Map and handle Tile Layer changes
  useEffect(() => {
    if (!mapContainerRef.current) return;

    if (!mapRef.current) {
      mapRef.current = L.map(mapContainerRef.current, {
        center: [20, 95], // Centered between China and India
        zoom: 4,
        zoomControl: true,
      });
    }

    // Remove existing tile layers
    mapRef.current.eachLayer((layer) => {
      if (layer instanceof L.TileLayer) {
        mapRef.current.removeLayer(layer);
      }
    });

    // Select Tile URL based on style selection
    let tileUrl = 'https://mt1.google.com/vt/lyrs=m&x={x}&y={y}&z={z}'; // Google Roadmap default
    if (mapStyle === 'satellite') {
      tileUrl = 'https://mt1.google.com/vt/lyrs=y&x={x}&y={y}&z={z}'; // Google Hybrid (Satellite + labels)
    } else if (mapStyle === 'dark') {
      tileUrl = 'https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png'; // CartoDB Dark Matter
    }

    L.tileLayer(tileUrl, {
      maxZoom: 20,
      attribution: mapStyle === 'dark' ? '&copy; OpenStreetMap contributors &copy; CARTO' : '&copy; Google Maps',
    }).addTo(mapRef.current);

    // Trigger map redraw to make sure it loads all tiles correctly
    setTimeout(() => {
      if (mapRef.current) {
        mapRef.current.invalidateSize();
      }
    }, 200);
  }, [mapStyle]);

  // Effect 2: Update Markers and Routes
  useEffect(() => {
    if (!mapRef.current || !shipment) return;

    // Clear previous markers, polylines, etc. (keep tile layers)
    mapRef.current.eachLayer((layer) => {
      if (layer instanceof L.Marker || layer instanceof L.Polyline) {
        mapRef.current.removeLayer(layer);
      }
    });

    const routeLatLngs = [];

    // 1. Plot Origin (Shenzhen Yantian Port or similar CN point)
    const origin = { lat: 22.5431, lng: 114.0579 }; // Shenzhen default
    const dest = shipment.destination_port?.includes('Mumbai')
      ? { lat: 19.076, lng: 72.8777 }
      : shipment.destination_port?.includes('Chennai')
        ? { lat: 13.0827, lng: 80.2707 }
        : { lat: 22.5726, lng: 88.3639 }; // Kolkata default

    routeLatLngs.push([origin.lat, origin.lng]);

    // Draw waypoints in chronological sequence
    routes.forEach((r) => {
      const pos = [r.gps_lat, r.gps_lng];
      routeLatLngs.push(pos);

      const color = r.location_type === 'warehouse' ? '#8B5CF6' : '#06B6D4';
      const customDotHtml = `
        <div style="position: relative; display: flex; align-items: center; justify-content: center; width: 16px; height: 16px;">
          <div style="background-color: ${color}; width: 10px; height: 10px; border-radius: 50%; border: 2px solid white; box-shadow: 0 2px 6px rgba(0,0,0,0.4)"></div>
        </div>
      `;

      L.marker(pos, {
        icon: L.divIcon({
          html: customDotHtml,
          className: 'custom-leaflet-marker',
          iconSize: [16, 16],
          iconAnchor: [8, 8]
        })
      })
      .bindPopup(`<strong style="color:var(--accent-primary)">${r.location_name}</strong><br/>Type: <span style="text-transform: capitalize;">${r.location_type}</span>`)
      .addTo(mapRef.current);
    });

    routeLatLngs.push([dest.lat, dest.lng]);

    // Plot Origin Flag
    const originHtml = `
      <div style="background: rgba(245, 158, 11, 0.95); backdrop-filter: blur(4px); border: 2px solid white; padding: 4px 8px; border-radius: 6px; color: white; font-weight: 700; font-size: 11px; box-shadow: 0 4px 10px rgba(0,0,0,0.3); display: flex; align-items: center; gap: 4px; white-space: nowrap;">
        🇨🇳 CN: Shenzhen
      </div>
    `;
    L.marker([origin.lat, origin.lng], {
      icon: L.divIcon({
        html: originHtml,
        className: 'custom-leaflet-marker',
        iconSize: [100, 24],
        iconAnchor: [50, 12]
      })
    })
    .bindPopup('<b>China Origin Warehouse</b><br/>Shenzhen Yantian Port Area')
    .addTo(mapRef.current);

    // Plot Destination Flag
    const destName = shipment.destination_port?.includes('Mumbai') ? 'Mumbai' : shipment.destination_port?.includes('Chennai') ? 'Chennai' : 'Kolkata';
    const destHtml = `
      <div style="background: rgba(16, 185, 129, 0.95); backdrop-filter: blur(4px); border: 2px solid white; padding: 4px 8px; border-radius: 6px; color: white; font-weight: 700; font-size: 11px; box-shadow: 0 4px 10px rgba(0,0,0,0.3); display: flex; align-items: center; gap: 4px; white-space: nowrap;">
        🇮🇳 IN: ${destName}
      </div>
    `;
    L.marker([dest.lat, dest.lng], {
      icon: L.divIcon({
        html: destHtml,
        className: 'custom-leaflet-marker',
        iconSize: [100, 24],
        iconAnchor: [50, 12]
      })
    })
    .bindPopup(`<b>India Destination Hub</b><br/>Port: ${shipment.destination_port}`)
    .addTo(mapRef.current);

    // 2. Draw Polyline Route
    const polyline = L.polyline(routeLatLngs, {
      color: '#4F63F4',
      weight: 4.5,
      opacity: 0.8,
      dashArray: shipment.current_status === 'DELIVERED' ? null : '6, 8',
    }).addTo(mapRef.current);

    // 3. Draw Current Vehicle Position with Pulse Animation
    if (shipment.current_lat && shipment.current_lng) {
      const emoji = shipment.shipping_method === 'air' ? '✈️' : shipment.shipping_method === 'road' ? '🚛' : '🚢';
      const statusLabel = STAGE_MAP[shipment.current_status]?.label || shipment.current_status;
      const activeHtml = `
        <div style="position: relative; width: 44px; height: 44px; display: flex; align-items: center; justify-content: center;">
          <div style="position: absolute; width: 34px; height: 34px; background-color: var(--accent-primary); opacity: 0.45; border-radius: 50%; animation: map-pulse 1.8s infinite;"></div>
          <div style="font-size: 26px; z-index: 10; filter: drop-shadow(0 2px 5px rgba(0,0,0,0.5));">${emoji}</div>
        </div>
      `;

      L.marker([shipment.current_lat, shipment.current_lng], {
        icon: L.divIcon({
          html: activeHtml,
          className: 'custom-leaflet-marker',
          iconSize: [44, 44],
          iconAnchor: [22, 22]
        })
      })
      .bindPopup(`
        <div style="padding: 4px; min-width: 140px;">
          <strong style="color:var(--accent-primary);font-size:12px;">${shipment.shipment_number}</strong><br/>
          <strong>Status:</strong> ${statusLabel}<br/>
          <strong>Coordinates:</strong> ${shipment.current_lat.toFixed(4)}, ${shipment.current_lng.toFixed(4)}
        </div>
      `)
      .addTo(mapRef.current);

      // Focus map to current position
      mapRef.current.setView([shipment.current_lat, shipment.current_lng], 5);
    } else {
      // Focus map to fit entire route
      mapRef.current.fitBounds(polyline.getBounds(), { padding: [50, 50] });
    }
  }, [shipment, routes]);

  const loadTrackingData = () => {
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
  };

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
    loadTrackingData();
  }, [selectedId]);

  const stageIndex = shipment ? SHIPMENT_STAGES.findIndex(s => s.id === shipment.current_status) : -1;

  useEffect(() => {
    if (!showUpdateModal || !shipment) return;
    
    // Find next logical stage
    const nextIdx = Math.min(stageIndex + 1, SHIPMENT_STAGES.length - 1);
    const nextStageId = SHIPMENT_STAGES[nextIdx].id;
    setNextStage(nextStageId);
    
    // Auto-select location & GPS based on next stage
    updateLocAndGpsForStage(nextStageId);
  }, [showUpdateModal, shipment]);

  const updateLocAndGpsForStage = (stageId) => {
    let suggestedLoc = '';
    let lat = '';
    let lng = '';
    
    if (['ORDER_CREATED', 'SUPPLIER_CONFIRMED', 'PRODUCT_PURCHASED', 'QUALITY_INSPECTION', 'PACKED', 'WAREHOUSE_RECEIVED'].includes(stageId)) {
      suggestedLoc = 'Shenzhen, China';
      lat = ROUTE_POINTS.shenzhen.lat;
      lng = ROUTE_POINTS.shenzhen.lng;
    } else if (['CONTAINER_ASSIGNED', 'PORT_REACHED', 'CUSTOMS_CLEARANCE_CN', 'SHIP_DEPARTED'].includes(stageId)) {
      suggestedLoc = 'Shenzhen Port, China';
      lat = ROUTE_POINTS.shenzhen.lat;
      lng = ROUTE_POINTS.shenzhen.lng;
    } else if (stageId === 'IN_TRANSIT') {
      suggestedLoc = 'Singapore Strait';
      lat = ROUTE_POINTS.singapore.lat;
      lng = ROUTE_POINTS.singapore.lng;
    } else if (['INDIAN_PORT_ARRIVAL', 'CUSTOMS_CLEARED_IN'].includes(stageId)) {
      // Determine destination port
      if (shipment?.destination_port?.includes('Chennai')) {
        suggestedLoc = 'Chennai Port, India';
        lat = ROUTE_POINTS.chennai.lat;
        lng = ROUTE_POINTS.chennai.lng;
      } else if (shipment?.destination_port?.includes('Kolkata')) {
        suggestedLoc = 'Kolkata Port, India';
        lat = ROUTE_POINTS.kolkata.lat;
        lng = ROUTE_POINTS.kolkata.lng;
      } else {
        suggestedLoc = 'Mumbai (JNPT), India';
        lat = ROUTE_POINTS.mumbai.lat;
        lng = ROUTE_POINTS.mumbai.lng;
      }
    } else if (['WAREHOUSE_ARRIVAL_IN', 'OUT_FOR_DELIVERY', 'DELIVERED'].includes(stageId)) {
      // Default to India inland/hubs
      suggestedLoc = 'Mumbai, India';
      lat = ROUTE_POINTS.mumbai.lat;
      lng = ROUTE_POINTS.mumbai.lng;
    }
    
    setLocName(suggestedLoc);
    setLatVal(lat);
    setLngVal(lng);
    setNotesVal(`Shipment reached stage: ${STAGE_MAP[stageId]?.label || stageId}`);
  };

  const handleUpdateStatus = async (e) => {
    e.preventDefault();
    if (!nextStage || !locName || !latVal || !lngVal) {
      toast.error('Please fill in all required fields.');
      return;
    }
    
    try {
      const parsedLat = parseFloat(latVal);
      const parsedLng = parseFloat(lngVal);
      
      // Add tracking update
      const newUpdate = {
        shipment_id: shipment.id,
        status: nextStage,
        timestamp: new Date().toISOString(),
        location_name: locName,
        gps_lat: parsedLat,
        gps_lng: parsedLng,
        notes: notesVal,
        updated_by: 1, // Demo admin user ID
        is_customer_visible: true,
      };
      
      await db.trackingUpdates.add(newUpdate);
      
      // Update shipment
      await db.shipments.update(shipment.id, {
        current_status: nextStage,
        current_lat: parsedLat,
        current_lng: parsedLng,
      });

      // Add audit log
      await db.auditLogs.add({
        userId: 1,
        action: 'update',
        entity: 'shipment',
        entityId: shipment.id,
        changes: { current_status: { old: shipment.current_status, new: nextStage } },
        details: `Updated shipment stage to ${STAGE_MAP[nextStage]?.label || nextStage} at ${locName}`,
        createdAt: new Date().toISOString(),
      });
      
      toast.success(`Shipment status successfully updated to ${STAGE_MAP[nextStage]?.label || nextStage}!`);
      setShowUpdateModal(false);
      loadTrackingData();
    } catch (err) {
      console.error(err);
      toast.error('Failed to update status');
    }
  };

  return (
    <div className="animate-fade-in">
      <div className="page-header">
        <div>
          <h1 className="page-title"><Globe size={28} style={{ color: 'var(--accent-primary)' }} /> Live Tracking</h1>
          <p className="page-subtitle">Real-time shipment tracking on Google Maps</p>
        </div>
      </div>

      <div className="tracking-page">
        {/* Google Map Tracker */}
        <div className="tracking-globe-container">
          <style>{`
            @keyframes map-pulse {
              0% {
                transform: scale(0.5);
                opacity: 1;
              }
              100% {
                transform: scale(1.8);
                opacity: 0;
              }
            }
            .custom-leaflet-marker {
              background: none !important;
              border: none !important;
            }
            .leaflet-popup-content-wrapper {
              background: var(--bg-card-solid) !important;
              border: 1px solid var(--border-color) !important;
              color: var(--text-primary) !important;
              border-radius: var(--radius-lg) !important;
              box-shadow: var(--shadow-lg) !important;
              font-family: var(--font-sans) !important;
            }
            .leaflet-popup-tip {
              background: var(--bg-card-solid) !important;
              border: 1px solid var(--border-color) !important;
            }
            .leaflet-container {
              font-family: var(--font-sans) !important;
            }
          `}</style>

          {/* Map style selection overlay */}
          <div style={{
            position: 'absolute',
            top: 'var(--space-xl)',
            right: 'var(--space-xl)',
            zIndex: 1000,
            display: 'flex',
            gap: 'var(--space-xs)',
            background: 'rgba(10,12,18,0.85)',
            backdropFilter: 'blur(12px)',
            border: '1px solid rgba(255,255,255,0.08)',
            borderRadius: 'var(--radius-lg)',
            padding: '4px',
          }}>
            {[
              { id: 'roadmap', label: 'Google Map' },
              { id: 'satellite', label: 'Satellite' },
              { id: 'dark', label: 'Dark Mode' }
            ].map(style => (
              <button
                key={style.id}
                type="button"
                className={`btn btn-sm ${mapStyle === style.id ? 'btn-primary' : 'btn-ghost'}`}
                style={{ padding: '4px 12px', fontSize: 'var(--text-xs)' }}
                onClick={() => setMapStyle(style.id)}
              >
                {style.label}
              </button>
            ))}
          </div>

          <div ref={mapContainerRef} style={{ width: '100%', height: '100%', minHeight: '550px', zIndex: 1 }} />

          {/* Overlay info */}
          {shipment && (
            <div className="tracking-globe-overlay" style={{ zIndex: 1000, pointerEvents: 'none' }}>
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

              {/* Manual Update Action */}
              <button 
                className="btn btn-primary" 
                style={{ width: '100%', marginBottom: 'var(--space-lg)', gap: 8, display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                onClick={() => setShowUpdateModal(true)}
              >
                <Navigation size={14} /> Update Status
              </button>

              {/* ETA */}
              <div className="tracking-eta" style={{ marginTop: 'var(--space-md)' }}>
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

      {/* Update Status Modal */}
      {shipment && (
        <Modal
          isOpen={showUpdateModal}
          onClose={() => setShowUpdateModal(false)}
          title={`Update Status - ${shipment.shipment_number}`}
          size="md"
        >
          <form onSubmit={handleUpdateStatus} style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-md)' }}>
            <div className="form-group">
              <label className="form-label">Next Stage *</label>
              <select 
                className="form-select" 
                value={nextStage} 
                onChange={(e) => {
                  setNextStage(e.target.value);
                  updateLocAndGpsForStage(e.target.value);
                }}
                required
              >
                {SHIPMENT_STAGES.map(stage => (
                  <option key={stage.id} value={stage.id}>
                    {stage.label}
                  </option>
                ))}
              </select>
            </div>
            
            <div className="form-group">
              <label className="form-label">Location Name *</label>
              <select
                className="form-select"
                value={locName}
                onChange={(e) => {
                  setLocName(e.target.value);
                  const matchingPreset = Object.values(ROUTE_POINTS).find(rp => rp.name === e.target.value || rp.name.startsWith(e.target.value.split(',')[0]));
                  if (matchingPreset) {
                    setLatVal(matchingPreset.lat);
                    setLngVal(matchingPreset.lng);
                  }
                }}
                required
              >
                <option value="">-- Select Location --</option>
                {Object.values(ROUTE_POINTS).map(rp => (
                  <option key={rp.name} value={rp.name}>{rp.name}</option>
                ))}
              </select>
            </div>
            
            <div className="form-row">
              <div className="form-group">
                <label className="form-label">Latitude *</label>
                <input 
                  type="number" 
                  step="any"
                  className="form-input" 
                  value={latVal} 
                  onChange={(e) => setLatVal(e.target.value)} 
                  required 
                />
              </div>
              <div className="form-group">
                <label className="form-label">Longitude *</label>
                <input 
                  type="number" 
                  step="any"
                  className="form-input" 
                  value={lngVal} 
                  onChange={(e) => setLngVal(e.target.value)} 
                  required 
                />
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Status Notes</label>
              <textarea 
                className="form-textarea" 
                value={notesVal} 
                onChange={(e) => setNotesVal(e.target.value)} 
                rows={3}
                placeholder="Enter details about this tracking update..."
              />
            </div>

            <div style={{ display: 'flex', gap: 'var(--space-md)', justifyContent: 'flex-end', marginTop: 'var(--space-md)' }}>
              <button type="button" className="btn btn-secondary" onClick={() => setShowUpdateModal(false)}>
                Cancel
              </button>
              <button type="submit" className="btn btn-primary">
                Save Update
              </button>
            </div>
          </form>
        </Modal>
      )}
    </div>
  );
}
