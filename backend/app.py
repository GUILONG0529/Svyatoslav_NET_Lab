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
    
    # 添加请求日志中间件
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
