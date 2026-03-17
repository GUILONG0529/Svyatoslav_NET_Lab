# AI 旅行助手网站

基于 React + Flask 的智能旅行规划与咨询平台

## 功能特性

### 前端功能
- ✅ **首页** - 展示热门景点和平台特色
- ✅ **景点列表** - 浏览、搜索和筛选景点
- ✅ **景点详情** - 查看景点详细信息
- ✅ **行程规划** - 制定和保存旅行计划
- ✅ **个人中心** - 管理个人信息和行程
- ✅ **用户系统** - 登录和注册
- ✅ **AI 聊天助手** - 自然语言交互

### 后端功能
- ✅ **NLP 意图识别** - 使用 jieba 分词和规则匹配理解用户意图
- ✅ **天气查询** - 模拟天气 API，支持城市天气和预报
- ✅ **用户系统** - 用户注册、登录和密码哈希存储
- ✅ **行程管理** - 创建和查询用户行程
- ✅ **景点数据** - 提供景点信息接口
- ✅ **SQLite 数据库** - 轻量级数据存储

## 技术栈

### 前端
- **框架**: React 18+ + Vite
- **UI库**: Ant Design 5.x
- **路由**: React Router 6.x
- **状态管理**: React Context

### 后端
- **框架**: Flask 2.3.3
- **NLP**: jieba 0.42.1
- **数据库**: MySQL 8.0+
- **跨域**: Flask-CORS
- **数据库驱动**: mysql-connector-python

## 项目结构

```
AI Trip Webisite/
├── frontend/                      # React 前端项目
│   ├── src/
│   │   ├── components/            # 通用组件
│   │   │   └── ChatAssistant.jsx # AI 聊天助手
│   │   ├── pages/                 # 页面组件
│   │   │   ├── Home.jsx           # 首页
│   │   │   ├── Attractions.jsx    # 景点列表
│   │   │   ├── AttractionDetail.jsx # 景点详情
│   │   │   ├── TripPlanner.jsx    # 行程规划
│   │   │   ├── Profile.jsx        # 个人中心
│   │   │   ├── Login.jsx          # 登录
│   │   │   └── Register.jsx       # 注册
│   │   ├── services/              # API 调用
│   │   │   └── api.js
│   │   ├── context/               # 全局状态
│   │   │   └── AuthContext.jsx    # 用户认证
│   │   ├── utils/                 # 工具函数
│   │   ├── assets/                # 静态资源
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── main.jsx
│   │   └── index.css
│   ├── public/                    # 公共静态资源
│   ├── index.html
│   ├── package.json
│   ├── vite.config.js
│   └── .gitignore
├── backend/                       # Flask 后端项目
│   ├── app/
│   │   ├── __init__.py
│   │   ├── models/                # 数据模型
│   │   │   └── database.py        # SQLite 数据库
│   │   ├── services/              # 业务逻辑
│   │   │   ├── attraction_service.py
│   │   │   ├── nlp_service.py     # NLP 意图识别
│   │   │   ├── weather_service.py # 天气服务
│   │   │   ├── user_service.py    # 用户服务
│   │   │   └── trip_service.py    # 行程服务
│   │   ├── routes/                # 路由配置
│   │   │   └── __init__.py
│   │   ├── utils/
│   │   └── config/
│   ├── data/                      # 模拟数据
│   │   └── attractions.json
│   ├── requirements.txt
│   ├── app.py
│   └── .gitignore
├── .gitignore
└── README.md
```

## 快速开始

### 环境要求
- Node.js 18+
- Python 3.8+
- MySQL 8.0+

### MySQL 数据库配置

1. 确保 MySQL 服务已启动
2. 使用以下 SQL 脚本创建数据库和表（或让程序自动创建）：
   ```bash
   mysql -u root -p < backend/database_setup.sql
   ```
   （输入密码：20040411）

3. 数据库连接信息已配置在 `backend/app/models/database.py` 中：
   - Host: localhost
   - User: root
   - Password: 20040411
   - Database: ai_trip

### 前端启动

```bash
cd frontend
npm install
npm run dev
```

访问 http://localhost:3000

### 后端启动

```bash
cd backend
pip install -r requirements.txt
python app.py
```

程序会自动初始化数据库和表结构。
访问 http://localhost:5000

## API 接口

### 通用接口
- `GET /` - 后端健康检查
- `GET /api/health` - API 健康检查

### 景点接口
- `GET /api/attractions` - 获取景点列表

### 聊天接口
- `POST /api/chat` - 与 AI 助手对话
  ```json
  { "message": "北京天气怎么样？" }
  ```

### 天气接口
- `GET /api/weather?city=北京` - 获取天气信息

### 用户接口
- `POST /api/register` - 用户注册
  ```json
  { "username": "test", "password": "123456" }
  ```
- `POST /api/login` - 用户登录
  ```json
  { "username": "test", "password": "123456" }
  ```

### 行程接口
- `GET /api/trips?user_id=1` - 获取用户行程列表
- `POST /api/trips` - 创建行程
  ```json
  {
    "user_id": 1,
    "name": "北京三日游",
    "destination": "北京",
    "days": 3,
    "notes": "备注信息"
  }
  ```

## NLP 支持的意图

| 意图 | 关键词示例 |
|------|-----------|
| greeting | 你好、hello |
| thanks | 谢谢、感谢 |
| bye | 再见、拜拜 |
| weather | 天气、气温、下雨 |
| attraction_search | 景点、推荐、哪里好玩 |
| route_plan | 路线、怎么走、规划 |

## 注意事项

1. 地图集成需要申请高德/百度地图 API Key
2. 天气 API 目前使用模拟数据，生产环境可接入和风天气
3. 用户密码使用 SHA256 哈希存储，生产环境建议使用 bcrypt
4. MySQL 数据库连接信息在 `backend/app/models/database.py` 中可修改
5. 确保 MySQL 服务已启动且用户名密码正确
