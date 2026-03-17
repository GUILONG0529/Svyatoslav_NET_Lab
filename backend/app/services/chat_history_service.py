from app.models.database import db
from app.config.config import Config

class ChatHistoryService:
    @staticmethod
    def save_message(session_id, role, content, user_id=None):
        if not session_id:
            import uuid
            session_id = str(uuid.uuid4())
            
        conn = db.get_connection()
        cursor = conn.cursor()
        
        try:
            cursor.execute(
                'INSERT INTO chat_history (session_id, role, content, user_id) VALUES (%s, %s, %s, %s)',
                (session_id, role, content, user_id)
            )
            conn.commit()
            return cursor.lastrowid
        finally:
            cursor.close()
            conn.close()

    @staticmethod
    def get_history(session_id, limit=None):
        if limit is None:
            limit = Config.MAX_HISTORY_LENGTH * 2
            
        conn = db.get_connection()
        cursor = conn.cursor()
        
        try:
            cursor.execute(
                'SELECT role, content FROM chat_history WHERE session_id = %s ORDER BY created_at ASC LIMIT %s',
                (session_id, limit)
            )
            rows = cursor.fetchall()
            return [{'role': row[0], 'content': row[1]} for row in rows]
        finally:
            cursor.close()
            conn.close()

    @staticmethod
    def clear_history(session_id):
        conn = db.get_connection()
        cursor = conn.cursor()
        
        try:
            cursor.execute('DELETE FROM chat_history WHERE session_id = %s', (session_id,))
            conn.commit()
            return True
        finally:
            cursor.close()
            conn.close()

chat_history_service = ChatHistoryService()
