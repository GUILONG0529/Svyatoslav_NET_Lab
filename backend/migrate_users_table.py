import mysql.connector
from mysql.connector import Error
from app.models.database import db

def migrate_users_table():
    conn = None
    cursor = None
    try:
        conn = db.get_connection()
        cursor = conn.cursor()

        cursor.execute("SHOW COLUMNS FROM users LIKE 'email'")
        column_exists = cursor.fetchone()

        if not column_exists:
            print("Adding new columns to users table...")
            
            cursor.execute('''
                ALTER TABLE users 
                ADD COLUMN email VARCHAR(100) AFTER username,
                ADD COLUMN phone VARCHAR(20) AFTER email,
                ADD COLUMN real_name VARCHAR(50) AFTER phone,
                ADD COLUMN bio TEXT AFTER real_name,
                ADD COLUMN avatar VARCHAR(255) AFTER bio,
                ADD COLUMN notify_email BOOLEAN DEFAULT TRUE AFTER avatar,
                ADD COLUMN notify_push BOOLEAN DEFAULT TRUE AFTER notify_email,
                ADD COLUMN data_sharing BOOLEAN DEFAULT FALSE AFTER notify_push,
                ADD COLUMN updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP AFTER data_sharing
            ''')
            
            conn.commit()
            print("Users table migrated successfully")
        else:
            print("Users table already has the required columns")

        cursor.execute('''
            CREATE TABLE IF NOT EXISTS user_operation_logs (
                id INT AUTO_INCREMENT PRIMARY KEY,
                user_id INT NOT NULL,
                operation_type VARCHAR(50) NOT NULL,
                operation_details TEXT,
                ip_address VARCHAR(50),
                user_agent VARCHAR(255),
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
                INDEX idx_user_id (user_id),
                INDEX idx_operation_type (operation_type)
            ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
        ''')
        
        conn.commit()
        print("User operation logs table created/verified")

    except Error as e:
        print(f"Error migrating database: {e}")
        if conn:
            conn.rollback()
        raise
    finally:
        if cursor:
            cursor.close()
        if conn:
            conn.close()

if __name__ == '__main__':
    migrate_users_table()
