# 5.3.2 Table Structures

Aligned with the system's functional needs, I have designed clear database table structures. Each table's fields closely match business scenarios, and I have optimized query efficiency through indexing. The details are as follows:

---

## Table 1: `users` (User Account Table)

| Column Name | Data Type | Constraints | Description |
|-------------|-----------|-------------|-------------|
| `id` | INT | PRIMARY KEY, AUTO_INCREMENT | Unique user identifier |
| `username` | VARCHAR(50) | UNIQUE, NOT NULL | User login username |
| `password` | VARCHAR(255) | NOT NULL | Hashed password (SHA256) |
| `email` | VARCHAR(100) | NULLABLE | User email address |
| `phone` | VARCHAR(20) | NULLABLE | User phone number |
| `real_name` | VARCHAR(50) | NULLABLE | User's real name |
| `bio` | TEXT | NULLABLE | User biography/introduction |
| `avatar` | VARCHAR(255) | NULLABLE | User avatar URL/path |
| `notify_email` | BOOLEAN | DEFAULT TRUE | Email notification preference |
| `notify_push` | BOOLEAN | DEFAULT TRUE | Push notification preference |
| `data_sharing` | BOOLEAN | DEFAULT FALSE | Data sharing consent |
| `created_at` | TIMESTAMP | DEFAULT CURRENT_TIMESTAMP | Account creation time |
| `updated_at` | TIMESTAMP | DEFAULT CURRENT_TIMESTAMP ON UPDATE | Last update time |

**Indexes:**
- `idx_username` ON `username` (for fast login queries)

---

## Table 2: `trips` (Trip Itinerary Table)

| Column Name | Data Type | Constraints | Description |
|-------------|-----------|-------------|-------------|
| `id` | INT | PRIMARY KEY, AUTO_INCREMENT | Unique trip identifier |
| `user_id` | INT | NOT NULL, FOREIGN KEY | Reference to `users.id` |
| `name` | VARCHAR(100) | NOT NULL | Trip name/title |
| `destination` | VARCHAR(50) | NULLABLE | Destination city |
| `days` | INT | NULLABLE | Number of days for the trip |
| `notes` | TEXT | NULLABLE | Additional trip notes |
| `created_at` | TIMESTAMP | DEFAULT CURRENT_TIMESTAMP | Trip creation time |

**Foreign Key:**
- `user_id` → `users(id)` (ON DELETE CASCADE)

**Indexes:**
- `idx_user_id` ON `user_id` (for user's trip list queries)

---

## Table 3: `trip_attractions` (Trip-Attraction Association Table)

| Column Name | Data Type | Constraints | Description |
|-------------|-----------|-------------|-------------|
| `id` | INT | PRIMARY KEY, AUTO_INCREMENT | Unique record identifier |
| `trip_id` | INT | NOT NULL, FOREIGN KEY | Reference to `trips.id` |
| `attraction_id` | INT | NOT NULL | Attraction identifier (matches JSON data) |
| `order_index` | INT | NULLABLE | Display order in itinerary |

**Foreign Key:**
- `trip_id` → `trips(id)` (ON DELETE CASCADE)

**Indexes:**
- `idx_trip_id` ON `trip_id` (for fetching trip attractions)

---

## Table 4: `chat_history` (AI Chat History Table)

| Column Name | Data Type | Constraints | Description |
|-------------|-----------|-------------|-------------|
| `id` | INT | PRIMARY KEY, AUTO_INCREMENT | Unique message identifier |
| `user_id` | INT | NULLABLE, FOREIGN KEY | Reference to `users.id` |
| `session_id` | VARCHAR(100) | NOT NULL | Chat session identifier |
| `role` | VARCHAR(20) | NOT NULL | Message role ('user' or 'assistant') |
| `content` | TEXT | NOT NULL | Message content |
| `created_at` | TIMESTAMP | DEFAULT CURRENT_TIMESTAMP | Message timestamp |

**Foreign Key:**
- `user_id` → `users(id)` (ON DELETE SET NULL)

**Indexes:**
- `idx_session_id` ON `session_id` (for session history retrieval)
- `idx_user_id` ON `user_id` (for user's chat history)

---

## Table 5: `user_operation_logs` (User Activity Log Table)

| Column Name | Data Type | Constraints | Description |
|-------------|-----------|-------------|-------------|
| `id` | INT | PRIMARY KEY, AUTO_INCREMENT | Unique log entry identifier |
| `user_id` | INT | NOT NULL, FOREIGN KEY | Reference to `users.id` |
| `operation_type` | VARCHAR(50) | NOT NULL | Type of operation (e.g., 'login', 'update_profile') |
| `operation_details` | TEXT | NULLABLE | JSON-formatted operation details |
| `ip_address` | VARCHAR(50) | NULLABLE | Client IP address |
| `user_agent` | VARCHAR(255) | NULLABLE | Browser/user agent string |
| `created_at` | TIMESTAMP | DEFAULT CURRENT_TIMESTAMP | Log entry timestamp |

**Foreign Key:**
- `user_id` → `users(id)` (ON DELETE CASCADE)

**Indexes:**
- `idx_user_id` ON `user_id` (for user activity audit)
- `idx_operation_type` ON `operation_type` (for operation type filtering)

---

## Database Design Principles

### 1. Referential Integrity
- All foreign key relationships use appropriate `ON DELETE` actions (CASCADE or SET NULL)
- Ensures data consistency when parent records are deleted

### 2. Query Optimization
- Strategic indexing on frequently queried columns
- Composite indexes considered for multi-column filter scenarios
- Avoids over-indexing to maintain write performance

### 3. Character Encoding
- Uses `utf8mb4` character set for full Unicode support (including emojis)
- `utf8mb4_unicode_ci` collation for case-insensitive comparisons

### 4. Storage Engine
- All tables use InnoDB engine for ACID compliance
- Supports transactions and row-level locking

### 5. Timestamp Management
- Automatic `created_at` timestamps for audit purposes
- `updated_at` with auto-update for modification tracking
