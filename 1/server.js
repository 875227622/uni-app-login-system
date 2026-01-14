// 后端服务器
const express = require('express');
const cors = require('cors');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const { Pool } = require('pg');

const app = express();
const port = process.env.PORT || 3000;

// 数据库连接 - 适配Railway
const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: {
    rejectUnauthorized: false
  }
});

// 中间件
app.use(cors());
app.use(express.json());

// 密钥
const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key';

// 注册接口
app.post('/api/register', async (req, res) => {
  const { username, password } = req.body;
  
  try {
    // 检查用户是否存在
    const existingUser = await pool.query(
      'SELECT * FROM users WHERE username = $1',
      [username]
    );
    
    if (existingUser.rows.length > 0) {
      return res.status(400).json({
        code: 400,
        message: '账号已存在'
      });
    }
    
    // 加密密码
    const hashedPassword = await bcrypt.hash(password, 10);
    
    // 创建用户
    const newUser = await pool.query(
      'INSERT INTO users (username, password) VALUES ($1, $2) RETURNING *',
      [username, hashedPassword]
    );
    
    res.status(200).json({
      code: 200,
      message: '注册成功',
      data: {
        userId: newUser.rows[0].id
      }
    });
  } catch (error) {
    console.error('注册失败:', error);
    res.status(500).json({
      code: 500,
      message: '注册失败，请稍后重试'
    });
  }
});

// 登录接口
app.post('/api/login', async (req, res) => {
  const { username, password } = req.body;
  
  try {
    // 查找用户
    const user = await pool.query(
      'SELECT * FROM users WHERE username = $1',
      [username]
    );
    
    if (user.rows.length === 0) {
      return res.status(401).json({
        code: 401,
        message: '账号或密码错误'
      });
    }
    
    // 验证密码
    const validPassword = await bcrypt.compare(password, user.rows[0].password);
    
    if (!validPassword) {
      return res.status(401).json({
        code: 401,
        message: '账号或密码错误'
      });
    }
    
    // 生成token
    const token = jwt.sign(
      { id: user.rows[0].id, username: user.rows[0].username },
      JWT_SECRET,
      { expiresIn: '1h' }
    );
    
    // 更新登录时间
    await pool.query(
      'UPDATE users SET last_login_time = NOW() WHERE id = $1',
      [user.rows[0].id]
    );
    
    res.status(200).json({
      code: 200,
      message: '登录成功',
      data: {
        username: user.rows[0].username,
        token
      }
    });
  } catch (error) {
    console.error('登录失败:', error);
    res.status(500).json({
      code: 500,
      message: '登录失败，请稍后重试'
    });
  }
});

// 获取用户信息接口
app.get('/api/user', async (req, res) => {
  const token = req.headers.authorization?.split(' ')[1];
  
  if (!token) {
    return res.status(401).json({
      code: 401,
      message: '未授权'
    });
  }
  
  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    
    const user = await pool.query(
      'SELECT id, username, created_at, last_login_time FROM users WHERE id = $1',
      [decoded.id]
    );
    
    res.status(200).json({
      code: 200,
      data: user.rows[0]
    });
  } catch (error) {
    res.status(401).json({
      code: 401,
      message: '无效的token'
    });
  }
});

// 静态文件服务 - 托管前端构建产物
app.use(express.static('web'));

// 前端路由重定向
app.get('*', (req, res) => {
  if (!req.path.startsWith('/api')) {
    res.sendFile(__dirname + '/web/index.html');
  }
});

// 启动服务器
app.listen(port, () => {
  console.log(`服务器运行在 http://localhost:${port}`);
});
// 初始化数据库表
async function initDatabase() {
  try {
    await pool.query(`
      CREATE TABLE IF NOT EXISTS users (
        id SERIAL PRIMARY KEY,
        username VARCHAR(255) UNIQUE NOT NULL,
        password VARCHAR(255) NOT NULL,
        created_at TIMESTAMP DEFAULT NOW(),
        last_login_time TIMESTAMP
      )
    `);
    console.log('数据库表初始化成功');
  } catch (error) {
    console.error('数据库表初始化失败:', error);
  }
}
initDatabase();