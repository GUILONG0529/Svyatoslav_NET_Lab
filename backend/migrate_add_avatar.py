import mysql.connector
from mysql.connector import Error
from app.models.database import db

def migrate():
    conn = None
    cursor = None
    try:
        conn = db.get_connection()
        cursor = conn.cursor()
        
        print("[MIGRATION] Checking and adding avatar column to users table...")
        
        cursor.execute("DESCRIBE users")
        columns = [col[0] for col in cursor.fetchall()]
        
        if 'avatar' not in columns:
            print("[MIGRATION] Adding avatar column...")
            cursor.execute("ALTER TABLE users ADD COLUMN avatar VARCHAR(255) AFTER bio")
            conn.commit()
            print("[MIGRATION] Avatar column added successfully")
        else:
            print("[MIGRATION] Avatar column already exists")
        
        extra_columns = ['email', 'phone', 'real_name', 'bio', 'notify_email', 'notify_push', 'data_sharing', 'updated_at']
        for col in extra_columns:
            if col not in columns:
                print(f"[MIGRATION] Adding {col} column...")
                if col in ['notify_email', 'notify_push', 'data_sharing']:
                    cursor.execute(f"ALTER TABLE users ADD COLUMN {col} BOOLEAN DEFAULT TRUE")
                elif col == 'updated_at':
                    cursor.execute(f"ALTER TABLE users ADD COLUMN {col} TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP")
                else:
                    cursor.execute(f"ALTER TABLE users ADD COLUMN {col} VARCHAR(255)")
                conn.commit()
                print(f"[MIGRATION] {col} column added successfully")
        
        print("[MIGRATION] Migration completed successfully!")
        
    except Error as e:
        print(f"[MIGRATION] Error: {e}")
        if conn:
            conn.rollback()
        raise
    finally:
        if cursor:
            cursor.close()
        if conn:
            conn.close()

if __name__ == '__main__':
    migrate()
