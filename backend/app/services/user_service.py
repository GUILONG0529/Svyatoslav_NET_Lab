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
        print(f"[DEBUG] Attempting to register user: {username}")
        conn = None
        cursor = None
        try:
            conn = db.get_connection()
            print(f"[DEBUG] Database connection successful")
            cursor = conn.cursor()
            
            hashed_pwd = UserService.hash_password(password)
            print(f"[DEBUG] Password hashed: {hashed_pwd[:10]}...")
            
            sql = 'INSERT INTO users (username, password) VALUES (%s, %s)'
            print(f"[DEBUG] Executing SQL: {sql} with values ({username}, ...)")
            cursor.execute(sql, (username, hashed_pwd))
            
            conn.commit()
            print(f"[DEBUG] Transaction committed successfully")
            
            user_id = cursor.lastrowid
            print(f"[DEBUG] New user ID: {user_id}")
            
            return UserService.get_user(user_id)
            
        except mysql.connector.IntegrityError as e:
            print(f"[DEBUG] Integrity error: {e}")
            if conn:
                conn.rollback()
            return None
        except Error as e:
            print(f"[DEBUG] MySQL error: {e}")
            if conn:
                conn.rollback()
            return None
        except Exception as e:
            print(f"[DEBUG] Unexpected error: {e}")
            if conn:
                conn.rollback()
            return None
        finally:
            if cursor:
                cursor.close()
            if conn:
                conn.close()
            print(f"[DEBUG] Connection closed")

    @staticmethod
    def login(username, password):
        print(f"[DEBUG] Attempting login for user: {username}")
        conn = None
        cursor = None
        try:
            conn = db.get_connection()
            cursor = conn.cursor(dictionary=True)
            
            hashed_pwd = UserService.hash_password(password)
            
            sql = 'SELECT id, username FROM users WHERE username = %s AND password = %s'
            cursor.execute(sql, (username, hashed_pwd))
            
            user = cursor.fetchone()
            print(f"[DEBUG] Query result: {user}")
            
            if user:
                return UserService.get_user(user['id'])
            return None
        except Error as e:
            print(f"[DEBUG] MySQL error during login: {e}")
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
        except Error as e:
            print(f"[DEBUG] MySQL error in get_user: {e}")
            return None
        finally:
            if cursor:
                cursor.close()
            if conn:
                conn.close()

    @staticmethod
    def update_user_info(user_id, data):
        conn = None
        cursor = None
        try:
            conn = db.get_connection()
            cursor = conn.cursor()
            
            updates = []
            values = []
            
            allowed_fields = ['email', 'phone', 'real_name', 'bio', 'avatar']
            for field in allowed_fields:
                if field in data:
                    updates.append(f"{field} = %s")
                    values.append(data[field])
            
            if not updates:
                return None
            
            values.append(user_id)
            
            sql = f"UPDATE users SET {', '.join(updates)} WHERE id = %s"
            cursor.execute(sql, tuple(values))
            
            conn.commit()
            
            UserService.log_operation(user_id, 'update_profile', 
                                       json.dumps({k: data[k] for k in data if k in allowed_fields}))
            
            return UserService.get_user(user_id)
        except Error as e:
            print(f"[DEBUG] MySQL error in update_user_info: {e}")
            if conn:
                conn.rollback()
            return None
        finally:
            if cursor:
                cursor.close()
            if conn:
                conn.close()

    @staticmethod
    def change_password(user_id, current_password, new_password):
        conn = None
        cursor = None
        try:
            conn = db.get_connection()
            cursor = conn.cursor()
            
            hashed_current = UserService.hash_password(current_password)
            cursor.execute('SELECT id FROM users WHERE id = %s AND password = %s', 
                           (user_id, hashed_current))
            user = cursor.fetchone()
            
            if not user:
                return {'success': False, 'error': 'Current password is incorrect'}
            
            hashed_new = UserService.hash_password(new_password)
            cursor.execute('UPDATE users SET password = %s WHERE id = %s', 
                           (hashed_new, user_id))
            
            conn.commit()
            
            UserService.log_operation(user_id, 'change_password', None)
            
            return {'success': True}
        except Error as e:
            print(f"[DEBUG] MySQL error in change_password: {e}")
            if conn:
                conn.rollback()
            return {'success': False, 'error': 'Database error'}
        finally:
            if cursor:
                cursor.close()
            if conn:
                conn.close()

    @staticmethod
    def update_privacy_settings(user_id, settings):
        conn = None
        cursor = None
        try:
            conn = db.get_connection()
            cursor = conn.cursor()
            
            updates = []
            values = []
            
            allowed_settings = ['notify_email', 'notify_push', 'data_sharing']
            for setting in allowed_settings:
                if setting in settings:
                    updates.append(f"{setting} = %s")
                    values.append(bool(settings[setting]))
            
            if not updates:
                return None
            
            values.append(user_id)
            
            sql = f"UPDATE users SET {', '.join(updates)} WHERE id = %s"
            cursor.execute(sql, tuple(values))
            
            conn.commit()
            
            UserService.log_operation(user_id, 'update_privacy', 
                                       json.dumps({k: settings[k] for k in settings if k in allowed_settings}))
            
            return UserService.get_user(user_id)
        except Error as e:
            print(f"[DEBUG] MySQL error in update_privacy_settings: {e}")
            if conn:
                conn.rollback()
            return None
        finally:
            if cursor:
                cursor.close()
            if conn:
                conn.close()

    @staticmethod
    def log_operation(user_id, operation_type, details, ip_address=None, user_agent=None):
        conn = None
        cursor = None
        try:
            conn = db.get_connection()
            cursor = conn.cursor()
            
            sql = '''
                INSERT INTO user_operation_logs 
                (user_id, operation_type, operation_details, ip_address, user_agent)
                VALUES (%s, %s, %s, %s, %s)
            '''
            cursor.execute(sql, (user_id, operation_type, details, ip_address, user_agent))
            
            conn.commit()
        except Error as e:
            print(f"[DEBUG] MySQL error in log_operation: {e}")
            if conn:
                conn.rollback()
        finally:
            if cursor:
                cursor.close()
            if conn:
                conn.close()
