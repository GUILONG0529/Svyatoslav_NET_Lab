# 6. Implementation (Client & Server-Side)

## 6.1 Frontend Implementation

### 6.1.1 Technology Stack
- **Framework**: React 18.3.1 with Vite 5.4.10
- **UI Library**: Ant Design 5.22.0
- **Routing**: React Router 6.22.0
- **Map Library**: Leaflet 1.9.4 + React-Leaflet 4.2.1
- **State Management**: React Context API + localStorage
- **Build Tool**: Vite

### 6.1.2 Project Structure
```
frontend/
├── src/
│   ├── components/          # Reusable UI components
│   │   ├── ChatAssistant.jsx
│   │   ├── WeatherCard.jsx
│   │   └── MapComponent.jsx
│   ├── context/            # React Context providers
│   │   └── AuthContext.jsx
│   ├── pages/              # Page components
│   │   ├── Home.jsx
│   │   ├── Login.jsx
│   │   ├── Register.jsx
│   │   ├── Attractions.jsx
│   │   ├── AttractionDetail.jsx
│   │   ├── TripPlanner.jsx
│   │   ├── Profile.jsx
│   │   └── AccountSettings.jsx
│   ├── services/           # API service layer
│   │   └── api.js
│   ├── App.jsx
│   ├── main.jsx
│   └── App.css
└── package.json
```

### 6.1.3 Key Architectural Decisions

#### 6.1.3.1 Component-Based Architecture
The application follows a modular component-based approach:

- **Pages**: Represent complete views/routes
- **Components**: Reusable UI elements used across multiple pages
- **Context Providers**: Manage global state (authentication, user data)

#### 6.1.3.2 Authentication Flow with Context API

**Code Snippet - AuthContext.jsx**:
```javascript
import { createContext, useContext, useState, useEffect } from 'react'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)

  useEffect(() => {
    const savedUser = localStorage.getItem('user')
    if (savedUser) {
      setUser(JSON.parse(savedUser))
    }
  }, [])

  const login = (userData) => {
    setUser(userData)
    localStorage.setItem('user', JSON.stringify(userData))
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem('user')
  }

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  return useContext(AuthContext)
}
```

**Key Decisions**:
- Uses React Context API instead of Redux for simpler state management
- Persists user data in localStorage for session persistence
- Provides custom hook `useAuth()` for easy access across components

#### 6.1.3.3 Routing Structure

**Code Snippet - App.jsx Routing**:
```javascript
<Routes>
  <Route path="/" element={<Home />} />
  <Route path="/attractions" element={<Attractions />} />
  <Route path="/attractions/:id" element={<AttractionDetail />} />
  <Route path="/planner" element={<TripPlanner />} />
  <Route path="/profile" element={<Profile />} />
  <Route path="/settings" element={<AccountSettings />} />
  <Route path="/login" element={<Login />} />
  <Route path="/register" element={<Register />} />
</Routes>
```

#### 6.1.3.4 API Integration Layer

**Code Snippet - api.js**:
```javascript
const API_BASE = '/api'

export async function fetchAttractions() {
  const response = await fetch(`${API_BASE}/attractions`)
  if (!response.ok) throw new Error('Failed to fetch attractions')
  return response.json()
}

export async function sendChatMessage(message, sessionId = null, userId = null) {
  const url = `${API_BASE}/chat`
  const payload = { message, session_id: sessionId, user_id: userId }
  
  const response = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  })
  
  if (!response.ok) throw new Error(`Failed to send message: ${response.status}`)
  return response.json()
}

export async function login(username, password) {
  const response = await fetch(`${API_BASE}/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ username, password })
  })
  if (!response.ok) throw new Error('Login failed')
  return response.json()
}
```

**Key Features**:
- Centralized API service layer
- Consistent error handling across all API calls
- Type-safe request/response patterns
- Session management for chat conversations

#### 6.1.3.5 Chat Assistant Component

**Code Snippet - ChatAssistant.jsx**:
```javascript
export default function ChatAssistant() {
  const { user } = useAuth()
  const [visible, setVisible] = useState(false)
  const [messages, setMessages] = useState([
    { id: 1, isUser: false, content: 'Hello! I am your AI Travel Assistant.' }
  ])
  const [inputText, setInputText] = useState('')
  const [loading, setLoading] = useState(false)
  const [sessionId, setSessionId] = useState(null)

  const handleSend = async () => {
    if (!inputText.trim()) return
    
    const userMessage = { id: Date.now(), isUser: true, content: inputText }
    setMessages(prev => [...prev, userMessage])
    setInputText('')
    setLoading(true)

    try {
      const result = await sendChatMessage(inputText, sessionId, user?.id)
      
      if (!sessionId && result.session_id) {
        setSessionId(result.session_id)
      }
      
      const aiMessage = { id: Date.now() + 1, isUser: false, content: result.response }
      setMessages(prev => [...prev, aiMessage])
    } catch (error) {
      console.error('Send failed:', error)
    } finally {
      setLoading(false)
    }
  }

  // ... render component
}
```

### 6.1.4 Challenges Faced & Solutions

#### Challenge 1: Authentication State Persistence
**Problem**: User login state was lost on page refresh.

**Solution**: Implemented localStorage persistence in AuthContext:
```javascript
useEffect(() => {
  const savedUser = localStorage.getItem('user')
  if (savedUser) {
    setUser(JSON.parse(savedUser))
  }
}, [])
```

#### Challenge 2: Avatar Display Issues
**Problem**: User avatars weren't displaying correctly after login.

**Root Cause**: Backend login endpoint only returned user id and username, not complete user data including avatar.

**Solution**: Modified `UserService.login()` to return complete user profile:
```python
@staticmethod
def login(username, password):
    # ... authentication logic ...
    if user:
        return UserService.get_user(user['id'])  # Return complete user data
    return None
```

#### Challenge 3: Responsive Design for Ticket Information Module
**Problem**: Ticket information needed to display properly across mobile, tablet, and desktop.

**Solution**: Implemented responsive grid layout with Ant Design and media queries:
```css
@media (max-width: 575px) {
  .ticket-info-module {
    padding: 12px;
  }
  .ticket-price-grid {
    grid-template-columns: 1fr;
  }
}

@media (min-width: 768px) {
  .ticket-price-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}
```

---

## 6.2 Backend Implementation

### 6.2.1 Technology Stack
- **Framework**: Flask 2.3.3
- **Database**: MySQL 8.0 with mysql-connector-python 8.2.0
- **CORS**: Flask-CORS 4.0.0
- **Environment**: python-dotenv 1.0.0
- **NLP**: jieba 0.42.1 (Chinese text segmentation)
- **HTTP Client**: requests 2.31.0

### 6.2.2 Project Structure
```
backend/
├── app/
│   ├── __init__.py
│   ├── config/
│   │   └── config.py          # Configuration management
│   ├── models/
│   │   └── database.py        # Database connection & initialization
│   ├── routes/
│   │   └── __init__.py        # API routes & endpoints
│   └── services/
│       ├── user_service.py    # User authentication & profile
│       ├── trip_service.py    # Trip management
│       ├── ai_service.py      # DeepSeek AI integration
│       ├── chat_history_service.py  # Conversation persistence
│       ├── weather_service.py # Weather API integration
│       ├── attraction_service.py    # Attraction data service
│       └── nlp_service.py     # Natural language processing
├── data/
│   └── attractions.json       # Static attraction data
├── uploads/
│   └── avatars/               # User avatar storage
├── app.py                      # Flask application factory
├── requirements.txt
└── .env                        # Environment variables
```

### 6.2.3 Key Architectural Decisions

#### 6.2.3.1 Application Factory Pattern

**Code Snippet - app.py**:
```python
from flask import Flask, jsonify, request
from flask_cors import CORS
from dotenv import load_dotenv
import os
from app.routes import api_bp
from app.models.database import db

def create_app():
    env_path = os.path.join(os.path.dirname(os.path.abspath(__file__)), '.env')
    load_dotenv(env_path)
    
    app = Flask(__name__)
    CORS(app)
    
    # Request logging middleware
    @app.before_request
    def log_request():
        print(f"[REQUEST] {request.method} {request.path}")
        if request.method in ['POST', 'PUT', 'PATCH'] and request.is_json:
            print(f"[REQUEST BODY] {request.get_json()}")
    
    db.init_db()
    app.register_blueprint(api_bp, url_prefix='/api')
    
    @app.route('/')
    def index():
        return jsonify({
            'message': 'AI Trip Website API',
            'version': '2.1.0',
            'database': 'MySQL',
            'ai_service': 'DeepSeek'
        })
    
    return app

if __name__ == '__main__':
    app = create_app()
    app.run(debug=True, port=5000)
```

**Key Decisions**:
- Application factory pattern for flexible configuration
- Blueprint-based routing for modularity
- CORS enabled for frontend-backend communication
- Request logging middleware for debugging

#### 6.2.3.2 Database Layer

**Code Snippet - database.py**:
```python
import mysql.connector
from mysql.connector import Error

class Database:
    def __init__(self):
        self.host = 'localhost'
        self.user = 'root'
        self.password = '20040411'
        self.database = 'ai_trip'

    def get_connection(self):
        try:
            connection = mysql.connector.connect(
                host=self.host,
                user=self.user,
                password=self.password,
                database=self.database
            )
            return connection
        except Error as e:
            print(f"Error connecting to MySQL: {e}")
            raise

    def init_db(self):
        # Database initialization with table creation
        # ... (see Table Structures document)
```

#### 6.2.3.3 Service Layer Pattern

**Code Snippet - user_service.py**:
```python
import hashlib
import mysql.connector
from mysql.connector import Error
from app.models.database import db
import json

class UserService:
    @staticmethod
    def hash_password(password):
        return hashlib.sha256(password.encode()).hexdigest()

    @staticmethod
    def register(username, password):
        conn = None
        cursor = None
        try:
            conn = db.get_connection()
            cursor = conn.cursor()
            
            hashed_pwd = UserService.hash_password(password)
            
            sql = 'INSERT INTO users (username, password) VALUES (%s, %s)'
            cursor.execute(sql, (username, hashed_pwd))
            
            conn.commit()
            user_id = cursor.lastrowid
            
            return UserService.get_user(user_id)
            
        except mysql.connector.IntegrityError:
            if conn:
                conn.rollback()
            return None
        finally:
            if cursor:
                cursor.close()
            if conn:
                conn.close()

    @staticmethod
    def login(username, password):
        conn = None
        cursor = None
        try:
            conn = db.get_connection()
            cursor = conn.cursor(dictionary=True)
            
            hashed_pwd = UserService.hash_password(password)
            
            sql = 'SELECT id, username FROM users WHERE username = %s AND password = %s'
            cursor.execute(sql, (username, hashed_pwd))
            
            user = cursor.fetchone()
            
            if user:
                return UserService.get_user(user['id'])
            return None
        finally:
            if cursor:
                cursor.close()
            if conn:
                conn.close()

    @staticmethod
    def get_user(user_id):
        conn = None
        cursor = None
        try:
            conn = db.get_connection()
            cursor = conn.cursor(dictionary=True)
            
            cursor.execute('''
                SELECT id, username, email, phone, real_name, bio, avatar, 
                       notify_email, notify_push, data_sharing, created_at, updated_at 
                FROM users WHERE id = %s
            ''', (user_id,))
            user = cursor.fetchone()
            
            if user:
                return user
            return None
        finally:
            if cursor:
                cursor.close()
            if conn:
                conn.close()
```

**Key Features**:
- Separation of concerns: database access in service layer
- Proper connection management with try/finally
- Dictionary cursor for easier data access
- SHA-256 password hashing
- Transaction rollback on errors

#### 6.2.3.4 AI Service Integration

**Code Snippet - ai_service.py**:
```python
import requests
import json
from app.config.config import Config

class AIService:
    def __init__(self):
        self.api_url = Config.DEEPSEEK_API_URL
        self.model = Config.DEEPSEEK_MODEL
        self.max_history = Config.MAX_HISTORY_LENGTH
        
        self.system_prompt = '''You are a professional AI travel assistant, skilled in providing users with travel-related services, including:
1. Scenic Spot Recommendations and Introductions
2. Itinerary Planning and Route Arrangement
3. Weather Information Inquiry
4. Travel Recommendations and Precautions
5. Food Recommendations

Please respond to the user's questions in a friendly and professional tone.'''

    def chat(self, messages):
        api_key = Config.get_deepseek_api_key()
        if not api_key:
            return self._fallback_response(messages)
        
        try:
            headers = {
                'Content-Type': 'application/json',
                'Authorization': f'Bearer {api_key}'
            }
            
            full_messages = [{'role': 'system', 'content': self.system_prompt}] + messages
            
            payload = {
                'model': self.model,
                'messages': full_messages,
                'temperature': 0.7,
                'max_tokens': 2000
            }
            
            response = requests.post(
                self.api_url,
                headers=headers,
                json=payload,
                timeout=30
            )
            
            response.raise_for_status()
            result = response.json()
            
            return {
                'success': True,
                'response': result['choices'][0]['message']['content']
            }
            
        except requests.exceptions.Timeout:
            return {'success': False, 'error': 'Request timeout', 'fallback': True}
        except requests.exceptions.RequestException as e:
            print(f'[AI Service Error] {str(e)}')
            return {'success': False, 'error': 'API call failed', 'fallback': True}
        except Exception as e:
            print(f'[AI Service Error] {str(e)}')
            return {'success': False, 'error': 'Unknown error', 'fallback': True}

    def _fallback_response(self, messages):
        # Fallback responses when API is unavailable
        # ... (predefined responses for common queries)
```

**Key Features**:
- DeepSeek API integration for intelligent responses
- System prompt for consistent AI behavior
- Fallback responses for reliability
- Session-based conversation history
- Error handling with graceful degradation

#### 6.2.3.5 API Routes & Endpoints

**Code Snippet - routes/__init__.py (partial)**:
```python
from flask import Blueprint, jsonify, request, send_from_directory
from app.services.attraction_service import get_all_attractions
from app.services.ai_service import ai_service
from app.services.chat_history_service import chat_history_service
from app.services.weather_service import WeatherService
from app.services.user_service import UserService
from app.services.trip_service import TripService
import uuid
import os
from werkzeug.utils import secure_filename
from datetime import datetime

api_bp = Blueprint('api', __name__)
weather_service = WeatherService()

@api_bp.route('/health')
def health():
    return jsonify({'status': 'healthy'})

@api_bp.route('/attractions')
def get_attractions():
    return jsonify(get_all_attractions())

@api_bp.route('/chat', methods=['POST'])
def chat():
    session_id = None
    try:
        data = request.json
        message = data.get('message', '')
        session_id = data.get('session_id')
        if not session_id:
            session_id = str(uuid.uuid4())
        user_id = data.get('user_id')
        
        chat_history_service.save_message(session_id, 'user', message, user_id)
        history = chat_history_service.get_history(session_id)
        result = ai_service.chat(history)
        
        if result['success']:
            chat_history_service.save_message(session_id, 'assistant', result['response'], user_id)
        
        return jsonify({
            'response': result['response'],
            'session_id': session_id,
            'success': result['success']
        })
    except Exception as e:
        print(f"[ERROR] Chat error: {str(e)}")
        fallback_session_id = session_id if session_id is not None else str(uuid.uuid4())
        return jsonify({
            'response': 'Sorry, an error occurred. Please try again later.',
            'session_id': fallback_session_id,
            'success': False
        }), 200

@api_bp.route('/login', methods=['POST'])
def login():
    data = request.json
    username = data.get('username')
    password = data.get('password')
    
    if not username or not password:
        return jsonify({'error': 'Username and password required'}), 400
    
    user = UserService.login(username, password)
    if user:
        return jsonify(user)
    else:
        return jsonify({'error': 'Invalid credentials'}), 401

@api_bp.route('/register', methods=['POST'])
def register():
    data = request.json
    username = data.get('username')
    password = data.get('password')
    
    if not username or not password:
        return jsonify({'error': 'Username and password required'}), 400
    
    user = UserService.register(username, password)
    if user:
        return jsonify(user)
    else:
        return jsonify({'error': 'Username already exists'}), 409

@api_bp.route('/users/<int:user_id>/avatar', methods=['POST'])
def upload_avatar(user_id):
    if 'avatar' not in request.files:
        return jsonify({'error': 'No file provided'}), 400
    
    file = request.files['avatar']
    
    if file.filename == '':
        return jsonify({'error': 'No file selected'}), 400
    
    if not allowed_file(file.filename):
        return jsonify({'error': 'Invalid file format. Only JPG, PNG, WEBP are allowed'}), 400
    
    file.seek(0, 2)
    file_size = file.tell()
    file.seek(0)
    
    if file_size > MAX_FILE_SIZE:
        return jsonify({'error': 'File too large. Maximum size is 5MB'}), 400
    
    try:
        ext = secure_filename(file.filename).rsplit('.', 1)[1].lower()
        timestamp = datetime.now().strftime('%Y%m%d_%H%M%S')
        unique_filename = f'user_{user_id}_{timestamp}_{uuid.uuid4().hex[:8]}.{ext}'
        file_path = os.path.join(UPLOAD_FOLDER, unique_filename)
        
        file.save(file_path)
        
        avatar_url = f'/api/uploads/avatars/{unique_filename}'
        
        updated_user = UserService.update_user_info(user_id, {'avatar': avatar_url})
        
        if updated_user:
            return jsonify({
                'success': True,
                'avatar_url': avatar_url,
                'user': updated_user
            })
        else:
            os.remove(file_path)
            return jsonify({'error': 'Failed to update user avatar'}), 500
            
    except Exception as e:
        print(f'[ERROR] Avatar upload error: {e}')
        return jsonify({'error': 'Upload failed. Please try again'}), 500

@api_bp.route('/uploads/avatars/<filename>')
def serve_avatar(filename):
    return send_from_directory(UPLOAD_FOLDER, filename)
```

**API Endpoints Summary**:

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/api/health` | GET | Health check |
| `/api/attractions` | GET | Get all attractions |
| `/api/chat` | POST | Send message to AI assistant |
| `/api/chat/history` | GET | Get chat history by session |
| `/api/chat/clear` | POST | Clear chat history |
| `/api/weather` | GET | Get weather by city |
| `/api/register` | POST | User registration |
| `/api/login` | POST | User login |
| `/api/trips` | GET/POST | Get/create trips |
| `/api/users/<id>` | GET | Get user profile |
| `/api/users/<id>/profile` | PUT | Update user profile |
| `/api/users/<id>/password` | PUT | Change password |
| `/api/users/<id>/privacy` | GET/PUT | Privacy settings |
| `/api/users/<id>/avatar` | POST | Upload avatar |
| `/api/uploads/avatars/<filename>` | GET | Serve avatar file |

### 6.2.4 Challenges Faced & Solutions

#### Challenge 1: Database Connection Management
**Problem**: Connection leaks occurring under heavy load.

**Solution**: Implemented proper connection management with try/finally blocks:
```python
@staticmethod
def get_user(user_id):
    conn = None
    cursor = None
    try:
        conn = db.get_connection()
        cursor = conn.cursor(dictionary=True)
        # ... query logic ...
        return user
    finally:
        if cursor:
            cursor.close()
        if conn:
            conn.close()
```

#### Challenge 2: AI API Rate Limiting & Failures
**Problem**: DeepSeek API occasionally timed out or failed.

**Solution**: Implemented fallback response mechanism:
```python
def chat(self, messages):
    api_key = Config.get_deepseek_api_key()
    if not api_key:
        return self._fallback_response(messages)
    
    try:
        # ... API call ...
    except requests.exceptions.Timeout:
        return {'success': False, 'error': 'Request timeout', 'fallback': True}
    except requests.exceptions.RequestException as e:
        return self._fallback_response(messages)
```

#### Challenge 3: File Upload Security
**Problem**: Need to prevent malicious file uploads.

**Solution**: Implemented multi-layer validation:
```python
ALLOWED_EXTENSIONS = {'jpg', 'jpeg', 'png', 'webp'}
MAX_FILE_SIZE = 5 * 1024 * 1024

def allowed_file(filename):
    return '.' in filename and filename.rsplit('.', 1)[1].lower() in ALLOWED_EXTENSIONS

# Validation checks:
if not allowed_file(file.filename):
    return jsonify({'error': 'Invalid file format'}), 400

if file_size > MAX_FILE_SIZE:
    return jsonify({'error': 'File too large'}), 400

# Secure filename generation:
unique_filename = f'user_{user_id}_{timestamp}_{uuid.uuid4().hex[:8]}.{ext}'
```

#### Challenge 4: CORS Configuration
**Problem**: Frontend couldn't communicate with backend due to CORS restrictions.

**Solution**: Enabled Flask-CORS with proper configuration:
```python
from flask_cors import CORS

def create_app():
    app = Flask(__name__)
    CORS(app)  # Enable CORS for all routes
    # ...
```

---

## 6.3 Integration & Communication Flow

### 6.3.1 Authentication Flow
```
1. User enters credentials on Login page
2. Frontend calls POST /api/login with username/password
3. Backend verifies credentials against MySQL
4. Backend returns complete user profile (including avatar)
5. Frontend stores user in localStorage via AuthContext
6. User is redirected to Home page with authenticated UI
```

### 6.3.2 AI Chat Flow
```
1. User types message in ChatAssistant
2. Frontend generates/sends message with session_id and user_id
3. Backend saves user message to chat_history table
4. Backend retrieves conversation history
5. Backend calls DeepSeek API with system prompt + history
6. Backend saves AI response to chat_history table
7. Backend returns response to frontend
8. Frontend displays AI response in chat interface
```

### 6.3.3 Trip Planning Flow
```
1. User enters trip details (name, destination, days)
2. User optionally selects attractions
3. User clicks "Generate Recommended Route"
4. Frontend sends prompt to AI chat endpoint
5. AI generates detailed itinerary
6. User reviews and clicks "Save Trip"
7. Frontend calls POST /api/trips with trip data
8. Backend saves trip to trips table
9. Success message displayed to user
```

---

## 6.4 Key Technology Decisions Rationale

| Decision | Rationale |
|----------|-----------|
| React + Vite | Fast development, modern tooling, excellent HMR |
| Ant Design | Comprehensive component library, consistent UI |
| Flask | Lightweight, flexible, good for APIs |
| MySQL | Relational data model, ACID compliance, mature |
| DeepSeek API | Cost-effective, good Chinese language support |
| Context API (not Redux) | Simpler for this scale, less boilerplate |
| localStorage | Simple session persistence without server-side storage |
| Blueprint pattern | Modular routing, easier to maintain |
| Service layer pattern | Separation of concerns, testable business logic |
