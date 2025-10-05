import { useState, useEffect } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { analyticsAPI, usersAPI, salesAPI } from '../services/api';

interface SalesSummary {
  total_sales: number;
  total_revenue: number;
  avg_sale_value: number;
  total_items_sold: number;
}

interface CategoryData {
  category: string;
  sale_count: number;
  revenue: number;
  items_sold: number;
}

interface RegionData {
  region: string;
  sale_count: number;
  revenue: number;
}

const Dashboard = () => {
  const [salesSummary, setSalesSummary] = useState<SalesSummary | null>(null);
  const [categoryData, setCategoryData] = useState<CategoryData[]>([]);
  const [regionData, setRegionData] = useState<RegionData[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const colors = ['#8884d8', '#82ca9d', '#ffc658', '#ff7300', '#0088fe'];

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        
        const [summaryRes, categoryRes, regionRes] = await Promise.all([
          analyticsAPI.getSalesSummary(),
          analyticsAPI.getSalesByCategory(),
          analyticsAPI.getSalesByRegion(),
        ]);

        setSalesSummary(summaryRes.data);
        setCategoryData(categoryRes.data);
        setRegionData(regionRes.data);
        
      } catch (err) {
        console.error('Veri yüklenirken hata:', err);
        setError('Veri yüklenirken hata oluştu. Backend çalışıyor mu?');
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) {
    return (
      <div className="dashboard-loading">
        <div className="spinner"></div>
        <p>Veriler yükleniyor...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="dashboard-error">
        <h3>❌ Hata</h3>
        <p>{error}</p>
        <button onClick={() => window.location.reload()}>Tekrar Dene</button>
      </div>
    );
  }

  return (
    <div style={{ padding: '20px' }}>
      <h1 style={{ color: '#2c3e50', marginBottom: '30px' }}>📊 İşletme Analytics Dashboard</h1>
      
      {/* Summary Cards */}
      {salesSummary && (
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', 
          gap: '20px', 
          marginBottom: '40px' 
        }}>
          <div className="summary-card">
            <h3>💰 Toplam Gelir</h3>
            <p className="big-number">₺{salesSummary.total_revenue?.toLocaleString()}</p>
          </div>
          
          <div className="summary-card">
            <h3>📦 Toplam Satış</h3>
            <p className="big-number">{salesSummary.total_sales}</p>
          </div>
          
          <div className="summary-card">
            <h3>📈 Ortalama Satış Değeri</h3>
            <p className="big-number">₺{salesSummary.avg_sale_value?.toLocaleString()}</p>
          </div>
          
          <div className="summary-card">
            <h3>📊 Satılan Ürün</h3>
            <p className="big-number">{salesSummary.total_items_sold}</p>
          </div>
        </div>
      )}

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '30px', marginBottom: '40px' }}>
        
        {/* Category Bar Chart */}
        <div className="chart-container">
          <h3>Kategoriye Göre Satışlar</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={categoryData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="category" />
              <YAxis />
              <Tooltip formatter={(value: any, name: string) => {
                if (name === 'revenue') {
                  return [`₺${Number(value).toLocaleString()}`, 'Gelir'];
                }
                return [value, name === 'sale_count' ? 'Satış Sayısı' : name];
              }} />
              <Bar dataKey="revenue" fill="#8884d8" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Region Pie Chart */}
        <div className="chart-container">
          <h3>Bölgeye Göre Gelir Dağılımı</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={regionData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ region, percent }: any) => `${region} (${(percent * 100).toFixed(0)}%)`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="revenue"
              >
                {regionData.map((_, index) => (
                  <Cell key={`cell-${index}`} fill={colors[index % colors.length]} />
                ))}
              </Pie>
              <Tooltip formatter={(value: any) => [`₺${Number(value).toLocaleString()}`, 'Gelir']} />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Data Tables */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '30px' }}>
        
        {/* Category Details Table */}
        <div className="table-container">
          <h3>Kategori Detayları</h3>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ backgroundColor: '#f8f9fa' }}>
                <th style={{ padding: '12px', textAlign: 'left', border: '1px solid #dee2e6' }}>Kategori</th>
                <th style={{ padding: '12px', textAlign: 'right', border: '1px solid #dee2e6' }}>Satış</th>
                <th style={{ padding: '12px', textAlign: 'right', border: '1px solid #dee2e6' }}>Gelir</th>
              </tr>
            </thead>
            <tbody>
              {categoryData.map((item, index) => (
                <tr key={index}>
                  <td style={{ padding: '12px', border: '1px solid #dee2e6' }}>{item.category}</td>
                  <td style={{ padding: '12px', textAlign: 'right', border: '1px solid #dee2e6' }}>{item.sale_count}</td>
                  <td style={{ padding: '12px', textAlign: 'right', border: '1px solid #dee2e6' }}>₺{item.revenue?.toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Region Details Table */}
        <div className="table-container">
          <h3>Bölge Detayları</h3>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ backgroundColor: '#f8f9fa' }}>
                <th style={{ padding: '12px', textAlign: 'left', border: '1px solid #dee2e6' }}>Bölge</th>
                <th style={{ padding: '12px', textAlign: 'right', border: '1px solid #dee2e6' }}>Satış</th>
                <th style={{ padding: '12px', textAlign: 'right', border: '1px solid #dee2e6' }}>Gelir</th>
              </tr>
            </thead>
            <tbody>
              {regionData.map((item, index) => (
                <tr key={index}>
                  <td style={{ padding: '12px', border: '1px solid #dee2e6' }}>{item.region}</td>
                  <td style={{ padding: '12px', textAlign: 'right', border: '1px solid #dee2e6' }}>{item.sale_count}</td>
                  <td style={{ padding: '12px', textAlign: 'right', border: '1px solid #dee2e6' }}>₺{item.revenue?.toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
