# AI-Driven Travel Planning Website - Data Flow Decomposition Tree

## 2-Level Activity Diagram Decomposition Tree

---

## Level 1: Main Business Processes

```
AI Travel Planning System
├── Process 1: User Management
├── Process 2: Attraction Exploration
├── Process 3: Trip Planning
├── Process 4: AI Assistant Interaction
└── Process 5: Weather Information Service
```

---

## Level 2: Detailed Sub-Processes

### Process 1: User Management (Level 1)
```
Process 1: User Management
├── 1.1 User Registration
│   ├── 1.1.1 Display Registration Form
│   ├── 1.1.2 Validate Input Data
│   ├── 1.1.3 Check Username Availability
│   ├── 1.1.4 Hash Password
│   └── 1.1.5 Create User Account
│
├── 1.2 User Login
│   ├── 1.2.1 Display Login Form
│   ├── 1.2.2 Accept Credentials
│   ├── 1.2.3 Verify Credentials
│   ├── 1.2.4 Create Session
│   └── 1.2.5 Redirect to Homepage
│
└── 1.3 Profile Management
    ├── 1.3.1 Display Profile Page
    ├── 1.3.2 Update Personal Information
    ├── 1.3.3 Upload Avatar
    ├── 1.3.4 Change Password
    └── 1.3.5 Update Privacy Settings
```

### Process 2: Attraction Exploration (Level 1)
```
Process 2: Attraction Exploration
├── 2.1 Browse Attractions
│   ├── 2.1.1 Load Attraction List
│   ├── 2.1.2 Filter by City
│   ├── 2.1.3 Display Attraction Cards
│   └── 2.1.4 Pagination/Navigation
│
└── 2.2 View Attraction Details
    ├── 2.2.1 Retrieve Attraction Data
    ├── 2.2.2 Display Description
    ├── 2.2.3 Show Location on Map
    ├── 2.2.4 Display Images
    └── 2.2.5 Show Weather Information
```

### Process 3: Trip Planning (Level 1)
```
Process 3: Trip Planning
├── 3.1 Initialize Trip Plan
│   ├── 3.1.1 Open Trip Planner
│   ├── 3.1.2 Select Destination
│   ├── 3.1.3 Set Trip Duration
│   └── 3.1.4 Add Notes (Optional)
│
├── 3.2 Generate AI Itinerary
│   ├── 3.2.1 Fetch Attraction Data
│   ├── 3.2.2 Fetch Weather Data
│   ├── 3.2.3 Call AI Generation Service
│   ├── 3.2.4 Process AI Response
│   └── 3.2.5 Display Itinerary Preview
│
├── 3.3 Edit and Refine
│   ├── 3.3.1 Review Generated Plan
│   ├── 3.3.2 Adjust Daily Activities
│   ├── 3.3.3 Reorder Attractions
│   └── 3.3.4 Regenerate (If Needed)
│
└── 3.4 Save and Manage
    ├── 3.4.1 Enter Trip Name
    ├── 3.4.2 Validate Trip Data
    ├── 3.4.3 Save to Database
    ├── 3.4.4 Display Confirmation
    └── 3.4.5 View Saved Trips
```

### Process 4: AI Assistant Interaction (Level 1)
```
Process 4: AI Assistant Interaction
├── 4.1 Start Chat Session
│   ├── 4.1.1 Open Chat Interface
│   ├── 4.1.2 Load Chat History
│   └── 4.1.3 Display Welcome Message
│
├── 4.2 User Input Processing
│   ├── 4.2.1 Receive User Message
│   ├── 4.2.2 Record to Chat History
│   ├── 4.2.3 Analyze Intent with NLP
│   └── 4.2.4 Determine Response Strategy
│
├── 4.3 AI Response Generation
│   ├── 4.3.1 Check for Local Rules
│   ├── 4.3.2 Build API Request
│   ├── 4.3.3 Call DeepSeek API
│   ├── 4.3.4 Handle API Errors
│   ├── 4.3.5 Use Fallback Response
│   └── 4.3.6 Process and Format Response
│
└── 4.4 Display and Continue
    ├── 4.4.1 Show AI Response
    ├── 4.4.2 Update Chat History
    ├── 4.4.3 Save to Database
    └── 4.4.4 Wait for Next Input
```

### Process 5: Weather Information Service (Level 1)
```
Process 5: Weather Information Service
├── 5.1 Weather Request
│   ├── 5.1.1 Receive Weather Query
│   ├── 5.1.2 Extract City Name
│   └── 5.1.3 Check Cache
│
├── 5.2 Fetch Weather Data
│   ├── 5.2.1 Check Cache Hit
│   ├── 5.2.2 Call Weather API
│   ├── 5.2.3 Parse API Response
│   ├── 5.2.4 Translate Wind Directions
│   └── 5.2.5 Store in Cache
│
└── 5.3 Display Weather
    ├── 5.3.1 Format Weather Data
    ├── 5.3.2 Display Current Weather
    ├── 5.3.3 Show Forecast
    └── 5.3.4 Update Weather Card
```

---

## Data Flow Description by Process

### Process 1: User Management Data Flow

**Input Documents:**
- OP-001: User Registration Form

**Output Documents:**
- MD-001: User Account Master Data
- OP-004: User Operation Log

**Data Elements:**
- User ID
- Username
- Password (hashed)
- Email
- Phone
- Real Name
- Bio
- Avatar URL
- Privacy Settings
- Created/Updated Timestamps

### Process 2: Attraction Exploration Data Flow

**Input Documents:**
- MD-002: Attraction Master Data
- MD-003: City Master Data

**Output Documents:**
- OUT-002: Attraction Details Report

**Data Elements:**
- Attraction ID
- Name
- Description
- City
- Location (Lat/Lng)
- Images
- Category
- Rating

### Process 3: Trip Planning Data Flow

**Input Documents:**
- OP-002: Trip Plan Creation Form
- MD-002: Attraction Master Data

**Output Documents:**
- OUT-001: Trip Plan Itinerary
- OP-004: User Operation Log

**Data Elements:**
- Trip ID
- User ID
- Trip Name
- Destination
- Days
- Notes
- Daily Itinerary
- Created At

### Process 4: AI Assistant Interaction Data Flow

**Input Documents:**
- OP-003: Chat Session Record

**Output Documents:**
- OUT-004: AI Travel Recommendation
- MGT-003: API Usage Statistics

**Data Elements:**
- Chat ID
- User ID
- User Messages
- AI Responses
- Timestamp
- API Call Logs

### Process 5: Weather Information Service Data Flow

**Input Documents:**
- OP-005: Weather Query Request

**Output Documents:**
- OUT-003: Weather Forecast Report

**Data Elements:**
- City Name
- Current Temperature
- Weather Condition
- Humidity
- Wind Speed
- Wind Direction
- Forecast (7 days)
- Cache Timestamp
