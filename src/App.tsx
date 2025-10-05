import { useState } from 'react'
import './App.css'
import { ThemeProvider, useTheme } from './contexts/ThemeContext'
import Navigation from './components/Navigation'
import UserManagement from './components/UserManagement'
import SimpleAnalytics from './components/SimpleAnalytics'
import SQLQueryEditor from './components/SQLQueryEditor'
import Welcome from './components/Welcome'
import Counter from './components/Counter'
import TodoList from './components/TodoList'

function App() {
  const [currentView, setCurrentView] = useState('dashboard')

  const renderContent = () => {
    switch (currentView) {
      case 'users':
        return <UserManagement />
      case 'analytics':
        return <SimpleAnalytics />
      case 'sales':
        return (
          <div style={{ padding: '20px' }}>
            <h1 style={{ color: '#2c3e50' }}>💰 Satış Yönetimi</h1>
            <div style={{ 
              backgroundColor: '#e8f5e8', 
              padding: '20px', 
              borderRadius: '10px',
              border: '2px solid #27ae60'
            }}>
              <h3>🚧 Geliştirme Aşamasında</h3>
              <p>Satış yönetimi modülü yakında eklenecek!</p>
              <p><strong>Planlanan Özellikler:</strong></p>
              <ul>
                <li>✅ Satış kayıt formu</li>
                <li>✅ Ürün kategorisi yönetimi</li>
                <li>✅ Müşteri bilgileri</li>
                <li>✅ Stok takibi</li>
              </ul>
            </div>
          </div>
        )
      case 'dashboard':
      default:
        return (
          <div style={{ padding: '20px', fontFamily: 'Arial, sans-serif' }}>
            <div style={{ textAlign: 'center', marginBottom: '40px' }}>
              <h1 style={{ 
                color: '#2c3e50', 
                fontSize: '36px',
                marginBottom: '10px' 
              }}>
                🚀 React SQL Analytics Platform
              </h1>
              <p style={{ 
                color: '#666', 
                fontSize: '18px',
                maxWidth: '600px',
                margin: '0 auto'
              }}>
                Modern React frontend ile SQL backend entegrasyonu
              </p>
            </div>

            <div style={{ 
              display: 'grid', 
              gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', 
              gap: '30px',
              marginBottom: '40px'
            }}>
              
              {/* Feature Cards */}
              <div style={{
                backgroundColor: 'white',
                padding: '30px',
                borderRadius: '15px',
                boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
                textAlign: 'center',
                border: '2px solid #3498db',
              }}>
                <div style={{ fontSize: '48px', marginBottom: '15px' }}>👥</div>
                <h3 style={{ color: '#2c3e50', marginBottom: '10px' }}>Kullanıcı Yönetimi</h3>
                <p style={{ color: '#666', marginBottom: '20px' }}>
                  CRUD işlemleri ile kullanıcı ekleme, düzenleme ve silme
                </p>
                <button 
                  onClick={() => setCurrentView('users')}
                  style={{
                    backgroundColor: '#3498db',
                    color: 'white',
                    padding: '10px 20px',
                    border: 'none',
                    borderRadius: '5px',
                    cursor: 'pointer',
                    fontSize: '14px',
                  }}
                >
                  Kullanıcıları Görüntüle
                </button>
              </div>

              <div style={{
                backgroundColor: 'white',
                padding: '30px',
                borderRadius: '15px',
                boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
                textAlign: 'center',
                border: '2px solid #2ecc71',
              }}>
                <div style={{ fontSize: '48px', marginBottom: '15px' }}>📈</div>
                <h3 style={{ color: '#2c3e50', marginBottom: '10px' }}>Analiz Dashboard</h3>
                <p style={{ color: '#666', marginBottom: '20px' }}>
                  SQL sorguları ile detaylı satış ve performans analizleri
                </p>
                <button 
                  onClick={() => setCurrentView('analytics')}
                  style={{
                    backgroundColor: '#2ecc71',
                    color: 'white',
                    padding: '10px 20px',
                    border: 'none',
                    borderRadius: '5px',
                    cursor: 'pointer',
                    fontSize: '14px',
                  }}
                >
                  Analizleri Görüntüle
                </button>
              </div>

              <div style={{
                backgroundColor: 'white',
                padding: '30px',
                borderRadius: '15px',
                boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
                textAlign: 'center',
                border: '2px solid #f39c12',
              }}>
                <div style={{ fontSize: '48px', marginBottom: '15px' }}>🗄️</div>
                <h3 style={{ color: '#2c3e50', marginBottom: '10px' }}>SQL Database</h3>
                <p style={{ color: '#666', marginBottom: '20px' }}>
                  SQLite veritabanı ile güvenli veri saklama
                </p>
                <button 
                  style={{
                    backgroundColor: '#f39c12',
                    color: 'white',
                    padding: '10px 20px',
                    border: 'none',
                    borderRadius: '5px',
                    cursor: 'pointer',
                    fontSize: '14px',
                  }}
                >
                  Backend API
                </button>
              </div>
            </div>

            {/* Önceki component'ler - Öğrenme amaçlı */}
            <div style={{
              backgroundColor: '#f8f9fa',
              padding: '30px',
              borderRadius: '15px',
              marginBottom: '20px',
            }}>
              <h2 style={{ color: '#2c3e50', marginBottom: '20px' }}>
                📚 Öğrenme Component'leri (İlk Projeden)
              </h2>
              
              <div style={{ 
                display: 'grid', 
                gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', 
                gap: '20px' 
              }}>
                <Welcome name="Ahmet" age={25} />
                <Counter />
                <TodoList />
              </div>
            </div>
          </div>
        )
    }
  }

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#f5f6fa' }}>
      <Navigation currentView={currentView} onViewChange={setCurrentView} />
      <main>
        {renderContent()}
      </main>
    </div>
  )
}

export default App
