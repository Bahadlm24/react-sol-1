import { useState, useEffect } from 'react';
import { useTheme } from '../contexts/ThemeContext';

interface QueryResult {
  columns: string[];
  data: any[];
  rowCount: number;
  executionTime: number;
}

const SQLQueryEditor = () => {
  const { theme } = useTheme();
  const [query, setQuery] = useState('');
  const [result, setResult] = useState<QueryResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [queryHistory, setQueryHistory] = useState<string[]>([]);

  const API_BASE = 'http://localhost:5000/api';

  // Örnek sorgular
  const sampleQueries = [
    {
      name: 'Tüm Kullanıcıları Listele',
      query: 'SELECT * FROM users ORDER BY created_at DESC;'
    },
    {
      name: 'Departman Bazında Maaş İstatistikleri',
      query: `SELECT 
  department,
  COUNT(*) as employee_count,
  ROUND(AVG(salary), 2) as avg_salary,
  MIN(salary) as min_salary,
  MAX(salary) as max_salary
FROM users 
WHERE department IS NOT NULL
GROUP BY department
ORDER BY avg_salary DESC;`
    },
    {
      name: 'En Çok Satış Yapan Bölgeler',
      query: `SELECT 
  region,
  COUNT(*) as sale_count,
  SUM(price * quantity) as total_revenue,
  ROUND(AVG(price * quantity), 2) as avg_sale_value
FROM sales 
WHERE region IS NOT NULL
GROUP BY region
ORDER BY total_revenue DESC;`
    },
    {
      name: 'Aylık Satış Trendi',
      query: `SELECT 
  strftime('%Y-%m', sale_date) as month,
  COUNT(*) as sale_count,
  SUM(price * quantity) as revenue
FROM sales 
GROUP BY strftime('%Y-%m', sale_date)
ORDER BY month DESC;`
    },
    {
      name: 'En Popüler Ürünler',
      query: `SELECT 
  product_name,
  category,
  SUM(quantity) as total_sold,
  SUM(price * quantity) as total_revenue,
  COUNT(*) as sale_count
FROM sales 
GROUP BY product_name, category
ORDER BY total_sold DESC
LIMIT 10;`
    },
    {
      name: 'Kullanıcı ve Proje Bilgileri (JOIN)',
      query: `SELECT 
  u.name as user_name,
  u.department,
  p.title as project_title,
  p.status,
  p.budget
FROM users u
LEFT JOIN projects p ON u.id = p.assigned_user_id
ORDER BY u.name;`
    }
  ];

  const executeQuery = async () => {
    if (!query.trim()) {
      setError('Lütfen bir SQL sorgusu girin');
      return;
    }

    setLoading(true);
    setError('');
    setResult(null);

    const startTime = Date.now();

    try {
      const response = await fetch(`${API_BASE}/sql/execute`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ query }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'SQL sorgusu çalıştırılamadı');
      }

      const executionTime = Date.now() - startTime;

      setResult({
        columns: data.columns || [],
        data: data.rows || [],
        rowCount: data.rows?.length || 0,
        executionTime,
      });

      // Query history'ye ekle
      if (!queryHistory.includes(query)) {
        const newHistory = [query, ...queryHistory.slice(0, 9)]; // Son 10 sorgu
        setQueryHistory(newHistory);
        localStorage.setItem('queryHistory', JSON.stringify(newHistory));
      }

    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  // Component mount olduğunda history'yi yükle
  useEffect(() => {
    const saved = localStorage.getItem('queryHistory');
    if (saved) {
      setQueryHistory(JSON.parse(saved));
    }
  }, []);

  return (
    <div style={{ 
      padding: '20px',
      backgroundColor: theme.colors.background,
      minHeight: '100vh'
    }}>
      <div style={{
        maxWidth: '1400px',
        margin: '0 auto',
      }}>
        <h1 style={{ 
          color: theme.colors.text, 
          marginBottom: '30px',
          fontSize: 'clamp(24px, 4vw, 36px)'
        }}>
          🗄️ SQL Sorgu Editörü
        </h1>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '20px',
          marginBottom: '30px'
        }}>
          {/* Query Input Area */}
          <div style={{
            backgroundColor: theme.colors.surface,
            padding: '20px',
            borderRadius: '12px',
            boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
            border: `1px solid ${theme.colors.border}`,
            gridColumn: 'span 2',
          }}>
            <h3 style={{ 
              color: theme.colors.text, 
              marginBottom: '15px',
              fontSize: 'clamp(16px, 2.5vw, 20px)'
            }}>
              SQL Sorgusu
            </h3>
            
            <textarea
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="SELECT * FROM users WHERE department = 'IT';"
              style={{
                width: '100%',
                height: '200px',
                padding: '15px',
                border: `2px solid ${theme.colors.border}`,
                borderRadius: '8px',
                fontSize: '14px',
                fontFamily: 'Monaco, Consolas, "Courier New", monospace',
                backgroundColor: theme.colors.background,
                color: theme.colors.text,
                resize: 'vertical',
                outline: 'none',
              }}
              onFocus={(e) => e.target.style.borderColor = theme.colors.primary}
              onBlur={(e) => e.target.style.borderColor = theme.colors.border}
            />

            <div style={{ 
              display: 'flex', 
              gap: '10px', 
              marginTop: '15px',
              flexWrap: 'wrap'
            }}>
              <button
                onClick={executeQuery}
                disabled={loading}
                style={{
                  backgroundColor: loading ? theme.colors.textSecondary : theme.colors.success,
                  color: 'white',
                  padding: '12px 24px',
                  border: 'none',
                  borderRadius: '6px',
                  cursor: loading ? 'not-allowed' : 'pointer',
                  fontSize: '14px',
                  fontWeight: 'bold',
                  minWidth: '120px'
                }}
              >
                {loading ? '⏳ Çalıştırılıyor...' : '▶️ Çalıştır'}
              </button>

              <button
                onClick={() => setQuery('')}
                style={{
                  backgroundColor: theme.colors.warning,
                  color: 'white',
                  padding: '12px 24px',
                  border: 'none',
                  borderRadius: '6px',
                  cursor: 'pointer',
                  fontSize: '14px',
                }}
              >
                🗑️ Temizle
              </button>
            </div>
          </div>

          {/* Sample Queries */}
          <div style={{
            backgroundColor: theme.colors.surface,
            padding: '20px',
            borderRadius: '12px',
            boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
            border: `1px solid ${theme.colors.border}`,
          }}>
            <h3 style={{ 
              color: theme.colors.text, 
              marginBottom: '15px',
              fontSize: 'clamp(16px, 2.5vw, 18px)'
            }}>
              📝 Örnek Sorgular
            </h3>
            
            <div style={{ maxHeight: '400px', overflowY: 'auto' }}>
              {sampleQueries.map((sample, index) => (
                <button
                  key={index}
                  onClick={() => setQuery(sample.query)}
                  style={{
                    display: 'block',
                    width: '100%',
                    padding: '12px',
                    margin: '8px 0',
                    backgroundColor: theme.colors.background,
                    border: `1px solid ${theme.colors.border}`,
                    borderRadius: '6px',
                    textAlign: 'left',
                    cursor: 'pointer',
                    color: theme.colors.text,
                    fontSize: '12px',
                    transition: 'all 0.2s ease',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor = theme.colors.primary;
                    e.currentTarget.style.color = 'white';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = theme.colors.background;
                    e.currentTarget.style.color = theme.colors.text;
                  }}
                >
                  <strong>{sample.name}</strong>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Error Display */}
        {error && (
          <div style={{
            backgroundColor: theme.colors.error,
            color: 'white',
            padding: '15px',
            borderRadius: '8px',
            marginBottom: '20px',
            fontSize: '14px',
          }}>
            <strong>❌ Hata:</strong> {error}
          </div>
        )}

        {/* Results */}
        {result && (
          <div style={{
            backgroundColor: theme.colors.surface,
            padding: '20px',
            borderRadius: '12px',
            boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
            border: `1px solid ${theme.colors.border}`,
          }}>
            <div style={{ 
              display: 'flex', 
              justifyContent: 'space-between', 
              alignItems: 'center',
              marginBottom: '15px',
              flexWrap: 'wrap',
              gap: '10px'
            }}>
              <h3 style={{ 
                color: theme.colors.text, 
                margin: 0,
                fontSize: 'clamp(16px, 2.5vw, 20px)'
              }}>
                📊 Sorgu Sonucu
              </h3>
              <div style={{ 
                fontSize: '12px', 
                color: theme.colors.textSecondary 
              }}>
                {result.rowCount} satır • {result.executionTime}ms
              </div>
            </div>

            <div style={{ 
              overflowX: 'auto',
              border: `1px solid ${theme.colors.border}`,
              borderRadius: '8px'
            }}>
              {result.data.length > 0 ? (
                <table style={{ 
                  width: '100%', 
                  borderCollapse: 'collapse',
                  backgroundColor: theme.colors.surface,
                  fontSize: 'clamp(12px, 1.5vw, 14px)'
                }}>
                  <thead>
                    <tr style={{ backgroundColor: theme.colors.primary }}>
                      {result.columns.map((column, index) => (
                        <th key={index} style={{
                          padding: '12px 15px',
                          textAlign: 'left',
                          color: 'white',
                          fontWeight: 'bold',
                          whiteSpace: 'nowrap'
                        }}>
                          {column}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {result.data.map((row, rowIndex) => (
                      <tr key={rowIndex} style={{
                        backgroundColor: rowIndex % 2 === 0 
                          ? theme.colors.background 
                          : theme.colors.surface,
                        borderBottom: `1px solid ${theme.colors.border}`,
                      }}>
                        {result.columns.map((column, colIndex) => (
                          <td key={colIndex} style={{
                            padding: '10px 15px',
                            color: theme.colors.text,
                            whiteSpace: 'nowrap',
                            maxWidth: '200px',
                            overflow: 'hidden',
                            textOverflow: 'ellipsis',
                          }}>
                            {row[column] !== null ? String(row[column]) : '(null)'}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              ) : (
                <div style={{
                  padding: '40px',
                  textAlign: 'center',
                  color: theme.colors.textSecondary,
                  fontSize: '16px'
                }}>
                  Sonuç bulunamadı
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Responsive Styles */}
      <style>{`
        @media (max-width: 768px) {
          .sql-editor-grid {
            grid-template-columns: 1fr !important;
          }
          
          table {
            font-size: 12px !important;
          }
          
          th, td {
            padding: 8px 10px !important;
            max-width: 150px !important;
          }
        }
        
        @media (max-width: 480px) {
          th, td {
            padding: 6px 8px !important;
            max-width: 120px !important;
          }
        }
      `}</style>
    </div>
  );
};

export default SQLQueryEditor;
