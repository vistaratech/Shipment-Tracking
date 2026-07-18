import db from './db';
import { ROLES } from '../config/roles';
import { subDays, addDays, format } from 'date-fns';

const now = new Date();
const iso = (d) => d.toISOString();
const daysAgo = (n) => iso(subDays(now, n));
const daysFromNow = (n) => iso(addDays(now, n));

export async function seedDatabase() {
  const count = await db.users.count();
  if (count > 0) return; // Already seeded

  // ─── USERS (10 roles) ───
  const users = [
    { name: 'Yogesh Kumar', email: 'superadmin@shipflow.com', password: 'admin123', role: ROLES.SUPER_ADMIN, phone: '+91 98765 43210', department: 'Management', status: 'active', avatar: null, two_factor_enabled: false, created_at: daysAgo(365) },
    { name: 'Priya Sharma', email: 'admin@shipflow.com', password: 'admin123', role: ROLES.ADMIN, phone: '+91 98765 43211', department: 'Operations', status: 'active', avatar: null, two_factor_enabled: false, created_at: daysAgo(300) },
    { name: 'Zhang Wei', email: 'supplier@shipflow.com', password: 'demo123', role: ROLES.CN_SUPPLIER, phone: '+86 138 0013 8000', department: 'Supply', status: 'active', avatar: null, two_factor_enabled: false, created_at: daysAgo(250) },
    { name: 'Li Mei', email: 'cnwarehouse@shipflow.com', password: 'demo123', role: ROLES.CN_WAREHOUSE, phone: '+86 139 0013 9000', department: 'Warehouse CN', status: 'active', avatar: null, two_factor_enabled: false, created_at: daysAgo(240) },
    { name: 'Captain James', email: 'shipping@shipflow.com', password: 'demo123', role: ROLES.SHIPPING_AGENT, phone: '+65 9123 4567', department: 'Logistics', status: 'active', avatar: null, two_factor_enabled: false, created_at: daysAgo(230) },
    { name: 'Arun Patel', email: 'customs@shipflow.com', password: 'demo123', role: ROLES.CUSTOMS, phone: '+91 97654 32100', department: 'Customs', status: 'active', avatar: null, two_factor_enabled: false, created_at: daysAgo(220) },
    { name: 'Deepak Verma', email: 'inwarehouse@shipflow.com', password: 'demo123', role: ROLES.IN_WAREHOUSE, phone: '+91 96543 21000', department: 'Warehouse IN', status: 'active', avatar: null, two_factor_enabled: false, created_at: daysAgo(210) },
    { name: 'Rahul Gupta', email: 'sales@shipflow.com', password: 'demo123', role: ROLES.SALES, phone: '+91 95432 10000', department: 'Sales', status: 'active', avatar: null, two_factor_enabled: false, created_at: daysAgo(200) },
    { name: 'Vikram Singh', email: 'delivery@shipflow.com', password: 'demo123', role: ROLES.DELIVERY, phone: '+91 94321 00000', department: 'Delivery', status: 'active', avatar: null, two_factor_enabled: false, created_at: daysAgo(190) },
    { name: 'Anita Desai', email: 'customer@shipflow.com', password: 'demo123', role: ROLES.CUSTOMER, phone: '+91 93210 00001', department: null, status: 'active', avatar: null, two_factor_enabled: false, created_at: daysAgo(180) },
    { name: 'Chen Supplier B', email: 'supplier2@shipflow.com', password: 'demo123', role: ROLES.CN_SUPPLIER, phone: '+86 137 0013 7000', department: 'Supply', status: 'active', avatar: null, two_factor_enabled: false, created_at: daysAgo(200) },
    { name: 'Rajiv Mehta', email: 'customer2@shipflow.com', password: 'demo123', role: ROLES.CUSTOMER, phone: '+91 92100 00002', department: null, status: 'active', avatar: null, two_factor_enabled: false, created_at: daysAgo(150) },
  ];
  const userIds = await db.users.bulkAdd(users, { allKeys: true });

  // ─── CUSTOMERS ───
  const customers = [
    { user_id: userIds[9], company_name: 'Desai Electronics Pvt Ltd', contact_person: 'Anita Desai', email: 'customer@shipflow.com', phone: '+91 93210 00001', whatsapp: '+91 93210 00001', gstin: '27AABCU9603R1ZM', pan: 'AABCU9603R', billing_address: { line1: '45 MG Road', line2: 'Andheri East', city: 'Mumbai', state: 'Maharashtra', pincode: '400069' }, shipping_address: { line1: '45 MG Road', line2: 'Andheri East', city: 'Mumbai', state: 'Maharashtra', pincode: '400069' }, city: 'Mumbai', state: 'Maharashtra', pincode: '400069', country: 'India', credit_limit: 5000000, outstanding_balance: 1250000, customer_type: 'premium', status: 'active', notes: 'Key enterprise client', created_at: daysAgo(180) },
    { user_id: userIds[11], company_name: 'Mehta Import House', contact_person: 'Rajiv Mehta', email: 'customer2@shipflow.com', phone: '+91 92100 00002', whatsapp: '+91 92100 00002', gstin: '07AAICM1234F1ZP', pan: 'AAICM1234F', billing_address: { line1: '12 Connaught Place', city: 'New Delhi', state: 'Delhi', pincode: '110001' }, shipping_address: { line1: '12 Connaught Place', city: 'New Delhi', state: 'Delhi', pincode: '110001' }, city: 'New Delhi', state: 'Delhi', pincode: '110001', country: 'India', credit_limit: 3000000, outstanding_balance: 450000, customer_type: 'regular', status: 'active', notes: '', created_at: daysAgo(150) },
    { user_id: null, company_name: 'Gupta Traders', contact_person: 'Suresh Gupta', email: 'suresh@guptatraders.in', phone: '+91 91000 11111', whatsapp: '+91 91000 11111', gstin: '29AADCG1234H1Z5', pan: 'AADCG1234H', billing_address: { line1: '78 Brigade Road', city: 'Bangalore', state: 'Karnataka', pincode: '560001' }, shipping_address: { line1: '78 Brigade Road', city: 'Bangalore', state: 'Karnataka', pincode: '560001' }, city: 'Bangalore', state: 'Karnataka', pincode: '560001', country: 'India', credit_limit: 2000000, outstanding_balance: 0, customer_type: 'regular', status: 'active', notes: '', created_at: daysAgo(120) },
    { user_id: null, company_name: 'TechHub Solutions', contact_person: 'Kiran Reddy', email: 'kiran@techhub.in', phone: '+91 90000 22222', whatsapp: '+91 90000 22222', gstin: '36AADCT5678K1Z2', pan: 'AADCT5678K', billing_address: { line1: '22 Banjara Hills', city: 'Hyderabad', state: 'Telangana', pincode: '500034' }, shipping_address: { line1: '22 Banjara Hills', city: 'Hyderabad', state: 'Telangana', pincode: '500034' }, city: 'Hyderabad', state: 'Telangana', pincode: '500034', country: 'India', credit_limit: 4000000, outstanding_balance: 780000, customer_type: 'enterprise', status: 'active', notes: 'Enterprise contract', created_at: daysAgo(100) },
    { user_id: null, company_name: 'Chennai Imports Co', contact_person: 'Murugan K', email: 'murugan@chennaiimports.in', phone: '+91 89000 33333', whatsapp: '+91 89000 33333', gstin: '33AADCC9012L1Z8', pan: 'AADCC9012L', billing_address: { line1: '100 Anna Salai', city: 'Chennai', state: 'Tamil Nadu', pincode: '600002' }, shipping_address: { line1: '100 Anna Salai', city: 'Chennai', state: 'Tamil Nadu', pincode: '600002' }, city: 'Chennai', state: 'Tamil Nadu', pincode: '600002', country: 'India', credit_limit: 1500000, outstanding_balance: 125000, customer_type: 'regular', status: 'active', notes: '', created_at: daysAgo(80) },
    { user_id: null, company_name: 'Kolkata Electronics Hub', contact_person: 'Amit Das', email: 'amit@kolkataelec.in', phone: '+91 88000 44444', whatsapp: '+91 88000 44444', gstin: '19AADCK3456M1Z4', pan: 'AADCK3456M', billing_address: { line1: '55 Park Street', city: 'Kolkata', state: 'West Bengal', pincode: '700016' }, shipping_address: { line1: '55 Park Street', city: 'Kolkata', state: 'West Bengal', pincode: '700016' }, city: 'Kolkata', state: 'West Bengal', pincode: '700016', country: 'India', credit_limit: 2500000, outstanding_balance: 320000, customer_type: 'premium', status: 'active', notes: '', created_at: daysAgo(60) },
  ];
  const custIds = await db.customers.bulkAdd(customers, { allKeys: true });

  // ─── SUPPLIERS ───
  const suppliers = [
    { user_id: userIds[2], company_name: 'Shenzhen TechParts Co Ltd', contact_person: 'Zhang Wei', email: 'supplier@shipflow.com', phone: '+86 138 0013 8000', wechat_id: 'zhangwei_tech', address: { line1: '88 Nanshan District', city: 'Shenzhen', province: 'Guangdong' }, city: 'Shenzhen', province: 'Guangdong', country: 'China', product_categories: ['Electronics', 'Components', 'LED'], payment_terms: 'TT 30% advance, 70% before shipment', bank_details: { bank: 'Bank of China', account: '****8899' }, rating: 4.5, on_time_rate: 92.5, defect_rate: 1.2, total_orders: 48, status: 'active', created_at: daysAgo(250) },
    { user_id: userIds[10], company_name: 'Guangzhou Manufacturing Hub', contact_person: 'Chen Li', email: 'supplier2@shipflow.com', phone: '+86 137 0013 7000', wechat_id: 'chenli_mfg', address: { line1: '156 Baiyun District', city: 'Guangzhou', province: 'Guangdong' }, city: 'Guangzhou', province: 'Guangdong', country: 'China', product_categories: ['Textiles', 'Home Goods', 'Furniture'], payment_terms: 'TT 50% advance, 50% after QC', bank_details: { bank: 'ICBC', account: '****7766' }, rating: 4.2, on_time_rate: 88.0, defect_rate: 2.5, total_orders: 35, status: 'active', created_at: daysAgo(200) },
    { user_id: null, company_name: 'Yiwu Small Commodities Ltd', contact_person: 'Wang Jun', email: 'wang@yiwugoods.cn', phone: '+86 136 0013 6000', wechat_id: 'wangjun_yiwu', address: { line1: '789 Futian Market', city: 'Yiwu', province: 'Zhejiang' }, city: 'Yiwu', province: 'Zhejiang', country: 'China', product_categories: ['Toys', 'Stationery', 'Household'], payment_terms: 'LC 60 days', bank_details: { bank: 'CCB', account: '****5544' }, rating: 4.0, on_time_rate: 85.0, defect_rate: 3.0, total_orders: 22, status: 'active', created_at: daysAgo(180) },
    { user_id: null, company_name: 'Shanghai Precision Instruments', contact_person: 'Liu Fang', email: 'liu@shanghaiprec.cn', phone: '+86 135 0013 5000', wechat_id: 'liufang_spi', address: { line1: '45 Pudong New Area', city: 'Shanghai', province: 'Shanghai' }, city: 'Shanghai', province: 'Shanghai', country: 'China', product_categories: ['Instruments', 'Medical Devices', 'Lab Equipment'], payment_terms: 'TT 100% after inspection', bank_details: { bank: 'ABC', account: '****3322' }, rating: 4.8, on_time_rate: 96.0, defect_rate: 0.5, total_orders: 15, status: 'active', created_at: daysAgo(160) },
  ];
  const supIds = await db.suppliers.bulkAdd(suppliers, { allKeys: true });

  // ─── PRODUCTS ───
  const products = [
    { name: 'LED Display Module 55"', name_cn: 'LED显示模组 55寸', sku: 'SF-LED-55', category: 'Electronics', sub_category: 'Display', description: 'Commercial grade LED display module', specifications: { resolution: '4K UHD', brightness: '500 nits', panel: 'IPS' }, supplier_id: supIds[0], unit_price_cny: 2800, unit_price_inr: 32256, moq: 50, weight_kg: 18.5, dimensions: { l: 125, w: 75, h: 15 }, hs_code: '8528.72', gst_rate: 18, images: [], status: 'active', created_at: daysAgo(200) },
    { name: 'Bluetooth Earbuds Pro', name_cn: '蓝牙耳机 Pro', sku: 'SF-BT-PRO', category: 'Electronics', sub_category: 'Audio', description: 'TWS earbuds with ANC', specifications: { type: 'TWS', anc: true, battery: '8 hours' }, supplier_id: supIds[0], unit_price_cny: 85, unit_price_inr: 979, moq: 500, weight_kg: 0.06, dimensions: { l: 8, w: 6, h: 4 }, hs_code: '8518.30', gst_rate: 18, images: [], status: 'active', created_at: daysAgo(190) },
    { name: 'USB-C Hub 7-in-1', name_cn: 'USB-C 扩展坞 7合1', sku: 'SF-USB-7IN1', category: 'Electronics', sub_category: 'Accessories', description: 'Multi-port USB-C hub', specifications: { ports: '7', hdmi: '4K@60Hz', pd: '100W' }, supplier_id: supIds[0], unit_price_cny: 120, unit_price_inr: 1382, moq: 200, weight_kg: 0.15, dimensions: { l: 12, w: 8, h: 2 }, hs_code: '8471.80', gst_rate: 18, images: [], status: 'active', created_at: daysAgo(180) },
    { name: 'Cotton Bed Sheet Set (King)', name_cn: '纯棉床单套装(大号)', sku: 'SF-BED-KING', category: 'Textiles', sub_category: 'Bedding', description: 'Premium 400TC cotton bed sheet set', specifications: { material: '100% Cotton', tc: '400', size: 'King' }, supplier_id: supIds[1], unit_price_cny: 180, unit_price_inr: 2074, moq: 100, weight_kg: 2.5, dimensions: { l: 45, w: 35, h: 12 }, hs_code: '6302.31', gst_rate: 5, images: [], status: 'active', created_at: daysAgo(170) },
    { name: 'Ceramic Table Lamp', name_cn: '陶瓷台灯', sku: 'SF-LAMP-CER', category: 'Home Goods', sub_category: 'Lighting', description: 'Decorative ceramic table lamp', specifications: { material: 'Ceramic', wattage: '40W', height: '45cm' }, supplier_id: supIds[1], unit_price_cny: 95, unit_price_inr: 1094, moq: 150, weight_kg: 3.2, dimensions: { l: 25, w: 25, h: 48 }, hs_code: '9405.20', gst_rate: 18, images: [], status: 'active', created_at: daysAgo(160) },
    { name: 'Stainless Steel Water Bottle 1L', name_cn: '不锈钢水壶 1升', sku: 'SF-BTL-1L', category: 'Household', sub_category: 'Kitchen', description: 'Double-wall insulated water bottle', specifications: { material: 'SS 304', capacity: '1000ml', insulation: '24 hours' }, supplier_id: supIds[2], unit_price_cny: 35, unit_price_inr: 403, moq: 500, weight_kg: 0.45, dimensions: { l: 8, w: 8, h: 28 }, hs_code: '7323.93', gst_rate: 18, images: [], status: 'active', created_at: daysAgo(150) },
    { name: 'Digital Thermometer', name_cn: '数字温度计', sku: 'SF-THERM-D', category: 'Instruments', sub_category: 'Medical', description: 'High-precision digital thermometer', specifications: { range: '-50 to 300°C', accuracy: '±0.1°C', display: 'LCD' }, supplier_id: supIds[3], unit_price_cny: 220, unit_price_inr: 2534, moq: 100, weight_kg: 0.3, dimensions: { l: 20, w: 5, h: 3 }, hs_code: '9025.19', gst_rate: 12, images: [], status: 'active', created_at: daysAgo(140) },
    { name: 'Wooden Desk Organizer', name_cn: '木质桌面收纳盒', sku: 'SF-DESK-ORG', category: 'Stationery', sub_category: 'Organizer', description: 'Multi-compartment desk organizer', specifications: { material: 'Bamboo', compartments: 8 }, supplier_id: supIds[2], unit_price_cny: 45, unit_price_inr: 518, moq: 300, weight_kg: 1.2, dimensions: { l: 30, w: 20, h: 15 }, hs_code: '4421.99', gst_rate: 18, images: [], status: 'active', created_at: daysAgo(130) },
  ];
  const prodIds = await db.products.bulkAdd(products, { allKeys: true });

  // ─── WAREHOUSES ───
  const warehouses = [
    { name: 'Shenzhen Main Warehouse', code: 'CN-SZ-01', type: 'china', address: { line1: '168 Tech Park Road, Nanshan', city: 'Shenzhen', country: 'China' }, city: 'Shenzhen', country: 'China', gps_lat: 22.5431, gps_lng: 114.0579, capacity_sqm: 5000, used_sqm: 3200, manager_id: userIds[3], contact_phone: '+86 139 0013 9000', status: 'active', created_at: daysAgo(300) },
    { name: 'Guangzhou Warehouse', code: 'CN-GZ-01', type: 'china', address: { line1: '88 Export Zone, Baiyun', city: 'Guangzhou', country: 'China' }, city: 'Guangzhou', country: 'China', gps_lat: 23.1291, gps_lng: 113.2644, capacity_sqm: 3000, used_sqm: 1800, manager_id: userIds[3], contact_phone: '+86 139 0013 9001', status: 'active', created_at: daysAgo(280) },
    { name: 'Mumbai JNPT Warehouse', code: 'IN-MUM-01', type: 'india', address: { line1: 'Plot 45, JNPT Complex, Nhava Sheva', city: 'Mumbai', country: 'India' }, city: 'Mumbai', country: 'India', gps_lat: 18.9500, gps_lng: 72.9500, capacity_sqm: 8000, used_sqm: 4500, manager_id: userIds[6], contact_phone: '+91 96543 21000', status: 'active', created_at: daysAgo(260) },
    { name: 'Delhi Distribution Center', code: 'IN-DEL-01', type: 'india', address: { line1: '12 Industrial Area, Okhla Phase 2', city: 'New Delhi', country: 'India' }, city: 'New Delhi', country: 'India', gps_lat: 28.5355, gps_lng: 77.2910, capacity_sqm: 4000, used_sqm: 2100, manager_id: userIds[6], contact_phone: '+91 96543 21001', status: 'active', created_at: daysAgo(240) },
  ];
  const whIds = await db.warehouses.bulkAdd(warehouses, { allKeys: true });

  // ─── CONTAINERS ───
  const containers = [
    { container_number: 'MSCU-1234567', container_type: '40ft', seal_number: 'SL-001234', max_weight_kg: 26680, max_volume_cbm: 67.7, current_weight_kg: 18500, current_volume_cbm: 45.2, status: 'in_transit', vessel_name: 'MSC GULSUN', current_location: 'Indian Ocean', created_at: daysAgo(30) },
    { container_number: 'COSU-9876543', container_type: '20ft', seal_number: 'SL-005678', max_weight_kg: 21770, max_volume_cbm: 33.2, current_weight_kg: 12300, current_volume_cbm: 22.1, status: 'at_port', vessel_name: 'COSCO SHIPPING ARIES', current_location: 'JNPT Mumbai', created_at: daysAgo(45) },
    { container_number: 'HLCU-5556677', container_type: '40ft_hc', seal_number: 'SL-009012', max_weight_kg: 26460, max_volume_cbm: 76.3, current_weight_kg: 0, current_volume_cbm: 0, status: 'available', vessel_name: null, current_location: 'Shenzhen Port', created_at: daysAgo(60) },
  ];
  const contIds = await db.containers.bulkAdd(containers, { allKeys: true });

  // ─── ORDERS ───
  const orders = [
    { order_number: 'SF-ORD-2026-001', customer_id: custIds[0], supplier_id: supIds[0], sales_person_id: userIds[7], order_date: daysAgo(45), expected_delivery: daysFromNow(5), status: 'in_transit', priority: 'high', subtotal_cny: 168000, subtotal_inr: 1935360, shipping_cost: 125000, customs_duty: 96768, gst_amount: 348247, total_amount: 2505375, currency: 'INR', exchange_rate: 11.52, payment_status: 'partial', payment_terms: 'TT 30/70', shipping_method: 'sea', special_instructions: 'Handle with care - fragile electronics', internal_notes: 'Priority client', created_at: daysAgo(45) },
    { order_number: 'SF-ORD-2026-002', customer_id: custIds[1], supplier_id: supIds[1], sales_person_id: userIds[7], order_date: daysAgo(30), expected_delivery: daysFromNow(15), status: 'processing', priority: 'normal', subtotal_cny: 54000, subtotal_inr: 622080, shipping_cost: 85000, customs_duty: 31104, gst_amount: 111974, total_amount: 850158, currency: 'INR', exchange_rate: 11.52, payment_status: 'paid', payment_terms: 'TT 50/50', shipping_method: 'sea', special_instructions: '', internal_notes: '', created_at: daysAgo(30) },
    { order_number: 'SF-ORD-2026-003', customer_id: custIds[2], supplier_id: supIds[2], sales_person_id: userIds[7], order_date: daysAgo(60), expected_delivery: daysAgo(5), status: 'delivered', priority: 'normal', subtotal_cny: 22750, subtotal_inr: 262080, shipping_cost: 45000, customs_duty: 13104, gst_amount: 47174, total_amount: 367358, currency: 'INR', exchange_rate: 11.52, payment_status: 'paid', payment_terms: 'LC 60 days', shipping_method: 'sea', special_instructions: '', internal_notes: '', created_at: daysAgo(60) },
    { order_number: 'SF-ORD-2026-004', customer_id: custIds[3], supplier_id: supIds[3], sales_person_id: userIds[7], order_date: daysAgo(15), expected_delivery: daysFromNow(30), status: 'confirmed', priority: 'urgent', subtotal_cny: 44000, subtotal_inr: 506880, shipping_cost: 180000, customs_duty: 25344, gst_amount: 91238, total_amount: 803462, currency: 'INR', exchange_rate: 11.52, payment_status: 'partial', payment_terms: 'TT 100% after inspection', shipping_method: 'air', special_instructions: 'Temperature controlled - medical instruments', internal_notes: 'Expedite - client needs urgently', created_at: daysAgo(15) },
    { order_number: 'SF-ORD-2026-005', customer_id: custIds[4], supplier_id: supIds[0], sales_person_id: userIds[7], order_date: daysAgo(20), expected_delivery: daysFromNow(25), status: 'shipped', priority: 'normal', subtotal_cny: 42500, subtotal_inr: 489600, shipping_cost: 95000, customs_duty: 24480, gst_amount: 88128, total_amount: 697208, currency: 'INR', exchange_rate: 11.52, payment_status: 'unpaid', payment_terms: 'TT 30/70', shipping_method: 'sea', special_instructions: '', internal_notes: '', created_at: daysAgo(20) },
    { order_number: 'SF-ORD-2026-006', customer_id: custIds[5], supplier_id: supIds[1], sales_person_id: userIds[7], order_date: daysAgo(90), expected_delivery: daysAgo(30), status: 'delivered', priority: 'low', subtotal_cny: 18000, subtotal_inr: 207360, shipping_cost: 35000, customs_duty: 10368, gst_amount: 37310, total_amount: 290038, currency: 'INR', exchange_rate: 11.52, payment_status: 'paid', payment_terms: 'TT 50/50', shipping_method: 'sea', special_instructions: '', internal_notes: '', created_at: daysAgo(90) },
    { order_number: 'SF-ORD-2026-007', customer_id: custIds[0], supplier_id: supIds[2], sales_person_id: userIds[7], order_date: daysAgo(10), expected_delivery: daysFromNow(35), status: 'draft', priority: 'normal', subtotal_cny: 15750, subtotal_inr: 181440, shipping_cost: 42000, customs_duty: 9072, gst_amount: 32659, total_amount: 265171, currency: 'INR', exchange_rate: 11.52, payment_status: 'unpaid', payment_terms: 'LC 60 days', shipping_method: 'sea', special_instructions: '', internal_notes: 'Awaiting customer confirmation', created_at: daysAgo(10) },
    { order_number: 'SF-ORD-2026-008', customer_id: custIds[3], supplier_id: supIds[0], sales_person_id: userIds[7], order_date: daysAgo(5), expected_delivery: daysFromNow(40), status: 'confirmed', priority: 'high', subtotal_cny: 85000, subtotal_inr: 979200, shipping_cost: 150000, customs_duty: 48960, gst_amount: 176256, total_amount: 1354416, currency: 'INR', exchange_rate: 11.52, payment_status: 'partial', payment_terms: 'TT 30/70', shipping_method: 'sea', special_instructions: 'Large order - allocate full container', internal_notes: '', created_at: daysAgo(5) },
  ];
  const ordIds = await db.orders.bulkAdd(orders, { allKeys: true });

  // ─── ORDER ITEMS ───
  const orderItems = [
    { order_id: ordIds[0], product_id: prodIds[0], product_name: 'LED Display Module 55"', quantity: 60, unit_price_cny: 2800, unit_price_inr: 32256, total_cny: 168000, total_inr: 1935360, hs_code: '8528.72', gst_rate: 18, notes: '' },
    { order_id: ordIds[1], product_id: prodIds[3], product_name: 'Cotton Bed Sheet Set (King)', quantity: 300, unit_price_cny: 180, unit_price_inr: 2074, total_cny: 54000, total_inr: 622080, hs_code: '6302.31', gst_rate: 5, notes: '' },
    { order_id: ordIds[2], product_id: prodIds[5], product_name: 'Stainless Steel Water Bottle 1L', quantity: 650, unit_price_cny: 35, unit_price_inr: 403, total_cny: 22750, total_inr: 262080, hs_code: '7323.93', gst_rate: 18, notes: '' },
    { order_id: ordIds[3], product_id: prodIds[6], product_name: 'Digital Thermometer', quantity: 200, unit_price_cny: 220, unit_price_inr: 2534, total_cny: 44000, total_inr: 506880, hs_code: '9025.19', gst_rate: 12, notes: 'Medical grade' },
    { order_id: ordIds[4], product_id: prodIds[1], product_name: 'Bluetooth Earbuds Pro', quantity: 500, unit_price_cny: 85, unit_price_inr: 979, total_cny: 42500, total_inr: 489600, hs_code: '8518.30', gst_rate: 18, notes: '' },
    { order_id: ordIds[5], product_id: prodIds[4], product_name: 'Ceramic Table Lamp', quantity: 150, unit_price_cny: 95, unit_price_inr: 1094, total_cny: 14250, total_inr: 164160, hs_code: '9405.20', gst_rate: 18, notes: '' },
    { order_id: ordIds[5], product_id: prodIds[7], product_name: 'Wooden Desk Organizer', quantity: 50, unit_price_cny: 45, unit_price_inr: 518, total_cny: 2250, total_inr: 25920, hs_code: '4421.99', gst_rate: 18, notes: '' },
  ];
  await db.orderItems.bulkAdd(orderItems);

  // ─── SHIPMENTS ───
  const stages = ['ORDER_CREATED','SUPPLIER_CONFIRMED','PRODUCT_PURCHASED','QUALITY_INSPECTION','PACKED','WAREHOUSE_RECEIVED','CONTAINER_ASSIGNED','PORT_REACHED','CUSTOMS_CLEARANCE_CN','SHIP_DEPARTED','IN_TRANSIT','INDIAN_PORT_ARRIVAL','CUSTOMS_CLEARED_IN','WAREHOUSE_ARRIVAL_IN','OUT_FOR_DELIVERY','DELIVERED'];

  const shipments = [
    { shipment_number: 'SF-SHP-2026-001', order_id: ordIds[0], customer_id: custIds[0], current_status: 'IN_TRANSIT', shipping_method: 'sea', container_id: contIds[0], origin_warehouse_id: whIds[0], destination_warehouse_id: whIds[2], origin_port: 'Shenzhen Yantian', destination_port: 'JNPT Mumbai', vessel_name: 'MSC GULSUN', voyage_number: 'VY-2026-045', booking_number: 'BK-MSC-78901', bill_of_lading_number: 'MSCU-BL-2026-001', total_weight_kg: 1110, total_volume_cbm: 12.5, total_packages: 60, estimated_departure: daysAgo(10), actual_departure: daysAgo(10), estimated_arrival: daysFromNow(5), actual_arrival: null, estimated_delivery: daysFromNow(10), actual_delivery: null, current_lat: 10.5, current_lng: 85.3, health_status: 'on_track', delay_reason: null, delay_days: 0, insurance_value: 2000000, declared_value: 1935360, assigned_staff: {}, created_at: daysAgo(45) },
    { shipment_number: 'SF-SHP-2026-002', order_id: ordIds[1], customer_id: custIds[1], current_status: 'PACKED', shipping_method: 'sea', container_id: null, origin_warehouse_id: whIds[1], destination_warehouse_id: whIds[3], origin_port: 'Guangzhou Nansha', destination_port: 'JNPT Mumbai', vessel_name: null, voyage_number: null, booking_number: null, bill_of_lading_number: null, total_weight_kg: 750, total_volume_cbm: 8.2, total_packages: 300, estimated_departure: daysFromNow(5), actual_departure: null, estimated_arrival: daysFromNow(25), actual_arrival: null, estimated_delivery: daysFromNow(30), actual_delivery: null, current_lat: 23.1291, current_lng: 113.2644, health_status: 'on_track', delay_reason: null, delay_days: 0, insurance_value: 700000, declared_value: 622080, assigned_staff: {}, created_at: daysAgo(30) },
    { shipment_number: 'SF-SHP-2026-003', order_id: ordIds[2], customer_id: custIds[2], current_status: 'DELIVERED', shipping_method: 'sea', container_id: contIds[1], origin_warehouse_id: whIds[0], destination_warehouse_id: whIds[2], origin_port: 'Shenzhen Yantian', destination_port: 'Chennai Port', vessel_name: 'COSCO SHIPPING ARIES', voyage_number: 'VY-2026-032', booking_number: 'BK-COS-45678', bill_of_lading_number: 'COSU-BL-2026-003', total_weight_kg: 292, total_volume_cbm: 3.8, total_packages: 650, estimated_departure: daysAgo(45), actual_departure: daysAgo(44), estimated_arrival: daysAgo(20), actual_arrival: daysAgo(19), estimated_delivery: daysAgo(10), actual_delivery: daysAgo(8), current_lat: 12.9716, current_lng: 77.5946, health_status: 'on_track', delay_reason: null, delay_days: 0, insurance_value: 300000, declared_value: 262080, assigned_staff: {}, created_at: daysAgo(60) },
    { shipment_number: 'SF-SHP-2026-004', order_id: ordIds[3], customer_id: custIds[3], current_status: 'SUPPLIER_CONFIRMED', shipping_method: 'air', container_id: null, origin_warehouse_id: whIds[0], destination_warehouse_id: whIds[2], origin_port: 'Shanghai Pudong Airport', destination_port: 'Mumbai Airport', vessel_name: null, voyage_number: null, booking_number: null, bill_of_lading_number: null, total_weight_kg: 60, total_volume_cbm: 0.8, total_packages: 200, estimated_departure: daysFromNow(10), actual_departure: null, estimated_arrival: daysFromNow(12), actual_arrival: null, estimated_delivery: daysFromNow(15), actual_delivery: null, current_lat: 31.2304, current_lng: 121.4737, health_status: 'on_track', delay_reason: null, delay_days: 0, insurance_value: 600000, declared_value: 506880, assigned_staff: {}, created_at: daysAgo(15) },
    { shipment_number: 'SF-SHP-2026-005', order_id: ordIds[4], customer_id: custIds[4], current_status: 'CUSTOMS_CLEARANCE_CN', shipping_method: 'sea', container_id: null, origin_warehouse_id: whIds[0], destination_warehouse_id: whIds[2], origin_port: 'Shenzhen Yantian', destination_port: 'Chennai Port', vessel_name: 'EVER GIVEN', voyage_number: 'VY-2026-051', booking_number: 'BK-EVR-11223', bill_of_lading_number: null, total_weight_kg: 30, total_volume_cbm: 1.2, total_packages: 500, estimated_departure: daysFromNow(2), actual_departure: null, estimated_arrival: daysFromNow(22), actual_arrival: null, estimated_delivery: daysFromNow(28), actual_delivery: null, current_lat: 22.5431, current_lng: 114.0579, health_status: 'at_risk', delay_reason: 'Customs documentation pending review', delay_days: 1, insurance_value: 500000, declared_value: 489600, assigned_staff: {}, created_at: daysAgo(20) },
    { shipment_number: 'SF-SHP-2026-006', order_id: ordIds[5], customer_id: custIds[5], current_status: 'DELIVERED', shipping_method: 'sea', container_id: null, origin_warehouse_id: whIds[1], destination_warehouse_id: whIds[2], origin_port: 'Guangzhou Nansha', destination_port: 'Kolkata Port', vessel_name: 'MAERSK MAJESTIC', voyage_number: 'VY-2026-028', booking_number: 'BK-MAE-99887', bill_of_lading_number: 'MAEU-BL-2026-006', total_weight_kg: 540, total_volume_cbm: 6.5, total_packages: 200, estimated_departure: daysAgo(70), actual_departure: daysAgo(69), estimated_arrival: daysAgo(42), actual_arrival: daysAgo(41), estimated_delivery: daysAgo(32), actual_delivery: daysAgo(30), current_lat: 22.5726, current_lng: 88.3639, health_status: 'on_track', delay_reason: null, delay_days: 0, insurance_value: 250000, declared_value: 207360, assigned_staff: {}, created_at: daysAgo(90) },
  ];
  const shipIds = await db.shipments.bulkAdd(shipments, { allKeys: true });

  // ─── TRACKING UPDATES (full journey for shipment 1 & 3) ───
  const trackingUpdates = [];

  // Shipment 1: IN_TRANSIT (stages 1-11 completed)
  const ship1Stages = stages.slice(0, 11);
  ship1Stages.forEach((stage, i) => {
    trackingUpdates.push({
      shipment_id: shipIds[0], status: stage, sub_status: null,
      timestamp: daysAgo(45 - i * 3),
      gps_lat: i < 8 ? 22.5431 + (i * 0.2) : 10.5 + (i * 0.5),
      gps_lng: i < 8 ? 114.0579 - (i * 0.5) : 85.3 + (i * 2),
      location_name: i < 6 ? 'Shenzhen, China' : i < 9 ? 'Shenzhen Port' : 'Indian Ocean',
      updated_by: [userIds[7], userIds[2], userIds[1], userIds[3], userIds[3], userIds[3], userIds[4], userIds[4], userIds[5], userIds[4], userIds[4]][i],
      images: [], documents: [],
      notes: `${stage.replace(/_/g, ' ')} - Update #${i + 1}`,
      is_customer_visible: true, notification_sent: true,
      notification_channels: ['in_app', 'email'],
      created_at: daysAgo(45 - i * 3),
    });
  });

  // Shipment 3: DELIVERED (all 16 stages)
  stages.forEach((stage, i) => {
    trackingUpdates.push({
      shipment_id: shipIds[2], status: stage, sub_status: null,
      timestamp: daysAgo(60 - i * 3),
      gps_lat: i < 6 ? 22.5431 : i < 12 ? 15.0 + i : 12.9716,
      gps_lng: i < 6 ? 114.0579 : i < 12 ? 90.0 + i * 2 : 77.5946,
      location_name: i < 6 ? 'Shenzhen, China' : i < 9 ? 'Shenzhen Port' : i < 12 ? 'At Sea / Chennai Port' : i < 14 ? 'Mumbai Warehouse' : 'Bangalore',
      updated_by: [userIds[7], userIds[2], userIds[1], userIds[3], userIds[3], userIds[3], userIds[4], userIds[4], userIds[5], userIds[4], userIds[4], userIds[4], userIds[5], userIds[6], userIds[8], userIds[8]][i],
      images: [], documents: [],
      notes: `${stage.replace(/_/g, ' ')} completed`,
      is_customer_visible: true, notification_sent: true,
      notification_channels: ['in_app', 'email'],
      created_at: daysAgo(60 - i * 3),
    });
  });

  // Other shipments partial updates
  [
    { sid: shipIds[1], stagesCount: 5, base: 30 },
    { sid: shipIds[3], stagesCount: 2, base: 15 },
    { sid: shipIds[4], stagesCount: 9, base: 20 },
    { sid: shipIds[5], stagesCount: 16, base: 90 },
  ].forEach(({ sid, stagesCount, base }) => {
    stages.slice(0, stagesCount).forEach((stage, i) => {
      trackingUpdates.push({
        shipment_id: sid, status: stage, sub_status: null,
        timestamp: daysAgo(base - i * 2),
        gps_lat: 22.5 + i, gps_lng: 114.0 - i * 3,
        location_name: i < 6 ? 'China' : 'In Transit',
        updated_by: userIds[1],
        images: [], documents: [],
        notes: `${stage.replace(/_/g, ' ')} recorded`,
        is_customer_visible: true, notification_sent: true,
        notification_channels: ['in_app'],
        created_at: daysAgo(base - i * 2),
      });
    });
  });

  await db.trackingUpdates.bulkAdd(trackingUpdates);

  // ─── DOCUMENTS ───
  const documents = [
    { order_id: ordIds[0], shipment_id: shipIds[0], type: 'proforma_invoice', title: 'Proforma Invoice - SF-ORD-2026-001', file_name: 'PI-001.pdf', file_data: null, file_size: 245000, mime_type: 'application/pdf', version: 1, uploaded_by: userIds[7], is_customer_visible: true, status: 'final', created_at: daysAgo(45) },
    { order_id: ordIds[0], shipment_id: shipIds[0], type: 'purchase_order', title: 'Purchase Order - LED Displays', file_name: 'PO-001.pdf', file_data: null, file_size: 198000, mime_type: 'application/pdf', version: 1, uploaded_by: userIds[1], is_customer_visible: false, status: 'final', created_at: daysAgo(40) },
    { order_id: ordIds[0], shipment_id: shipIds[0], type: 'qc_report', title: 'Quality Inspection Report', file_name: 'QC-001.pdf', file_data: null, file_size: 520000, mime_type: 'application/pdf', version: 1, uploaded_by: userIds[3], is_customer_visible: true, status: 'final', created_at: daysAgo(35) },
    { order_id: ordIds[0], shipment_id: shipIds[0], type: 'packing_list', title: 'Packing List - 60 Units', file_name: 'PL-001.pdf', file_data: null, file_size: 156000, mime_type: 'application/pdf', version: 1, uploaded_by: userIds[3], is_customer_visible: true, status: 'final', created_at: daysAgo(32) },
    { order_id: ordIds[0], shipment_id: shipIds[0], type: 'bill_of_lading', title: 'Bill of Lading - MSC GULSUN', file_name: 'BOL-001.pdf', file_data: null, file_size: 312000, mime_type: 'application/pdf', version: 2, uploaded_by: userIds[4], is_customer_visible: true, status: 'final', created_at: daysAgo(15) },
    { order_id: ordIds[2], shipment_id: shipIds[2], type: 'commercial_invoice', title: 'Commercial Invoice - Water Bottles', file_name: 'CI-003.pdf', file_data: null, file_size: 189000, mime_type: 'application/pdf', version: 1, uploaded_by: userIds[7], is_customer_visible: true, status: 'final', created_at: daysAgo(55) },
    { order_id: ordIds[2], shipment_id: shipIds[2], type: 'bill_of_entry', title: 'Bill of Entry - Chennai Customs', file_name: 'BOE-003.pdf', file_data: null, file_size: 278000, mime_type: 'application/pdf', version: 1, uploaded_by: userIds[5], is_customer_visible: true, status: 'final', created_at: daysAgo(20) },
    { order_id: ordIds[2], shipment_id: shipIds[2], type: 'gst_invoice', title: 'GST Invoice - Import Duty', file_name: 'GST-003.pdf', file_data: null, file_size: 145000, mime_type: 'application/pdf', version: 1, uploaded_by: userIds[5], is_customer_visible: true, status: 'final', created_at: daysAgo(19) },
    { order_id: ordIds[2], shipment_id: shipIds[2], type: 'proof_of_delivery', title: 'Proof of Delivery - Bangalore', file_name: 'POD-003.pdf', file_data: null, file_size: 890000, mime_type: 'application/pdf', version: 1, uploaded_by: userIds[8], is_customer_visible: true, status: 'final', created_at: daysAgo(8) },
  ];
  await db.documents.bulkAdd(documents);

  // ─── PAYMENTS ───
  const payments = [
    { order_id: ordIds[0], customer_id: custIds[0], amount: 751612, currency: 'INR', payment_method: 'bank_transfer', payment_date: daysAgo(44), reference_number: 'TXN-20260601-001', status: 'completed', notes: '30% advance payment', created_at: daysAgo(44) },
    { order_id: ordIds[1], customer_id: custIds[1], amount: 425079, currency: 'INR', payment_method: 'bank_transfer', payment_date: daysAgo(29), reference_number: 'TXN-20260615-002', status: 'completed', notes: '50% advance', created_at: daysAgo(29) },
    { order_id: ordIds[1], customer_id: custIds[1], amount: 425079, currency: 'INR', payment_method: 'upi', payment_date: daysAgo(25), reference_number: 'TXN-20260619-003', status: 'completed', notes: '50% balance', created_at: daysAgo(25) },
    { order_id: ordIds[2], customer_id: custIds[2], amount: 367358, currency: 'INR', payment_method: 'bank_transfer', payment_date: daysAgo(10), reference_number: 'TXN-20260704-004', status: 'completed', notes: 'Full payment via LC', created_at: daysAgo(10) },
    { order_id: ordIds[3], customer_id: custIds[3], amount: 401731, currency: 'INR', payment_method: 'bank_transfer', payment_date: daysAgo(14), reference_number: 'TXN-20260630-005', status: 'completed', notes: '50% advance', created_at: daysAgo(14) },
    { order_id: ordIds[5], customer_id: custIds[5], amount: 290038, currency: 'INR', payment_method: 'bank_transfer', payment_date: daysAgo(28), reference_number: 'TXN-20260616-006', status: 'completed', notes: 'Full payment', created_at: daysAgo(28) },
  ];
  await db.payments.bulkAdd(payments);

  // ─── NOTIFICATIONS ───
  const notifications = [];
  const notifTypes = ['shipment_update', 'order_update', 'document', 'payment', 'system'];
  const notifMessages = [
    { title: 'Shipment In Transit', message: 'SF-SHP-2026-001 has departed from Shenzhen Port and is now in transit.', type: 'shipment_update', link: '/shipments' },
    { title: 'Order Confirmed', message: 'Order SF-ORD-2026-004 has been confirmed by the supplier.', type: 'order_update', link: '/orders' },
    { title: 'New Document Uploaded', message: 'Bill of Lading has been uploaded for shipment SF-SHP-2026-001.', type: 'document', link: '/documents' },
    { title: 'Payment Received', message: '₹4,25,079 received from Mehta Import House for order SF-ORD-2026-002.', type: 'payment', link: '/orders' },
    { title: 'Shipment Delivered', message: 'SF-SHP-2026-003 has been delivered successfully to Gupta Traders, Bangalore.', type: 'shipment_update', link: '/shipments' },
    { title: 'Quality Inspection Passed', message: 'QC passed for 60 LED Display Modules. No defects found.', type: 'shipment_update', link: '/shipments' },
    { title: 'Customs Delay Warning', message: 'SF-SHP-2026-005 is facing customs clearance delay at Shenzhen Port.', type: 'alert', link: '/shipments' },
    { title: 'New Customer Registered', message: 'TechHub Solutions has been added as a new enterprise customer.', type: 'system', link: '/customers' },
    { title: 'Container Assigned', message: 'Container MSCU-1234567 assigned to shipment SF-SHP-2026-001.', type: 'shipment_update', link: '/shipments' },
    { title: 'Monthly Report Ready', message: 'June 2026 import analytics report is ready for download.', type: 'system', link: '/analytics' },
  ];

  // Generate notifications for different users
  [userIds[0], userIds[1], userIds[7], userIds[9]].forEach((uid) => {
    notifMessages.forEach((msg, i) => {
      notifications.push({
        user_id: uid, type: msg.type, title: msg.title, message: msg.message,
        link: msg.link, icon: null, priority: i === 6 ? 'high' : 'normal',
        channels: ['in_app', 'email'], is_read: i > 5 ? false : true,
        read_at: i > 5 ? null : daysAgo(i), created_at: daysAgo(i + 1),
      });
    });
  });

  await db.notifications.bulkAdd(notifications);

  // ─── SUPPORT TICKETS ───
  const tickets = [
    { ticket_number: 'SF-TKT-001', customer_id: custIds[4], order_id: ordIds[4], shipment_id: shipIds[4], subject: 'Customs clearance delay on SF-SHP-2026-005', description: 'The shipment has been stuck in customs clearance for 2 days. Please expedite.', category: 'delay', priority: 'high', status: 'in_progress', assigned_to: userIds[5], resolved_at: null, created_at: daysAgo(2), updated_at: daysAgo(1) },
    { ticket_number: 'SF-TKT-002', customer_id: custIds[0], order_id: ordIds[0], shipment_id: shipIds[0], subject: 'Request ETA update for LED Display shipment', description: 'Can you provide an updated ETA for shipment SF-SHP-2026-001?', category: 'other', priority: 'normal', status: 'resolved', assigned_to: userIds[7], resolved_at: daysAgo(3), created_at: daysAgo(5), updated_at: daysAgo(3) },
    { ticket_number: 'SF-TKT-003', customer_id: custIds[2], order_id: ordIds[2], shipment_id: shipIds[2], subject: 'Minor packaging damage on delivery', description: '2 outer cartons had minor dents. Products inside are fine. Just reporting for records.', category: 'damage', priority: 'low', status: 'closed', assigned_to: userIds[8], resolved_at: daysAgo(6), created_at: daysAgo(8), updated_at: daysAgo(6) },
  ];
  await db.supportTickets.bulkAdd(tickets);

  // ─── MESSAGES ───
  const messages = [
    { ticket_id: 1, sender_id: userIds[9], receiver_id: userIds[5], message: 'Hi, the shipment SF-SHP-2026-005 seems to be stuck at customs. Can you check?', attachments: null, is_read: true, created_at: daysAgo(2) },
    { ticket_id: 1, sender_id: userIds[5], receiver_id: userIds[9], message: 'We are working on it. There was a documentation issue that has been resolved. Expecting clearance within 24 hours.', attachments: null, is_read: true, created_at: daysAgo(1) },
    { ticket_id: 2, sender_id: userIds[9], receiver_id: userIds[7], message: 'Hi Rahul, can you share the latest ETA for the LED display shipment?', attachments: null, is_read: true, created_at: daysAgo(5) },
    { ticket_id: 2, sender_id: userIds[7], receiver_id: userIds[9], message: 'Hi Anita, the vessel is on schedule. Expected at JNPT by July 23. I will update the tracking page.', attachments: null, is_read: true, created_at: daysAgo(4) },
  ];
  await db.messages.bulkAdd(messages);

  // ─── AUDIT LOGS ───
  const auditLogs = [];
  const actions = ['create', 'update', 'view', 'login'];
  const entities = ['order', 'shipment', 'customer', 'document', 'auth'];

  for (let i = 0; i < 50; i++) {
    auditLogs.push({
      userId: userIds[i % userIds.length],
      action: actions[i % actions.length],
      entity: entities[i % entities.length],
      entityId: (i % 8) + 1,
      changes: i % 4 === 1 ? { status: { old: 'processing', new: 'shipped' } } : null,
      ip_address: '192.168.1.' + (i % 255),
      user_agent: 'Mozilla/5.0',
      createdAt: daysAgo(i),
    });
  }
  await db.auditLogs.bulkAdd(auditLogs);

  // ─── SETTINGS ───
  const settings = [
    { key: 'company_name', value: 'ShipFlow Logistics Pvt Ltd', category: 'general' },
    { key: 'company_email', value: 'info@shipflow.com', category: 'general' },
    { key: 'company_phone', value: '+91 22 4567 8900', category: 'general' },
    { key: 'company_address', value: '15th Floor, World Trade Centre, Cuffe Parade, Mumbai 400005', category: 'general' },
    { key: 'company_gstin', value: '27AADCS1234F1ZP', category: 'general' },
    { key: 'default_currency', value: 'INR', category: 'finance' },
    { key: 'exchange_rate_cny_inr', value: 11.52, category: 'finance' },
    { key: 'default_gst_rate', value: 18, category: 'finance' },
    { key: 'notification_email_enabled', value: true, category: 'notifications' },
    { key: 'notification_sms_enabled', value: true, category: 'notifications' },
    { key: 'notification_whatsapp_enabled', value: true, category: 'notifications' },
  ];
  await db.settings.bulkAdd(settings);

  // ─── SHIPMENT ROUTES ───
  const routes = [
    // Route for shipment 1 (Shenzhen → Mumbai)
    { shipment_id: shipIds[0], sequence: 1, location_name: 'Shenzhen Warehouse', location_type: 'warehouse', gps_lat: 22.5431, gps_lng: 114.0579, estimated_arrival: daysAgo(30), actual_arrival: daysAgo(30), status: 'departed' },
    { shipment_id: shipIds[0], sequence: 2, location_name: 'Shenzhen Yantian Port', location_type: 'port', gps_lat: 22.5600, gps_lng: 114.2800, estimated_arrival: daysAgo(15), actual_arrival: daysAgo(15), status: 'departed' },
    { shipment_id: shipIds[0], sequence: 3, location_name: 'Singapore Strait', location_type: 'transit', gps_lat: 1.3521, gps_lng: 103.8198, estimated_arrival: daysAgo(5), actual_arrival: daysAgo(5), status: 'departed' },
    { shipment_id: shipIds[0], sequence: 4, location_name: 'Indian Ocean (Current)', location_type: 'transit', gps_lat: 10.5, gps_lng: 85.3, estimated_arrival: daysAgo(0), actual_arrival: null, status: 'arrived' },
    { shipment_id: shipIds[0], sequence: 5, location_name: 'JNPT Mumbai Port', location_type: 'port', gps_lat: 18.9500, gps_lng: 72.9500, estimated_arrival: daysFromNow(5), actual_arrival: null, status: 'pending' },
    { shipment_id: shipIds[0], sequence: 6, location_name: 'Mumbai Warehouse', location_type: 'warehouse', gps_lat: 19.0760, gps_lng: 72.8777, estimated_arrival: daysFromNow(7), actual_arrival: null, status: 'pending' },
    { shipment_id: shipIds[0], sequence: 7, location_name: 'Mumbai (Customer)', location_type: 'delivery', gps_lat: 19.0760, gps_lng: 72.8777, estimated_arrival: daysFromNow(10), actual_arrival: null, status: 'pending' },
  ];
  await db.shipmentRoutes.bulkAdd(routes);

  console.log('✅ ShipFlow database seeded successfully');
}
