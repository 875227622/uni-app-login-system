# uni-app 登录注册项目

## 项目介绍

这是一个包含登录注册功能的uni-app项目，支持：
- 用户注册
- 用户登录
- 登录成功后跳转到欢迎页面
- 退出登录功能
- 后端API服务器
- 支持部署到Railway平台

## 项目结构

```
├── pages/                 # 页面目录
│   ├── index/            # 首页
│   ├── login/            # 登录页面
│   ├── register/         # 注册页面
│   └── welcome/          # 欢迎页面
├── static/               # 静态资源
├── server.js             # 后端服务器
├── package.json          # 项目依赖
├── Procfile              # Railway启动配置
├── pages.json            # 页面配置
└── README.md             # 项目说明
```

## 技术栈

### 前端
- uni-app
- Vue 2.x
- 原生uni-app API

### 后端
- Node.js
- Express
- PostgreSQL
- JWT认证
- Bcrypt密码加密

## 部署到Railway

### 步骤1：上传代码到GitHub
1. 初始化Git仓库：`git init`
2. 提交代码：`git add . && git commit -m "Initial commit"`
3. 创建GitHub仓库并推送代码

### 步骤2：配置Railway
1. 访问 [Railway.app](https://railway.app)
2. 创建新项目，选择GitHub仓库
3. 添加PostgreSQL数据库
4. 配置环境变量：
   - `JWT_SECRET`：随机生成的安全密钥
   - `NODE_ENV`：production

### 步骤3：构建前端
1. 在HBuilderX中构建H5版本
2. 将生成的`dist`目录上传到GitHub
3. Railway会自动部署应用

## API接口

### 注册接口
- **URL**: `/api/register`
- **Method**: POST
- **Request Body**:
  ```json
  {
    "username": "user@example.com",
    "password": "password123"
  }
  ```

### 登录接口
- **URL**: `/api/login`
- **Method**: POST
- **Request Body**:
  ```json
  {
    "username": "user@example.com",
    "password": "password123"
  }
  ```

### 获取用户信息接口
- **URL**: `/api/user`
- **Method**: GET
- **Headers**:
  ```
  Authorization: Bearer jwt-token
  ```

## 测试账号

- **用户名**: test@example.com
- **密码**: password123