const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const sqlite3 = require('sqlite3').verbose();
const path = require('path');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(helmet());
app.use(cors({
  origin: ['http://localhost:3000', 'http://localhost:5173'],
  credentials: true
}));
app.use(express.json());

// Rate limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100 // limit each IP to 100 requests per windowMs
});
app.use(limiter);

// Database connection
const dbPath = path.join(__dirname, 'database.sqlite');
const db = new sqlite3.Database(dbPath, (err) => {
  if (err) {
    console.error('Veritabanı bağlantı hatası:', err.message);
  } else {
    console.log('SQLite veritabanına bağlandı.');
    initializeDatabase();
  }
});

// Initialize database tables
function initializeDatabase() {
  const tables = [
    // Kullanıcılar tablosu
    `CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      email TEXT UNIQUE NOT NULL,
      department TEXT,
      salary DECIMAL(10,2),
      hire_date DATE,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )`,
    
    // Satışlar tablosu
    `CREATE TABLE IF NOT EXISTS sales (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      product_name TEXT NOT NULL,
      category TEXT,
      price DECIMAL(10,2) NOT NULL,
      quantity INTEGER NOT NULL,
      sale_date DATE NOT NULL,
      customer_name TEXT,
      region TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )`,
    
    // Projeler tablosu
    `CREATE TABLE IF NOT EXISTS projects (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      description TEXT,
      status TEXT CHECK(status IN ('Başlamadı', 'Devam Ediyor', 'Tamamlandı', 'İptal')) DEFAULT 'Başlamadı',
      start_date DATE,
      end_date DATE,
      budget DECIMAL(12,2),
      assigned_user_id INTEGER,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (assigned_user_id) REFERENCES users (id)
    )`
  ];

  tables.forEach((table, index) => {
    db.run(table, (err) => {
      if (err) {
        console.error(`Tablo ${index + 1} oluşturma hatası:`, err.message);
      } else {
        console.log(`Tablo ${index + 1} başarıyla oluşturuldu veya zaten mevcut.`);
      }
    });
  });

  // Sample data insertion
  insertSampleData();
}

// Insert sample data
function insertSampleData() {
  // Sample users
  const users = [
    ['Ahmet Yılmaz', 'ahmet@example.com', 'IT', 8500.00, '2023-01-15'],
    ['Ayşe Demir', 'ayse@example.com', 'Pazarlama', 7200.00, '2023-03-20'],
    ['Mehmet Kaya', 'mehmet@example.com', 'Satış', 6800.00, '2023-02-10'],
    ['Fatma Öztürk', 'fatma@example.com', 'İnsan Kaynakları', 7800.00, '2023-01-05'],
    ['Can Şen', 'can@example.com', 'IT', 9200.00, '2022-11-12']
  ];

  const insertUser = db.prepare('INSERT OR IGNORE INTO users (name, email, department, salary, hire_date) VALUES (?, ?, ?, ?, ?)');
  users.forEach(user => insertUser.run(user));
  insertUser.finalize();

  // Sample sales data
  const sales = [
    ['Laptop Pro', 'Elektronik', 12500.00, 2, '2024-01-15', 'ABC Şirketi', 'İstanbul'],
    ['Wireless Mouse', 'Aksesuar', 250.00, 10, '2024-01-16', 'XYZ Ltd', 'Ankara'],
    ['Mechanical Keyboard', 'Aksesuar', 850.00, 5, '2024-01-17', 'Tech Corp', 'İzmir'],
    ['Monitor 27"', 'Elektronik', 3200.00, 3, '2024-01-18', 'ABC Şirketi', 'İstanbul'],
    ['USB Hub', 'Aksesuar', 180.00, 15, '2024-01-19', 'StartUp Inc', 'Bursa'],
    ['Tablet', 'Elektronik', 4500.00, 4, '2024-01-20', 'Mobile Tech', 'Antalya']
  ];

  const insertSale = db.prepare('INSERT OR IGNORE INTO sales (product_name, category, price, quantity, sale_date, customer_name, region) VALUES (?, ?, ?, ?, ?, ?, ?)');
  sales.forEach(sale => insertSale.run(sale));
  insertSale.finalize();

  // Sample projects
  const projects = [
    ['E-ticaret Platformu', 'Modern e-ticaret web sitesi geliştirme', 'Devam Ediyor', '2024-01-01', '2024-06-30', 150000.00, 1],
    ['Mobil Uygulama', 'iOS ve Android mobil uygulama', 'Başlamadı', '2024-03-01', '2024-08-31', 200000.00, 2],
    ['CRM Sistemi', 'Müşteri ilişkileri yönetim sistemi', 'Tamamlandı', '2023-09-01', '2023-12-31', 80000.00, 5]
  ];

  const insertProject = db.prepare('INSERT OR IGNORE INTO projects (title, description, status, start_date, end_date, budget, assigned_user_id) VALUES (?, ?, ?, ?, ?, ?, ?)');
  projects.forEach(project => insertProject.run(project));
  insertProject.finalize();
}

// API Routes

// Users CRUD
app.get('/api/users', (req, res) => {
  db.all('SELECT * FROM users ORDER BY created_at DESC', (err, rows) => {
    if (err) {
      res.status(500).json({ error: err.message });
    } else {
      res.json(rows);
    }
  });
});

app.get('/api/users/:id', (req, res) => {
  const { id } = req.params;
  db.get('SELECT * FROM users WHERE id = ?', [id], (err, row) => {
    if (err) {
      res.status(500).json({ error: err.message });
    } else if (!row) {
      res.status(404).json({ error: 'Kullanıcı bulunamadı' });
    } else {
      res.json(row);
    }
  });
});

app.post('/api/users', (req, res) => {
  const { name, email, department, salary, hire_date } = req.body;
  
  if (!name || !email) {
    return res.status(400).json({ error: 'İsim ve email gerekli' });
  }

  db.run(
    'INSERT INTO users (name, email, department, salary, hire_date) VALUES (?, ?, ?, ?, ?)',
    [name, email, department, salary, hire_date],
    function(err) {
      if (err) {
        res.status(500).json({ error: err.message });
      } else {
        res.json({ id: this.lastID, message: 'Kullanıcı oluşturuldu' });
      }
    }
  );
});

app.put('/api/users/:id', (req, res) => {
  const { id } = req.params;
  const { name, email, department, salary, hire_date } = req.body;

  db.run(
    'UPDATE users SET name = ?, email = ?, department = ?, salary = ?, hire_date = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?',
    [name, email, department, salary, hire_date, id],
    function(err) {
      if (err) {
        res.status(500).json({ error: err.message });
      } else if (this.changes === 0) {
        res.status(404).json({ error: 'Kullanıcı bulunamadı' });
      } else {
        res.json({ message: 'Kullanıcı güncellendi' });
      }
    }
  );
});

app.delete('/api/users/:id', (req, res) => {
  const { id } = req.params;
  
  db.run('DELETE FROM users WHERE id = ?', [id], function(err) {
    if (err) {
      res.status(500).json({ error: err.message });
    } else if (this.changes === 0) {
      res.status(404).json({ error: 'Kullanıcı bulunamadı' });
    } else {
      res.json({ message: 'Kullanıcı silindi' });
    }
  });
});

// Sales CRUD
app.get('/api/sales', (req, res) => {
  db.all('SELECT * FROM sales ORDER BY sale_date DESC', (err, rows) => {
    if (err) {
      res.status(500).json({ error: err.message });
    } else {
      res.json(rows);
    }
  });
});

app.post('/api/sales', (req, res) => {
  const { product_name, category, price, quantity, sale_date, customer_name, region } = req.body;
  
  if (!product_name || !price || !quantity || !sale_date) {
    return res.status(400).json({ error: 'Ürün adı, fiyat, miktar ve satış tarihi gerekli' });
  }

  db.run(
    'INSERT INTO sales (product_name, category, price, quantity, sale_date, customer_name, region) VALUES (?, ?, ?, ?, ?, ?, ?)',
    [product_name, category, price, quantity, sale_date, customer_name, region],
    function(err) {
      if (err) {
        res.status(500).json({ error: err.message });
      } else {
        res.json({ id: this.lastID, message: 'Satış kaydedildi' });
      }
    }
  );
});

// Analytics endpoints
app.get('/api/analytics/sales-summary', (req, res) => {
  const query = `
    SELECT 
      COUNT(*) as total_sales,
      SUM(price * quantity) as total_revenue,
      AVG(price * quantity) as avg_sale_value,
      SUM(quantity) as total_items_sold
    FROM sales
  `;
  
  db.get(query, (err, row) => {
    if (err) {
      res.status(500).json({ error: err.message });
    } else {
      res.json(row);
    }
  });
});

app.get('/api/analytics/sales-by-category', (req, res) => {
  const query = `
    SELECT 
      category,
      COUNT(*) as sale_count,
      SUM(price * quantity) as revenue,
      SUM(quantity) as items_sold
    FROM sales 
    GROUP BY category
    ORDER BY revenue DESC
  `;
  
  db.all(query, (err, rows) => {
    if (err) {
      res.status(500).json({ error: err.message });
    } else {
      res.json(rows);
    }
  });
});

app.get('/api/analytics/sales-by-region', (req, res) => {
  const query = `
    SELECT 
      region,
      COUNT(*) as sale_count,
      SUM(price * quantity) as revenue
    FROM sales 
    WHERE region IS NOT NULL
    GROUP BY region
    ORDER BY revenue DESC
  `;
  
  db.all(query, (err, rows) => {
    if (err) {
      res.status(500).json({ error: err.message });
    } else {
      res.json(rows);
    }
  });
});

app.get('/api/analytics/department-summary', (req, res) => {
  const query = `
    SELECT 
      department,
      COUNT(*) as employee_count,
      AVG(salary) as avg_salary,
      MAX(salary) as max_salary,
      MIN(salary) as min_salary
    FROM users 
    WHERE department IS NOT NULL
    GROUP BY department
    ORDER BY avg_salary DESC
  `;
  
  db.all(query, (err, rows) => {
    if (err) {
      res.status(500).json({ error: err.message });
    } else {
      res.json(rows);
    }
  });
});

// SQL Execute endpoint
app.post('/api/sql/execute', (req, res) => {
  const { query } = req.body;
  
  if (!query) {
    return res.status(400).json({ error: 'SQL sorgusu gerekli' });
  }

  // Güvenlik: Sadece SELECT sorgularına izin ver
  const trimmedQuery = query.trim().toLowerCase();
  if (!trimmedQuery.startsWith('select')) {
    return res.status(400).json({ 
      error: 'Güvenlik nedeniyle sadece SELECT sorguları çalıştırılabilir' 
    });
  }

  db.all(query, (err, rows) => {
    if (err) {
      console.error('SQL Query Error:', err);
      res.status(500).json({ error: err.message });
    } else {
      // Column names'leri al
      const columns = rows.length > 0 ? Object.keys(rows[0]) : [];
      
      res.json({
        columns,
        rows,
        rowCount: rows.length,
        query: query
      });
    }
  });
});

// Database schema info
app.get('/api/sql/schema', (req, res) => {
  const schemaQueries = [
    "SELECT name FROM sqlite_master WHERE type='table' ORDER BY name;",
    "SELECT sql FROM sqlite_master WHERE type='table' ORDER BY name;"
  ];
  
  Promise.all([
    new Promise((resolve, reject) => {
      db.all(schemaQueries[0], (err, tables) => {
        if (err) reject(err);
        else resolve(tables);
      });
    }),
    new Promise((resolve, reject) => {
      db.all(schemaQueries[1], (err, schemas) => {
        if (err) reject(err);
        else resolve(schemas);
      });
    })
  ])
  .then(([tables, schemas]) => {
    res.json({ tables, schemas });
  })
  .catch(err => {
    res.status(500).json({ error: err.message });
  });
});

// Health check
app.get('/api/health', (req, res) => {
  res.json({ 
    status: 'OK', 
    message: 'Backend API çalışıyor',
    timestamp: new Date().toISOString()
  });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Sunucu hatası' });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({ error: 'Endpoint bulunamadı' });
});

app.listen(PORT, () => {
  console.log(`🚀 Backend server http://localhost:${PORT} adresinde çalışıyor`);
});

// Graceful shutdown
process.on('SIGINT', () => {
  console.log('\n📝 Sunucu kapatılıyor...');
  db.close((err) => {
    if (err) {
      console.error(err.message);
    } else {
      console.log('✅ Veritabanı bağlantısı kapatıldı.');
    }
    process.exit(0);
  });
});
