# AI Trip Website - User Interface Description

## 1. Overview

This document describes the user interface of the AI Trip Website, including:
- Level 1 and Level 2 menu structure
- Prototypes of all forms and their detailed descriptions
- Technical implementation details for each component

**[需要截图]** 建议在相应位置添加界面截图以增强可读性。

---

## 2. Technology Stack Overview

### 2.1 Frontend Technologies

| Technology | Version | Purpose |
|------------|---------|---------|
| React | 18.3.1 | UI framework for building user interfaces |
| Vite | 5.4.10 | Build tool and dev server |
| Ant Design | 5.22.0 | UI component library |
| React Router | 6.22.0 | Client-side routing |
| React Context API | - | State management for authentication |
| React-Leaflet | 4.2.1 | Map component integration |
| Leaflet | 1.9.4 | Interactive maps library |

### 2.2 Backend Technologies

| Technology | Version | Purpose |
|------------|---------|---------|
| Flask | 2.3.3 | Web framework for API development |
| MySQL | 8.0 | Relational database |
| Flask-CORS | - | Cross-origin resource sharing |
| Requests | - | HTTP client for API calls |
| DeepSeek API | - | AI chat functionality |
| Werkzeug | - | File upload handling |

### 2.3 Security Technologies

| Technology | Purpose |
|------------|---------|
| SHA-256 | Password hashing |
| JWT-like session IDs | Session management using UUID |
| CORS configuration | Cross-origin security |
| File type validation | Avatar upload security |
| File size limits | Prevent large file attacks |

---

## 3. Menu Structure (2 Levels)

### 3.1 Level 1 Menu (Main Navigation)

The main navigation menu is located in the dark header at the top of the page.

| Menu Item | Icon | Path | Description |
|-----------|------|------|-------------|
| Home | 🏠 HomeOutlined | / | Landing page with hero section and weather card |
| Attractions | 🧭 CompassOutlined | /attractions | Browse all attractions with filtering and search |
| Trip Planner | 📅 CalendarOutlined | /planner | Plan custom trips with AI assistance |

#### Technical Implementation

**Frontend Components Used**:
- **Ant Design Layout**: `<Layout>` wrapper with `<Header>` component
- **Ant Design Menu**: `<Menu>` component with `mode="horizontal"` and `theme="dark"`
- **React Router**: `<Link>` component for navigation
- **Ant Design Icons**: `HomeOutlined`, `CompassOutlined`, `CalendarOutlined`

**Key Features**:
- Uses `useLocation()` hook to track current route and highlight active menu item
- Menu items are defined as an array of objects with `key`, `icon`, and `label` properties
- Selected key is bound to `location.pathname` for automatic highlighting

**[需要截图]** 主导航菜单截图

### 3.2 Level 2 Menu (User Dropdown)

Visible when user is logged in. Accessible by clicking the user avatar in the header.

| Menu Item | Icon | Path | Description |
|-----------|------|------|-------------|
| Profile | 👤 UserOutlined | /profile | View and manage user profile |
| Account Settings | ⚙️ SettingOutlined | /settings | Manage personal info, password, and privacy |
| Divider | - | - | Separator |
| Logout | 🚪 LogoutOutlined | - | Log out of the system |

#### Technical Implementation

**Frontend Components Used**:
- **Ant Design Dropdown**: `<Dropdown>` component for the popup menu
- **Ant Design Avatar**: `<Avatar>` for user profile display
- **Ant Design Space**: `<Space>` for layout alignment
- **Ant Design Icons**: `UserOutlined`, `SettingOutlined`, `LogoutOutlined`

**Key Features**:
- Menu items defined as array with `key`, `icon`, `label`, and `onClick` handlers
- Uses `useNavigate()` hook for programmatic navigation
- Logout action clears auth context and redirects to home page

**[需要截图]** 用户下拉菜单截图

### 3.3 Unauthenticated Menu Items

Visible when user is not logged in.

| Menu Item | Type | Path | Description |
|-----------|------|------|-------------|
| Login | Text Button | /login | Navigate to login page |
| Register | Primary Button | /register | Navigate to registration page |

#### Technical Implementation

**Frontend Components Used**:
- **Ant Design Button**: `<Button>` with `type="text"` and `type="primary"` variants
- **useAuth Context Hook**: Checks `user` state to conditionally render menu

**Key Features**:
- Ternary rendering based on authentication status
- Uses `useNavigate()` for navigation

---

## 4. Form Prototypes

### 4.1 Login Form

**Page Path**: `/login`

**Form Fields**:

| Field | Type | Required | Validation | Description |
|-------|------|----------|------------|-------------|
| Username | Input (text) | Yes | Required | User's username |
| Password | Input (password) | Yes | Required | User's password |

**Form Actions**:
- **Login Button**: Primary action, submits the form
- **Register now Link**: Navigates to registration page

**Layout**:
- Centered card layout (400px width)
- Dark theme header navigation
- Form with large inputs
- Footer with registration link

#### Technical Implementation

**Frontend Components Used**:
- **Ant Design Card**: `<Card>` for form container
- **Ant Design Form**: `<Form>` with `onFinish` handler
- **Ant Design Input**: `<Input>` with `prefix` icon
- **Ant Design Input.Password**: `<Input.Password>` for password field
- **Ant Design Typography**: `<Title>` and `<Text>` for headings
- **Ant Design Icons**: `UserOutlined`, `LockOutlined`
- **useAuth Hook**: Custom hook for authentication state
- **useNavigate Hook**: Programmatic navigation after login

**Data Flow**:
1. User enters credentials and submits form
2. Frontend calls `loginApi(username, password)` from `services/api.js`
3. API sends POST request to `/api/login` endpoint
4. Backend verifies credentials using SHA-256 hash comparison
5. If successful, user data is stored in localStorage via AuthContext
6. User is redirected to home page with success message

**Backend Processing**:
- **UserService.login()**: Queries database with hashed password
- **MySQL Database**: `users` table stores username and hashed password
- **Response**: Returns user object (id, username, avatar, etc.) on success

**[需要截图]** 登录表单截图

---

### 4.2 Registration Form

**Page Path**: `/register`

**Form Fields**:

| Field | Type | Required | Validation | Description |
|-------|------|----------|------------|-------------|
| Username | Input (text) | Yes | Required | User's username |
| Email | Input (text) | Yes | Required, Email format | User's email address |
| Password | Input (password) | Yes | Required, Min 6 characters | User's password |
| Confirm Password | Input (password) | Yes | Required, Must match password | Confirm password |

**Form Actions**:
- **Register Button**: Primary action, submits the form
- **Log in now Link**: Navigates to login page

**Layout**:
- Centered card layout (400px width)
- Dark theme header navigation
- Form with large inputs
- Footer with login link

#### Technical Implementation

**Frontend Components Used**:
- Same as Login Form, plus:
- **Ant Design MailOutlined**: Icon for email field
- **Additional Form Validation**: Password match check before submit

**Data Flow**:
1. User enters registration details and submits
2. Frontend validates password match
3. Calls `register(username, password)` from `services/api.js`
4. API sends POST to `/api/register`
5. Backend creates user with SHA-256 hashed password
6. Auto-login occurs and user is redirected

**Backend Processing**:
- **UserService.register()**: Inserts new user into database
- **Password Hashing**: Uses `hashlib.sha256()` for secure storage
- **Uniqueness Check**: MySQL `UNIQUE` constraint on username
- **Error Handling**: Returns 409 Conflict if username exists

**[需要截图]** 注册表单截图

---

### 4.3 Account Settings Form (3 Tabs)

**Page Path**: `/settings`

#### Tab 1: Personal Info

**Form Fields**:

| Field | Type | Required | Validation | Description |
|-------|------|----------|------------|-------------|
| Avatar | Upload | No | JPG/PNG/WEBP, Max 5MB | User profile picture |
| Full Name | Input (text) | No | Max 50 characters | User's real name |
| Email | Input (text) | No | Email format | User's email |
| Phone Number | Input (text) | No | 11-digit Chinese phone format | User's phone number |
| Bio | TextArea | No | Max 500 characters | User biography |

**Actions in this Tab**:
- **Change Avatar Button**: Opens file selector
- **Delete Avatar Button**: Removes current avatar (with confirmation)
- **Save Changes Button**: Saves personal information (with confirmation)

##### Technical Implementation

**Frontend Components Used**:
- **Ant Design Tabs**: `<Tabs>` with 3 tab items
- **Ant Design Upload**: `<Upload>` component for file selection
- **Ant Design Avatar**: Large avatar preview (120px)
- **Ant Design Progress**: Upload progress indicator
- **Ant Design Modal**: Confirmation dialogs
- **FileReader API**: Browser API for image preview
- **FormData API**: Multipart form data for upload

**File Upload Flow**:
1. User selects image file
2. Frontend validates file type (JPG/PNG/WEBP) and size (< 5MB)
3. FileReader creates base64 preview
4. On upload, FormData sends file to `/api/users/{id}/avatar`
5. Backend saves to `uploads/avatars/` directory
6. Database updates user's avatar URL

**Backend Processing**:
- **Werkzeug secure_filename()**: Sanitizes filename to prevent path traversal
- **UUID Generation**: Unique filename with timestamp and random hex
- **File System Storage**: Saves to configured upload directory
- **Database Update**: Updates `users.avatar` field

**[需要截图]** 个人信息标签页截图

#### Tab 2: Change Password

**Form Fields**:

| Field | Type | Required | Validation | Description |
|-------|------|----------|------------|-------------|
| Current Password | Input (password) | Yes | Required | User's current password |
| New Password | Input (password) | Yes | Required, Min 6 characters | New password |
| Confirm New Password | Input (password) | Yes | Required, Must match new password | Confirm new password |

**Actions in this Tab**:
- **Change Password Button**: Danger button, submits password change (with confirmation)

##### Technical Implementation

**Frontend Components Used**:
- **Ant Design Modal.confirm()**: Pre-submit confirmation dialog
- **Frontend Validation**: Password match check before API call

**Data Flow**:
1. User enters current and new passwords
2. Frontend validates new password matches confirmation
3. Shows confirmation modal
4. On confirm, calls `changeUserPassword()` API
5. PUT request to `/api/users/{id}/password`
6. Backend verifies current password, updates to new hash
7. Success message shown, form cleared

**Backend Security**:
- **Current Password Verification**: Re-hashes and compares before allowing change
- **No Password Reuse Prevention**: Not implemented in current version
- **Success Response**: Requires re-login (not enforced in current code)

**[需要截图]** 更改密码标签页截图

#### Tab 3: Privacy Settings

**Settings**:

| Setting | Type | Default | Description |
|---------|------|---------|-------------|
| Email Notifications | Switch | On | Receive system email notifications |
| Push Notifications | Switch | On | Receive push message notifications |
| Data Sharing | Switch | Off | Allow anonymous data collection |

**Actions in this Tab**:
- Switches are toggled immediately with auto-save
- Success message displayed on each change

##### Technical Implementation

**Frontend Components Used**:
- **Ant Design Switch**: Toggle components for boolean settings
- **Ant Design Divider**: Visual separators between settings
- **Immediate Update**: Toggles trigger API call immediately without form submit

**Data Flow**:
1. User toggles switch
2. Frontend updates local state optimistically
3. Calls `updatePrivacySettings()` API
4. PUT request to `/api/users/{id}/privacy`
5. Backend updates corresponding boolean columns
6. If API fails, reverts local state

**Database Schema**:
- `notify_email` (BOOLEAN): Default TRUE
- `notify_push` (BOOLEAN): Default TRUE
- `data_sharing` (BOOLEAN): Default FALSE

**[需要截图]** 隐私设置标签页截图

---

### 4.4 Trip Planner Form

**Page Path**: `/planner`

#### Section 1: Basic Information

| Field | Type | Required | Options | Description |
|-------|------|----------|---------|-------------|
| Trip Name | Input (text) | Yes | - | Name for the trip |
| Destination | Select | Yes | Beijing, Shanghai, Hangzhou, Chengdu | Target city |
| Days | Select | Yes | 1-7 days | Number of days for the trip |

#### Section 2: Select Attractions (Optional)

- Displays list of attractions filtered by selected destination
- Each attraction shows: Name, Category, Rating
- Checkboxes for multi-selection

#### Section 3: Trip Notes

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| Notes | TextArea | No | Additional trip notes |

#### Section 4: AI Smart Recommendation

- **Generate Recommended Route Button**: Primary action with Thunderbolt icon
- Displays AI-generated itinerary in a styled container
- Shows loading state during generation

#### Form Actions

| Button | Type | Description |
|--------|------|-------------|
| Generate Recommended Route | Primary | Triggers AI trip generation |
| Save Trip | Primary (large) | Saves the trip to user's account |

#### Technical Implementation

**Frontend Components Used**:
- **Ant Design Select**: `<Select>` for destination and days
- **Ant Design List**: `<List>` for displaying attractions with checkboxes
- **Ant Design Checkbox**: Multi-selection for attractions
- **React Hooks**: `useState` for form state, `useEffect` for filtering
- **State Management**: Separate state for selected attractions array

**Attraction Filtering**:
- `useEffect` watches `destination` and `allAttractions`
- Filters attractions by `attraction.city === destination`
- Preserves selections only for available attractions

**AI Trip Generation Flow**:
1. User selects destination, days, and optional attractions
2. Clicks "Generate Recommended Route"
3. Frontend constructs prompt with selected parameters
4. Calls `sendChatMessage()` to `/api/chat`
5. Backend sends to DeepSeek API (or fallback if timeout)
6. Response displayed in styled container

**Backend AI Service**:
- **AIService.chat()**: Sends request to DeepSeek API
- **Timeout Handling**: 30-second timeout with fallback response
- **Fallback Logic**: Chinese keyword detection for predefined responses
- **Session Management**: UUID-based session IDs for chat history

**Trip Saving**:
- Combines user notes, selected attractions, and AI recommendation
- Sends POST to `/api/trips` with `user_id`, `name`, `destination`, `days`, `notes`
- Database inserts into `trips` table with foreign key to user

**[需要截图]** 行程规划器表单截图

---

### 4.5 Attractions List Page

**Page Path**: `/attractions`

**Features**:
- Search bar for attraction names and descriptions
- Category filter dropdown (dynamically populated from available categories)
- Responsive grid layout (4 columns on desktop, 2 on tablet, 1 on mobile)
- Pagination (8 items per page)
- Loading state
- Empty state when no results found

**Attraction Card Content**:
- Image (with fallback gradient background)
- Name (clickable to view details)
- Rating (stars)
- Category (blue text)
- Address (small gray text)
- Hover effect for interactive feedback

#### Technical Implementation

**Frontend Components Used**:
- **Ant Design Card**: `<Card>` with `hoverable` prop for attraction cards
- **Ant Design Row/Col**: Responsive grid layout
- **Ant Design Input.Search**: Search functionality
- **Ant Design Select**: Category filter
- **Ant Design Spin**: Loading indicator
- **Ant Design Pagination**: Page navigation
- **React Hooks**: `useState` for state management, `useEffect` for data loading and filtering
- **React Router**: `useNavigate` for navigation to detail page

**Data Flow**:
1. Component mounts, `loadAttractions()` fetches all attractions
2. `useEffect` watches `searchText` and `categoryFilter` to trigger filtering
3. `filterAttractions()` applies both search and category filters
4. `getCurrentPageAttractions()` handles pagination logic
5. Clicking card calls `navigate(`/attractions/${id}`)` to detail page

**Filtering Logic**:
- **Search Filter**: Case-insensitive search in name and description fields
- **Category Filter**: Exact match on category field
- **Combined Filtering**: Both filters applied simultaneously

**Image Handling**:
- Uses imported image assets from `../assets/images`
- Fallback to gradient background with emoji when no image available
- Fixed height (180px) with object-fit: cover for consistency

**[需要截图]** 景点列表页截图

---

### 4.6 Attraction Detail Page

**Page Path**: `/attractions/:id`

**Features**:
- Back button (returns to previous page)
- Hero image (with fallback gradient background)
- Attraction name and category tag
- Rating, address, and opening time information
- Detailed description
- Ticket information section with pricing, booking channels, and hours
- Location map (using MapComponent)
- Weather information (using WeatherCard)
- Nearby attractions list

**Ticket Information Section**:
- Ticket prices (standard, student, senior, child, disabled)
- Booking channels (online and offline)
- Opening and booking hours
- Special notes (list format)

#### Technical Implementation

**Frontend Components Used**:
- **Ant Design Card**: Main content container and subsections
- **Ant Design Row/Col**: Two-column layout for desktop
- **Ant Design Typography**: `<Title>`, `<Paragraph>`, `<Text>` for content
- **Ant Design Tag**: Category display
- **Ant Design List**: Nearby attractions and special notes
- **Custom Components**: `MapComponent` and `WeatherCard`
- **React Hooks**: `useState` for state, `useEffect` for data loading
- **React Router**: `useParams` for ID, `useNavigate` for back navigation

**Data Flow**:
1. Component mounts, `loadAttraction()` fetches all attractions
2. Finds specific attraction by ID from fetched data
3. Loads nearby attractions (first 3 not including current attraction)
4. Renders details with appropriate fallback for missing data

**Dynamic Content**:
- **Images**: Uses `getAttractionImage()` function with fallback
- **Ticket Prices**: Conditional rendering for optional price fields
- **Booking Website**: Conditional link if URL available
- **Weather Card**: Passes attraction's city as default

**Map Integration**:
- Uses `MapComponent` with attraction's coordinates
- Displays latitude and longitude text below map

**[需要截图]** 景点详情页截图

---

### 4.7 AI Chat Assistant (Floating Widget)

**Location**: Bottom-right corner of all pages

#### Widget States

1. **Minimized State**:
   - Floating button with MessageOutlined icon
   - Primary blue color

2. **Expanded State**:
   - Card (400px width, fixed position)
   - Title: "AI Travel Assistant" with RobotOutlined icon
   - Clear chat button (ClearOutlined icon)
   - Close button (CloseOutlined icon)

#### Chat Interface

**Message Display**:
- Message list with scroll
- User messages: Right-aligned, blue avatar (UserOutlined)
- AI messages: Left-aligned, green avatar (RobotOutlined)
- Messages show in bubble-style containers

**Input Area**:
- Text input (placeholder: "Type your question...")
- Send button (SendOutlined icon, primary)
- Loading indicator during AI response

#### Technical Implementation

**Frontend Components Used**:
- **Ant Design FloatButton**: Floating action button (minimized state)
- **Ant Design Card**: Chat window container (expanded state)
- **Ant Design List**: Message list with scroll
- **Ant Design Avatar**: User and AI avatars with color coding
- **React useRef**: `messagesEndRef` for auto-scroll to bottom
- **React useEffect**: Scroll trigger on message update

**Chat Flow**:
1. User types message and clicks Send or presses Enter
2. Message added to local state with unique timestamp ID
3. Input cleared, loading state set
4. `sendChatMessage()` API called with message, sessionId, userId
5. Backend saves user message to `chat_history` table
6. Retrieves history for session context
7. Calls AIService for response
8. Saves AI response to database
9. Frontend displays AI message, clears loading

**Session Management**:
- **UUID Generation**: New `sessionId` created on first message
- **Local Storage**: Not used - session only lives in component state
- **Database Persistence**: All messages stored in `chat_history` table with sessionId

**Error Handling (Recently Fixed)**:
- **KeyError Prevention**: Backend now properly handles `success: false` responses
- **Fallback Response**: Returns fallback message on API timeout or failure
- **Error Logging**: Full traceback printed to console for debugging

**[需要截图]** AI聊天助手截图（最小化和展开状态）

---

## 6. Additional UI Components

### 6.1 Weather Card Component

**Location**: Home page and can be embedded elsewhere

**Features**:
- City selector dropdown (default cities: Beijing, Shanghai, Guangzhou, Shenzhen, Hangzhou, Chengdu, Xi'an, Jinan)
- Locate button (uses geolocation)
- Refresh button
- Current weather display:
  - Weather icon emoji
  - Temperature (large font)
  - Weather description
  - City name
  - Update time
  - Real-time/simulated data tag
- Weather metrics grid (Humidity, Wind, Visibility, Pressure)
- AQI (Air Quality Index) display
- UV index with tip
- 4-day forecast cards

#### Technical Implementation

**Frontend Components Used**:
- **Ant Design Select**: City selector with predefined options
- **Ant Design Button**: Locate and Refresh buttons
- **Ant Design Row/Col**: Responsive grid for weather metrics
- **Ant Design Card**: Nested cards for metrics and forecast
- **Ant Design Tag**: Real-time/simulated data indicator
- **Navigator Geolocation API**: Browser's `navigator.geolocation`

**Weather Data Flow**:
1. Component mounts or user selects city
2. `loadWeather()` calls `fetchWeather(city)`
3. GET request to `/api/weather?city={city}`
4. Backend calls external weather API (or mock data)
5. Data returned and displayed

**External API Integration**:
- **QWeather API**: Real-time weather data source
- **Fallback Mock Data**: Static data if API unavailable
- **Response Caching**: Not implemented in current version

**UV Index Tips**:
- Custom function maps UV index to color and tip message
- Ranges: ≤2 (weak), ≤5 (moderate), ≤7 (strong), ≤10 (very strong), >10 (extreme)

**[需要截图]** 天气卡片组件截图

### 6.2 Map Component

**Location**: Attraction detail page

**Features**:
- Leaflet map integration
- OpenStreetMap tiles
- Marker at attraction location
- Popup with attraction name
- Customizable height

#### Technical Implementation

**Frontend Components Used**:
- **React-Leaflet**: `<MapContainer>`, `<TileLayer>`, `<Marker>`, `<Popup>`
- **Leaflet CSS**: Imported stylesheet for map rendering
- **CDN Resources**: Marker icons from Cloudflare CDN
- **OpenStreetMap**: Free tile server for map imagery

**Custom Marker Icons**:
- Overrides Leaflet's default icon paths
- Uses CDN-hosted PNGs for marker and shadow
- Prevents 404 errors from default icon resolution

**Props**:
- `lat`, `lng`: Coordinates for map center and marker
- `name`: Text for popup
- `height`: Customizable map height (default 300px)

**[需要截图]** 地图组件截图

---

## 7. Form Validation Summary

### Common Validation Rules

| Rule | Description | Applied To |
|------|-------------|------------|
| Required | Field must not be empty | Username, Password, Email, Trip Name |
| Email Format | Must be valid email address | Email field |
| Phone Format | 11-digit Chinese phone number | Phone field |
| Min Length | Minimum character count | Password (min 6) |
| Max Length | Maximum character count | Name (50), Bio (500) |
| Password Match | Two password fields must match | Registration, Change Password |
| File Type | Only specific image formats | Avatar upload (JPG/PNG/WEBP) |
| File Size | Maximum file size | Avatar upload (5MB) |

### Technical Implementation

**Frontend Validation**:
- **Ant Design Form Rules**: Declarative validation in `rules` array
- **Regular Expressions**: Pattern matching for email and phone
- **Custom Validation**: Password match comparison before submission
- **Real-time Feedback**: Error messages displayed below fields

**Backend Validation**:
- **Duplicate Check**: MySQL UNIQUE constraint for username
- **Email Format**: Regex check in backend route handler
- **Phone Format**: 11-digit Chinese number validation
- **Password Complexity**: Minimum length check (6 characters)
- **File Validation**: MIME type and size checks on upload

---

## 8. User Flow Diagrams

### 8.1 Authentication Flow

```
Visit Site → Click Login → Enter Credentials → Submit → Success → Redirect to Home
                                    ↓
                                 Failure → Show Error Message → Retry
```

#### Technical Flow Details

1. **User Navigation**: React Router handles route changes
2. **Form Submission**: Ant Design Form triggers `onFinish`
3. **API Call**: `fetch()` POST to `/api/login`
4. **Backend Processing**:
   - Query database for username
   - SHA-256 hash comparison
   - Return user object on success
5. **State Update**: AuthContext stores user in `useState` and localStorage
6. **Navigation**: `useNavigate()` redirects to home page

### 8.2 Trip Planning Flow

```
Open Trip Planner → Enter Basic Info → (Optional) Select Attractions → 
Add Notes → (Optional) Generate AI Recommendation → Save Trip → Success Message
```

#### Technical Flow Details

1. **Attractions Load**: `useEffect` triggers `fetchAttractions()` on mount
2. **Destination Filter**: Another `useEffect` filters by selected city
3. **Checkbox State**: Array of selected attraction IDs managed in `useState`
4. **AI Generation**:
   - Construct prompt with user selections
   - Call chat API with session management
   - Display response in styled container
5. **Trip Save**:
   - Combine all data into notes field
   - POST to `/api/trips`
   - Insert into database with user foreign key

**[需要截图]** 可考虑添加用户流程图截图

---

## 9. Accessibility Notes

- All form fields have proper labels
- Keyboard navigation supported
- Screen reader accessible components (Ant Design built-in)
- Color contrast meets WCAG standards
- Loading states clearly indicated
- Error messages descriptive and visible

---

## 10. Recent Bug Fixes

### 10.1 AI Chat KeyError Fix

**Problem**: When DeepSeek API timed out, backend returned `success: false` but route still tried to access `result['response']`, causing `KeyError: 'response'`.

**Root Cause**: In `routes/__init__.py` line 49, code assumed `result['response']` always existed.

**Fix Applied**:
- **ai_service.py**: When returning error, ensure consistent response structure
- **routes/__init__.py**: Check `result['success']` before accessing `result['response']`
- **Fallback Handling**: Gracefully handle timeout errors with fallback response

**Technical Details**:
- Added proper error handling in try-except blocks
- Used `fallback: True` flag to trigger predefined responses
- Maintained session persistence even when API fails

