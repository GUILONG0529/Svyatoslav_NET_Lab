import mysql.connector
from mysql.connector import Error

def update_database():
    try:
        connection = mysql.connector.connect(
            host='localhost',
            user='root',
            password='20040411',
            database='ai_trip'
        )
        cursor = connection.cursor()

        print("Creating chat_history table...")
        
        cursor.execute('''
            CREATE TABLE IF NOT EXISTS chat_history (
                id INT AUTO_INCREMENT PRIMARY KEY,
                user_id INT,
                session_id VARCHAR(100) NOT NULL,
                role VARCHAR(20) NOT NULL,
                content TEXT NOT NULL,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL,
                INDEX idx_session_id (session_id),
                INDEX idx_user_id (user_id)
            ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
        ''')

        connection.commit()
        print("Database updated successfully!")
        
        cursor.close()
        connection.close()
        
    except Error as e:
        print(f"Error updating database: {e}")
        raise

if __name__ == '__main__':
    update_database()
