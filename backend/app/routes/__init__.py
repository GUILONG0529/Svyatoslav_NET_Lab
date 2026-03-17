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
        
        print(f"[DEBUG] Chat request: message={message[:50]}, session_id={session_id}, user_id={user_id}")
        
        chat_history_service.save_message(session_id, 'user', message, user_id)
        
        history = chat_history_service.get_history(session_id)
        print(f"[DEBUG] Got {len(history)} messages from history")
        
        result = ai_service.chat(history)
        print(f"[DEBUG] AI response success={result['success']}")
        
        if result['success']:
            chat_history_service.save_message(session_id, 'assistant', result['response'], user_id)
        
        # Get response message, using error message if response is not available
        response_message = result.get('response', result.get('error', 'Sorry, an error occurred. Please try again later.'))
        
        return jsonify({
            'response': response_message,
            'session_id': session_id,
            'success': result['success']
        })
    except Exception as e:
        print(f"[ERROR] Chat error: {str(e)}")
        import traceback
        traceback.print_exc()
        fallback_session_id = session_id if session_id is not None else str(uuid.uuid4())
        return jsonify({
            'response': 'Sorry, an error occurred. Please try again later.',
            'session_id': fallback_session_id,
            'success': False
        }), 200

@api_bp.route('/chat/history', methods=['GET'])
def get_chat_history():
    session_id = request.args.get('session_id')
    if not session_id:
        return jsonify({'error': 'session_id required'}), 400
    
    history = chat_history_service.get_history(session_id)
    return jsonify({'history': history})

@api_bp.route('/chat/clear', methods=['POST'])
def clear_chat_history():
    data = request.json
    session_id = data.get('session_id')
    if not session_id:
        return jsonify({'error': 'session_id required'}), 400
    
    chat_history_service.clear_history(session_id)
    return jsonify({'success': True})

@api_bp.route('/weather')
def get_weather():
    city = request.args.get('city', 'Beijing')
    weather_data = weather_service.get_weather(city)
    return jsonify(weather_data)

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

@api_bp.route('/trips', methods=['GET', 'POST'])
def trips():
    if request.method == 'POST':
        data = request.json
        user_id = data.get('user_id')
        name = data.get('name')
        destination = data.get('destination')
        days = data.get('days')
        notes = data.get('notes')
        
        if not user_id or not name:
            return jsonify({'error': 'User ID and name required'}), 400
        
        trip = TripService.create_trip(user_id, name, destination, days, notes)
        return jsonify(trip)
    else:
        user_id = request.args.get('user_id')
        if not user_id:
            return jsonify({'error': 'User ID required'}), 400
        trips = TripService.get_user_trips(int(user_id))
        return jsonify(trips)

@api_bp.route('/users/<int:user_id>', methods=['GET'])
def get_user_profile(user_id):
    user = UserService.get_user(user_id)
    if user:
        return jsonify(user)
    return jsonify({'error': 'User not found'}), 404

@api_bp.route('/users/<int:user_id>/profile', methods=['PUT'])
def update_user_profile(user_id):
    data = request.json
    
    if 'email' in data and data['email']:
        import re
        if not re.match(r'^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$', data['email']):
            return jsonify({'error': 'Invalid email format'}), 400
    
    if 'phone' in data and data['phone']:
        import re
        if not re.match(r'^1[3-9]\d{9}$', data['phone']):
            return jsonify({'error': 'Invalid phone format'}), 400
    
    updated_user = UserService.update_user_info(user_id, data)
    if updated_user:
        return jsonify(updated_user)
    return jsonify({'error': 'Failed to update profile'}), 400

@api_bp.route('/users/<int:user_id>/password', methods=['PUT'])
def change_user_password(user_id):
    data = request.json
    current_password = data.get('current_password')
    new_password = data.get('new_password')
    
    if not current_password or not new_password:
        return jsonify({'error': 'Current password and new password required'}), 400
    
    if len(new_password) < 6:
        return jsonify({'error': 'New password must be at least 6 characters'}), 400
    
    result = UserService.change_password(user_id, current_password, new_password)
    if result['success']:
        return jsonify({'success': True, 'message': 'Password changed successfully'})
    return jsonify({'error': result.get('error', 'Failed to change password')}), 400

@api_bp.route('/users/<int:user_id>/privacy', methods=['GET', 'PUT'])
def user_privacy_settings(user_id):
    if request.method == 'GET':
        user = UserService.get_user(user_id)
        if user:
            return jsonify({
                'notify_email': user.get('notify_email', True),
                'notify_push': user.get('notify_push', True),
                'data_sharing': user.get('data_sharing', False)
            })
        return jsonify({'error': 'User not found'}), 404
    else:
        data = request.json
        updated_user = UserService.update_privacy_settings(user_id, data)
        if updated_user:
            return jsonify({
                'notify_email': updated_user.get('notify_email'),
                'notify_push': updated_user.get('notify_push'),
                'data_sharing': updated_user.get('data_sharing')
            })
        return jsonify({'error': 'Failed to update privacy settings'}), 400

ALLOWED_EXTENSIONS = {'jpg', 'jpeg', 'png', 'webp'}
MAX_FILE_SIZE = 5 * 1024 * 1024

def allowed_file(filename):
    return '.' in filename and filename.rsplit('.', 1)[1].lower() in ALLOWED_EXTENSIONS

UPLOAD_FOLDER = os.path.join(os.path.dirname(os.path.dirname(os.path.dirname(__file__))), 'uploads', 'avatars')
os.makedirs(UPLOAD_FOLDER, exist_ok=True)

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
        import traceback
        traceback.print_exc()
        return jsonify({'error': 'Upload failed. Please try again'}), 500

@api_bp.route('/uploads/avatars/<filename>')
def serve_avatar(filename):
    return send_from_directory(UPLOAD_FOLDER, filename)

