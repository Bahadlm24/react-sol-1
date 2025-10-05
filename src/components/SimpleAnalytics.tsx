import { useState, useEffect } from 'react';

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

interface DepartmentData {
  department: string;
  employee_count: number;
  avg_salary: number;
  max_salary: number;
  min_salary: number;
}

const SimpleAnalytics = () => {
  const [salesSummary, setSalesSummary] = useState<SalesSummary | null>(null);
  const [categoryData, setCategoryData] = useState<CategoryData[]>([]);
  const [departmentData, setDepartmentData] = useState<DepartmentData[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const API_BASE = 'http://localhost:5000/api';

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        
        const [summaryRes, categoryRes, departmentRes] = await Promise.all([
          fetch(`${API_BASE}/analytics/sales-summary`),
          fetch(`${API_BASE}/analytics/sales-by-category`),
          fetch(`${API_BASE}/analytics/department-summary`),
        ]);

        if (!summaryRes.ok || !categoryRes.ok || !departmentRes.ok) {
          throw new Error('Veri alınamadı. Backend çalışıyor mu?');
        }

        const summaryData = await summaryRes.json();
        const categoryDataRes = await categoryRes.json();
        const departmentDataRes = await departmentRes.json();

        setSalesSummary(summaryData);
        setCategoryData(categoryDataRes);
        setDepartmentData(departmentDataRes);
        
      } catch (err: any) {
        console.error('Veri yüklenirken hata:', err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) {
    return (
      <div style={{ 
        padding: '40px', 
        textAlign: 'center',
        fontSize: '18px',
      }}>
        <div style={{ 
          display: 'inline-block',
          width: '40px',
          height: '40px',
          border: '4px solid #f3f3f3',
          borderTop: '4px solid #3498db',
          borderRadius: '50%',
          animation: 'spin 1s linear infinite',
          marginBottom: '20px'
        }}></div>
        <p>📊 Analiz verileri yükleniyor...</p>
        <style>{`
          @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
          }
        `}</style>
      </div>
    );
  }

  if (error) {
    return (
      <div style={{ 
        padding: '40px', 
        textAlign: 'center',
        backgroundColor: '#ffe6e6',
        border: '2px solid #ff4444',
        borderRadius: '10px',
        margin: '20px'
      }}>
        <h3 style={{ color: '#cc0000' }}>❌ Bağlantı Hatası</h3>
        <p>{error}</p>
        <p style={{ marginTop: '20px' }}>
          <strong>Çözüm:</strong> Backend server'ını başlatın:
        </p>
        <code style={{ 
          backgroundColor: '#f5f5f5',
          padding: '10px',
          borderRadius: '5px',
          display: 'block',
          marginTop: '10px'
        }}>
          cd backend && npm install && npm run dev
        </code>
        <button 
          onClick={() => window.location.reload()}
          style={{
            backgroundColor: '#3498db',
            color: 'white',
            padding: '10px 20px',
            border: 'none',
            borderRadius: '5px',
            cursor: 'pointer',
            marginTop: '15px',
            fontSize: '16px'
          }}
        >
          🔄 Tekrar Dene
        </button>
      </div>
    );
  }

  return (
    <div style={{ padding: '20px' }}>
      <h1 style={{ color: '#2c3e50', marginBottom: '30px' }}>📈 İşletme Analizleri</h1>
      
      {/* Summary Cards */}
      {salesSummary && (
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', 
          gap: '20px', 
          marginBottom: '40px' 
        }}>
          <div style={{
            backgroundColor: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            background: '#667eea',
            color: 'white',
            padding: '25px',
            borderRadius: '15px',
            boxShadow: '0 8px 16px rgba(0,0,0,0.1)',
            textAlign: 'center',
          }}>
            <h3 style={{ margin: '0 0 10px 0', fontSize: '16px' }}>💰 Toplam Gelir</h3>
            <p style={{ 
              margin: '0', 
              fontSize: '32px', 
              fontWeight: 'bold' 
            }}>₺{salesSummary.total_revenue?.toLocaleString()}</p>
          </div>
          
          <div style={{
            backgroundColor: '#2ecc71',
            color: 'white',
            padding: '25px',
            borderRadius: '15px',
            boxShadow: '0 8px 16px rgba(0,0,0,0.1)',
            textAlign: 'center',
          }}>
            <h3 style={{ margin: '0 0 10px 0', fontSize: '16px' }}>📦 Toplam Satış</h3>
            <p style={{ 
              margin: '0', 
              fontSize: '32px', 
              fontWeight: 'bold' 
            }}>{salesSummary.total_sales}</p>
          </div>
          
          <div style={{
            backgroundColor: '#f39c12',
            color: 'white',
            padding: '25px',
            borderRadius: '15px',
            boxShadow: '0 8px 16px rgba(0,0,0,0.1)',
            textAlign: 'center',
          }}>
            <h3 style={{ margin: '0 0 10px 0', fontSize: '16px' }}>📈 Ortalama Satış</h3>
            <p style={{ 
              margin: '0', 
              fontSize: '32px', 
              fontWeight: 'bold' 
            }}>₺{Math.round(salesSummary.avg_sale_value || 0).toLocaleString()}</p>
          </div>
          
          <div style={{
            backgroundColor: '#e74c3c',
            color: 'white',
            padding: '25px',
            borderRadius: '15px',
            boxShadow: '0 8px 16px rgba(0,0,0,0.1)',
            textAlign: 'center',
          }}>
            <h3 style={{ margin: '0 0 10px 0', fontSize: '16px' }}>📊 Satılan Ürün</h3>
            <p style={{ 
              margin: '0', 
              fontSize: '32px', 
              fontWeight: 'bold' 
            }}>{salesSummary.total_items_sold}</p>
          </div>
        </div>
      )}

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '30px' }}>
        
        {/* Category Analysis */}
        <div style={{
          backgroundColor: 'white',
          padding: '25px',
          borderRadius: '15px',
          boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
        }}>
          <h3 style={{ color: '#2c3e50', marginBottom: '20px' }}>🏷️ Kategoriye Göre Satış Analizi</h3>
          
          {categoryData.map((item, index) => {
            const maxRevenue = Math.max(...categoryData.map(c => c.revenue));
            const percentage = (item.revenue / maxRevenue) * 100;
            
            return (
              <div key={index} style={{ marginBottom: '15px' }}>
                <div style={{ 
                  display: 'flex', 
                  justifyContent: 'space-between', 
                  marginBottom: '5px' 
                }}>
                  <strong>{item.category}</strong>
                  <span>₺{item.revenue.toLocaleString()}</span>
                </div>
                
                <div style={{
                  backgroundColor: '#ecf0f1',
                  height: '8px',
                  borderRadius: '4px',
                  overflow: 'hidden',
                }}>
                  <div style={{
                    backgroundColor: ['#3498db', '#2ecc71', '#f39c12', '#e74c3c', '#9b59b6'][index % 5],
                    width: `${percentage}%`,
                    height: '100%',
                    transition: 'width 0.3s ease',
                  }}></div>
                </div>
                
                <div style={{ 
                  fontSize: '12px', 
                  color: '#7f8c8d', 
                  marginTop: '5px',
                  display: 'flex',
                  justifyContent: 'space-between'
                }}>
                  <span>{item.sale_count} satış</span>
                  <span>{item.items_sold} ürün</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Department Analysis */}
        <div style={{
          backgroundColor: 'white',
          padding: '25px',
          borderRadius: '15px',
          boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
        }}>
          <h3 style={{ color: '#2c3e50', marginBottom: '20px' }}>🏢 Departman Analizi</h3>
          
          {departmentData.map((item, index) => (
            <div key={index} style={{
              padding: '15px',
              backgroundColor: '#f8f9fa',
              borderRadius: '8px',
              marginBottom: '10px',
              border: '1px solid #e9ecef',
            }}>
              <div style={{ 
                display: 'flex', 
                justifyContent: 'space-between', 
                alignItems: 'center',
                marginBottom: '8px'
              }}>
                <h4 style={{ margin: 0, color: '#2c3e50' }}>{item.department}</h4>
                <span style={{
                  backgroundColor: '#3498db',
                  color: 'white',
                  padding: '2px 8px',
                  borderRadius: '12px',
                  fontSize: '12px',
                }}>
                  {item.employee_count} kişi
                </span>
              </div>
              
              <div style={{ fontSize: '14px', color: '#555' }}>
                <div style={{ marginBottom: '4px' }}>
                  <strong>Ortalama Maaş:</strong> ₺{Math.round(item.avg_salary).toLocaleString()}
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span><strong>Min:</strong> ₺{Math.round(item.min_salary).toLocaleString()}</span>
                  <span><strong>Max:</strong> ₺{Math.round(item.max_salary).toLocaleString()}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Performance Indicators */}
      <div style={{ marginTop: '40px' }}>
        <h3 style={{ color: '#2c3e50', marginBottom: '20px' }}>📋 Performans Göstergeleri</h3>
        
        <div style={{
          backgroundColor: 'white',
          padding: '25px',
          borderRadius: '15px',
          boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
        }}>
          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', 
            gap: '20px' 
          }}>
            
            {salesSummary && (
              <>
                <div style={{ textAlign: 'center' }}>
                  <div style={{ fontSize: '24px', marginBottom: '5px' }}>📈</div>
                  <div style={{ fontSize: '18px', fontWeight: 'bold', color: '#2ecc71' }}>
                    %{((salesSummary.total_revenue / 100000) * 100).toFixed(1)}
                  </div>
                  <div style={{ fontSize: '14px', color: '#7f8c8d' }}>Hedef Gerçekleşme</div>
                </div>
                
                <div style={{ textAlign: 'center' }}>
                  <div style={{ fontSize: '24px', marginBottom: '5px' }}>⭐</div>
                  <div style={{ fontSize: '18px', fontWeight: 'bold', color: '#f39c12' }}>
                    {categoryData.length}
                  </div>
                  <div style={{ fontSize: '14px', color: '#7f8c8d' }}>Aktif Kategori</div>
                </div>
                
                <div style={{ textAlign: 'center' }}>
                  <div style={{ fontSize: '24px', marginBottom: '5px' }}>👥</div>
                  <div style={{ fontSize: '18px', fontWeight: 'bold', color: '#3498db' }}>
                    {departmentData.reduce((acc, dept) => acc + dept.employee_count, 0)}
                  </div>
                  <div style={{ fontSize: '14px', color: '#7f8c8d' }}>Toplam Çalışan</div>
                </div>
                
                <div style={{ textAlign: 'center' }}>
                  <div style={{ fontSize: '24px', marginBottom: '5px' }}>🏢</div>
                  <div style={{ fontSize: '18px', fontWeight: 'bold', color: '#9b59b6' }}>
                    {departmentData.length}
                  </div>
                  <div style={{ fontSize: '14px', color: '#7f8c8d' }}>Aktif Departman</div>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SimpleAnalytics;
