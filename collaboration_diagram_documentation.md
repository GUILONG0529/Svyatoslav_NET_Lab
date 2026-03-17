# AI旅行网站协作图说明文档

## 1. 概述

本文档详细说明AI旅行网站项目的系统架构、组件交互关系及设计考量。协作图采用PlantUML格式绘制，展示了项目中各个实体之间的完整交互流程。

## 2. 系统架构总览

### 2.1 分层架构设计

系统采用经典的三层架构设计：

```
┌─────────────────────────────────────────┐
│         用户界面层 (Presentation Layer)   │
│  - React 前端应用                         │
│  - Ant Design 组件库                      │
└─────────────────────────────────────────┘
                    ↕ HTTP/RESTful API
┌─────────────────────────────────────────┐
│         应用服务层 (Application Layer)    │
│  - Flask Web 应用                        │
│  - 业务服务层                              │
│    - UserService                         │
│    - TripService                         │
│    - AIService                           │
│    - ChatHistoryService                  │
│    - AttractionService                   │
│    - WeatherService                      │
│    - NLPService                          │
└─────────────────────────────────────────┘
                    ↕
┌─────────────────────────────────────────┐
│         数据层 (Data Layer)              │
│  - MySQL 数据库 (ai_trip)                │
│  - JSON 文件 (attractions.json)          │
└─────────────────────────────────────────┘
```

### 2.2 主要实体分类

| 实体类型 | 代表实体 | 功能描述 |
|---------|---------|---------|
| 用户角色 | 最终用户 | 系统的直接使用者 |
| 前端组件 | React组件、AuthContext、API客户端 | 用户交互界面 |
| 后端服务 | Flask应用、路由层、业务服务 | 核心业务逻辑 |
| 数据存储 | MySQL数据库、JSON文件 | 持久化数据存储 |
| 外部服务 | DeepSeek API | 第三方AI服务 |

## 3. 核心业务流程详解

### 3.1 流程1: 用户认证流程

#### 交互路径
1. 用户访问登录页面
2. 前端初始化认证状态
3. 用户输入用户名和密码
4. API客户端发送POST请求到后端
5. 路由层转发到UserService
6. UserService查询MySQL验证用户凭证
7. 更新AuthContext状态
8. 返回登录结果给用户

#### 关键设计考量
- **安全机制**: 密码使用SHA256哈希存储
- **状态管理**: 使用React Context管理认证状态
- **错误处理**: 验证失败返回401状态码

#### 数据流向
```
User → Frontend → AuthContext → APIClient → FlaskApp 
→ Routes → UserService → MySQLDB → (反向返回)
```

### 3.2 流程2: AI聊天助手流程

#### 交互路径
1. 用户发送消息
2. 前端显示用户输入
3. 保存用户消息到数据库
4. 获取聊天历史记录
5. AIService调用DeepSeek API
6. 保存AI回复到数据库
7. 前端显示AI回复

#### 关键设计考量
- **消息持久化**: 所有对话历史存储在chat_history表
- **会话管理**: 使用UUID生成会话ID
- **容错机制**: AIService包含fallback响应，当API失败时使用本地规则
- **重试策略**: API调用采用指数退避重试策略
- **历史记录限制**: 配置最大历史长度(MAX_HISTORY_LENGTH=10)

#### 数据流向
```
User → Frontend → ChatComponent → APIClient → FlaskApp
→ Routes → ChatHistoryService (保存) → MySQLDB
→ ChatHistoryService (获取历史) → MySQLDB
→ AIService → Config → DeepSeekAPI
→ ChatHistoryService (保存AI回复) → MySQLDB
→ (反向返回)
```

### 3.3 流程3: 行程规划流程

#### 交互路径
1. 用户打开行程规划页面
2. 输入行程信息(目的地、天数等)
3. 发送POST请求创建行程
4. TripService保存到trips表
5. 返回行程信息给用户

#### 关键设计考量
- **数据完整性**: 使用外键约束关联用户和行程
- **顺序索引**: trip_attractions表使用order_index排序景点
- **级联删除**: 用户删除时级联删除关联行程

#### 数据库表结构
```sql
-- trips表: 存储行程基本信息
CREATE TABLE trips (
    id INT PRIMARY KEY AUTO_INCREMENT,
    user_id INT NOT NULL,
    name VARCHAR(100) NOT NULL,
    destination VARCHAR(50),
    days INT,
    notes TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- trip_attractions表: 存储行程景点关联
CREATE TABLE trip_attractions (
    id INT PRIMARY KEY AUTO_INCREMENT,
    trip_id INT NOT NULL,
    attraction_id INT NOT NULL,
    order_index INT,
    FOREIGN KEY (trip_id) REFERENCES trips(id) ON DELETE CASCADE
);
```

### 3.4 流程4: 景点查询流程

#### 交互路径
1. 用户浏览景点页面
2. 发送GET请求获取景点列表
3. AttractionService读取attractions.json文件
4. 返回景点数据供前端渲染

#### 关键设计考量
- **数据来源**: 景点数据存储在JSON文件，便于维护和更新
- **静态内容**: 景点信息相对稳定，适合文件存储
- **可扩展性**: 未来可迁移到数据库

#### 数据结构
景点JSON文件包含字段：
- name: 景点名称
- category: 类别
- rating: 评分
- address: 地址
- opening_time: 开放时间
- description: 简介

### 3.5 流程5: 天气查询流程

#### 交互路径
1. 用户查询天气
2. 发送GET请求到/weather端点
3. WeatherService返回天气数据

#### 关键设计考量
- **模拟数据**: 当前使用模拟数据
- **可替换设计**: 接口设计便于未来接入真实天气API(如和风天气)
- **参数化查询**: 支持城市参数

### 3.6 流程6: 用户资料管理流程

#### 交互路径
1. 用户访问个人中心
2. 更新个人资料
3. UserService更新users表
4. 记录操作日志到user_operation_logs表
5. 返回更新后的用户信息

#### 关键设计考量
- **字段验证**: 邮箱和手机号格式验证
- **头像上传**: 支持图片上传，限制格式和大小
- **隐私设置**: 支持通知和数据共享偏好
- **操作审计**: 记录所有用户操作日志

#### 文件上传机制
- 允许格式: JPG, JPEG, PNG, WEBP
- 最大大小: 5MB
- 存储位置: uploads/avatars/
- 文件名: user_{userId}_{timestamp}_{uuid}.{ext}

## 4. 交互接口定义

### 4.1 RESTful API接口

| 方法 | 路径 | 功能 | 请求参数 | 响应 |
|-----|------|-----|---------|------|
| POST | /api/login | 用户登录 | {username, password} | {id, username, ...} |
| POST | /api/register | 用户注册 | {username, password} | {id, username} |
| POST | /api/chat | AI聊天 | {message, session_id, user_id} | {response, session_id, success} |
| GET | /api/chat/history | 获取历史 | ?session_id | {history: [...]} |
| POST | /api/chat/clear | 清除历史 | {session_id} | {success} |
| GET | /api/attractions | 获取景点 | - | [attraction, ...] |
| GET | /api/weather | 获取天气 | ?city | {weather, ...} |
| GET | /api/trips | 获取行程 | ?user_id | [trip, ...] |
| POST | /api/trips | 创建行程 | {user_id, name, destination, days, notes} | {id, name, ...} |
| GET | /api/users/:id | 获取用户 | - | {user, ...} |
| PUT | /api/users/:id/profile | 更新资料 | {email, phone, real_name, bio, avatar} | {user, ...} |
| PUT | /api/users/:id/password | 修改密码 | {current_password, new_password} | {success, message} |
| GET/PUT | /api/users/:id/privacy | 隐私设置 | - | {notify_email, notify_push, data_sharing} |
| POST | /api/users/:id/avatar | 上传头像 | multipart/form-data | {success, avatar_url, user} |
| GET | /api/uploads/avatars/:filename | 访问头像 | - | file |

### 4.2 服务层接口

#### UserService
```python
class UserService:
    @staticmethod
    def hash_password(password)
    @staticmethod
    def register(username, password)
    @staticmethod
    def login(username, password)
    @staticmethod
    def get_user(user_id)
    @staticmethod
    def update_user_info(user_id, data)
    @staticmethod
    def change_password(user_id, current_password, new_password)
    @staticmethod
    def update_privacy_settings(user_id, settings)
    @staticmethod
    def log_operation(user_id, operation_type, details)
```

#### AIService
```python
class AIService:
    def chat(self, messages)
    def _fallback_response(self, messages)
```

#### ChatHistoryService
```python
class ChatHistoryService:
    @staticmethod
    def save_message(session_id, role, content, user_id)
    @staticmethod
    def get_history(session_id, limit)
    @staticmethod
    def clear_history(session_id)
```

## 5. 数据流与通信机制

### 5.1 同步通信
- **前端↔后端**: HTTP/HTTPS RESTful API
- **后端服务↔数据库**: MySQL同步查询
- **后端服务↔外部API**: HTTP同步请求

### 5.2 数据格式
- **请求/响应**: JSON格式
- **数据库**: 关系型MySQL
- **文件存储**: JSON, 图片文件

### 5.3 数据安全
- **密码存储**: SHA256哈希
- **文件上传**: 格式验证、大小限制、随机文件名
- **SQL注入防护**: 使用参数化查询

## 6. 设计考量与架构决策

### 6.1 分层架构的优势
1. **关注点分离**: 每层负责特定功能
2. **可维护性**: 修改一层不影响其他层
3. **可测试性**: 各层可独立测试
4. **可扩展性**: 易于添加新功能

### 6.2 服务层设计模式
- **单一职责原则**: 每个服务只负责一个业务领域
- **静态方法**: 无状态服务，便于调用
- **数据库连接管理**: 每次操作获取连接，操作后关闭

### 6.3 数据库设计
- **外键约束**: 保证数据完整性
- **级联删除**: 简化数据清理
- **索引优化**: username、user_id、session_id等字段加索引
- **字符集**: utf8mb4支持完整Unicode

### 6.4 外部API集成
- **配置管理**: API Key和URL通过环境变量配置
- **容错机制**: 包含fallback响应
- **重试策略**: 指数退避重试
- **超时控制**: 连接超时10秒，读取超时45秒

### 6.5 前端状态管理
- **React Context**: 管理全局认证状态
- **组件化**: 每个页面独立组件
- **API封装**: api.js统一管理API调用

## 7. 关键技术栈

### 前端
- React 18+
- Ant Design 5.x
- React Router 6.x
- Vite (构建工具)

### 后端
- Flask 2.3.3
- Python 3.10+
- MySQL 8.0+
- jieba (NLP分词)
- mysql-connector-python
- Flask-CORS

### 外部服务
- DeepSeek API (LLM服务)

## 8. 使用PlantUML渲染协作图

### 8.1 在线渲染
访问 https://www.plantuml.com/plantuml/ ，粘贴collaboration_diagram.puml内容即可渲染。

### 8.2 本地渲染
使用PlantUML命令行工具:
```bash
plantuml collaboration_diagram.puml
```

支持输出格式: PNG, SVG, PDF等矢量格式。

## 9. 总结

本协作图文档详细展示了AI旅行网站的完整系统架构和交互流程，涵盖了从用户界面到数据存储的所有层次。通过清晰的流程图和详细的说明，可以帮助开发者理解系统的设计思路，便于后续的维护、扩展和优化。

系统设计遵循了软件工程最佳实践，包括分层架构、模块化设计、容错机制和安全考虑，为项目的持续发展奠定了良好基础。
