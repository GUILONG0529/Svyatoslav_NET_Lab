# AI对话API配置指南

## 一、API服务提供商选择

本项目使用**智谱AI（Zhipu AI）GLM API**，原因：
- ✅ 新用户赠送大量免费token
- ✅ 中文理解能力强
- ✅ 响应速度快
- ✅ 文档完善，易于集成
- ✅ 支持多轮对话

## 二、获取API密钥的详细步骤

### 步骤1：注册智谱AI账号
1. 访问智谱AI开放平台：https://open.bigmodel.cn/
2. 点击右上角"注册"按钮
3. 使用手机号或邮箱注册账号
4. 完成实名认证（必要步骤）

### 步骤2：获取API密钥
1. 登录后进入控制台：https://open.bigmodel.cn/usercenter/apikeys
2. 点击"新增API Key"按钮
3. 填写API Key名称（例如：AI旅行助手）
4. 点击"确定"生成API Key
5. **重要**：复制并保存您的API Key（只显示一次！）

### 步骤3：查看API文档
1. 访问API文档：https://open.bigmodel.cn/dev/api
2. 查看"对话补全"（Chat Completions）接口文档
3. 了解请求参数和响应格式

## 三、项目配置步骤

### 1. 安装依赖
```bash
cd backend
pip install -r requirements.txt
```

### 2. 配置环境变量
在 `backend` 目录下创建 `.env` 文件：

```bash
cd backend
copy .env.example .env
```

然后编辑 `.env` 文件，将 `your_api_key_here` 替换为您的真实API Key：

```
ZHIPU_API_KEY=your_actual_api_key_here
```

### 3. 重启后端服务
```bash
# 如果后端正在运行，先停止（Ctrl+C）
# 然后重新启动
python app.py
```

## 四、修改的文件清单

### 后端文件

| 文件路径 | 说明 |
|---------|------|
| `backend/app/config/config.py` | 新增配置文件，包含API和数据库配置 |
| `backend/app/services/ai_service.py` | 新增AI服务，封装GLM API调用 |
| `backend/app/services/chat_history_service.py` | 新增聊天历史服务 |
| `backend/app/models/database.py` | 添加chat_history表 |
| `backend/app/routes/__init__.py` | 更新路由，支持多轮对话 |
| `backend/app.py` | 加载环境变量 |
| `backend/requirements.txt` | 添加requests依赖 |
| `backend/.env.example` | 环境变量模板 |

### 前端文件

| 文件路径 | 说明 |
|---------|------|
| `frontend/src/services/api.js` | 更新sendChatMessage，支持session和user_id |
| `frontend/src/components/ChatAssistant.jsx` | 支持多轮对话、清空历史 |

## 五、核心代码片段

### 1. AI服务调用 (`ai_service.py`)
```python
def chat(self, messages):
    headers = {
        'Content-Type': 'application/json',
        'Authorization': f'Bearer {self.api_key}'
    }
    
    payload = {
        'model': self.model,
        'messages': messages,
        'temperature': 0.7,
        'max_tokens': 2000
    }
    
    response = requests.post(self.api_url, headers=headers, json=payload)
    return response.json()['choices'][0]['message']['content']
```

### 2. 多轮对话管理 (`routes/__init__.py`)
```python
@api_bp.route('/chat', methods=['POST'])
def chat():
    session_id = data.get('session_id', str(uuid.uuid4()))
    
    # 保存用户消息
    chat_history_service.save_message(session_id, 'user', message)
    
    # 获取历史记录
    history = chat_history_service.get_history(session_id)
    
    # 调用AI
    result = ai_service.chat(history)
    
    # 保存AI回复
    chat_history_service.save_message(session_id, 'assistant', result['response'])
    
    return jsonify({'response': result['response'], 'session_id': session_id})
```

### 3. 前端多轮对话 (`ChatAssistant.jsx`)
```javascript
const [sessionId, setSessionId] = useState(null)

const handleSend = async () => {
    const result = await sendChatMessage(inputText, sessionId, user?.id)
    if (!sessionId && result.session_id) {
        setSessionId(result.session_id)
    }
}
```

## 六、功能特性

✅ **多轮对话上下文管理** - AI能记住之前的对话内容
✅ **对话历史记录** - 所有对话保存到数据库
✅ **会话隔离** - 每个用户有独立的session
✅ **降级方案** - 无API Key时使用内置规则回复
✅ **清空历史** - 支持一键清空对话历史
✅ **用户关联** - 登录用户的对话会关联用户ID

## 七、测试验证

### 测试1：基础对话
1. 打开网站，点击右下角聊天图标
2. 发送："你好"
3. 应该收到友好的AI回复

### 测试2：多轮对话
1. 发送："推荐北京的景点"
2. 然后发送："那故宫门票多少钱？"
3. AI应该记得之前在聊北京的话题

### 测试3：行程规划集成
1. 前往"行程规划"页面
2. 点击"生成推荐路线"
3. 应该使用AI生成详细的行程

## 八、常见问题

### Q: API Key忘记保存怎么办？
A: 在控制台删除旧的API Key，重新生成一个新的

### Q: 提示"API调用失败"？
A: 检查：
1. .env文件是否正确配置
2. API Key是否有效
3. 网络连接是否正常

### Q: Token用完了怎么办？
A: 可以在智谱AI控制台购买更多token，或者继续使用内置的降级方案

### Q: 如何切换模型？
A: 修改 `config.py` 中的 `ZHIPU_MODEL`，可选：
- `glm-4-flash`（免费，快速）
- `glm-4`（更强大）
- `glm-3-turbo`（性价比高）

## 九、不配置API Key也能用！

即使不配置API Key，系统也能正常工作：
- 使用内置的规则匹配和固定回复
- 支持景点推荐、行程规划、天气查询
- 聊天历史功能仍然可用

配置API Key后，就能体验真正的AI智能对话了！
