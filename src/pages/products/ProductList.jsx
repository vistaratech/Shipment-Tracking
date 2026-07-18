import { useState, useEffect } from 'react';
import { Package, Plus } from 'lucide-react';
import db from '../../database/db';
import DataTable from '../../components/ui/DataTable';
import { StatusBadge } from '../../components/ui/Badge';

export default function ProductList() {
  const [products, setProducts] = useState([]);
  useEffect(() => {
    db.products.toArray().then(async (data) => {
      const sups = await db.suppliers.toArray();
      const supMap = Object.fromEntries(sups.map(s => [s.id, s.company_name]));
      setProducts(data.map(p => ({ ...p, supplier_name: supMap[p.supplier_id] || 'Unknown' })));
    });
  }, []);

  const columns = [
    { key: 'sku', label: 'SKU', accessor: 'sku', render: (r) => <span style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-sm)', fontWeight: 600 }}>{r.sku}</span> },
    { key: 'name', label: 'Product', accessor: 'name', render: (r) => <span style={{ fontWeight: 600 }}>{r.name}</span> },
    { key: 'category', label: 'Category', accessor: 'category', render: (r) => <span className="badge badge-neutral">{r.category}</span> },
    { key: 'supplier', label: 'Supplier', accessor: 'supplier_name', render: (r) => <span style={{ fontSize: 'var(--text-sm)', color: 'var(--text-secondary)' }}>{r.supplier_name}</span> },
    { key: 'price_cny', label: 'Price (CNY)', accessor: 'unit_price_cny', render: (r) => <span>¥{r.unit_price_cny?.toLocaleString()}</span> },
    { key: 'price_inr', label: 'Price (INR)', accessor: 'unit_price_inr', render: (r) => <span style={{ fontWeight: 600 }}>₹{r.unit_price_inr?.toLocaleString()}</span> },
    { key: 'moq', label: 'MOQ', accessor: 'moq' },
    { key: 'status', label: 'Status', accessor: 'status', render: (r) => <StatusBadge status={r.status} /> },
  ];

  return (
    <div className="animate-fade-in">
      <div className="page-header">
        <div>
          <h1 className="page-title"><Package size={28} style={{ color: 'var(--accent-info)' }} /> Products</h1>
          <p className="page-subtitle">Product catalog with dual-currency pricing</p>
        </div>
        <div className="page-actions"><button className="btn btn-primary"><Plus size={16} /> Add Product</button></div>
      </div>
      <DataTable columns={columns} data={products} searchPlaceholder="Search products..." exportable onExport={() => {}} />
    </div>
  );
}
