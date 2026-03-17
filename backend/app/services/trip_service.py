from app.models.database import db

class TripService:
    @staticmethod
    def create_trip(user_id, name, destination=None, days=None, notes=None):
        conn = db.get_connection()
        cursor = conn.cursor()
        
        try:
            cursor.execute(
                'INSERT INTO trips (user_id, name, destination, days, notes) VALUES (%s, %s, %s, %s, %s)',
                (user_id, name, destination, days, notes)
            )
            conn.commit()
            trip_id = cursor.lastrowid
            return {'id': trip_id, 'user_id': user_id, 'name': name}
        finally:
            cursor.close()
            conn.close()

    @staticmethod
    def get_user_trips(user_id):
        conn = db.get_connection()
        cursor = conn.cursor()
        
        try:
            cursor.execute(
                'SELECT id, name, destination, days, notes, created_at FROM trips WHERE user_id = %s ORDER BY created_at DESC',
                (user_id,)
            )
            trips = cursor.fetchall()
            return [
                {
                    'id': t[0],
                    'name': t[1],
                    'destination': t[2],
                    'days': t[3],
                    'notes': t[4],
                    'created_at': str(t[5]) if t[5] else None
                }
                for t in trips
            ]
        finally:
            cursor.close()
            conn.close()

    @staticmethod
    def get_trip(trip_id, user_id):
        conn = db.get_connection()
        cursor = conn.cursor()
        
        try:
            cursor.execute(
                'SELECT id, name, destination, days, notes, created_at FROM trips WHERE id = %s AND user_id = %s',
                (trip_id, user_id)
            )
            trip = cursor.fetchone()
            if trip:
                return {
                    'id': trip[0],
                    'name': trip[1],
                    'destination': trip[2],
                    'days': trip[3],
                    'notes': trip[4],
                    'created_at': str(trip[5]) if trip[5] else None
                }
            return None
        finally:
            cursor.close()
            conn.close()
