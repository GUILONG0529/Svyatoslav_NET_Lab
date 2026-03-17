import os

class Config:
    @staticmethod
    def get_deepseek_api_key():
        return os.getenv('DEEPSEEK_API_KEY', '')
    
    DEEPSEEK_API_URL = 'https://api.deepseek.com/chat/completions'
    DEEPSEEK_MODEL = 'deepseek-chat'
    
    DB_HOST = 'localhost'
    DB_USER = 'root'
    DB_PASSWORD = '20040411'
    DB_NAME = 'ai_trip'
    
    MAX_HISTORY_LENGTH = 10
