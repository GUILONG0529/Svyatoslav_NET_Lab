# AI-Driven Travel Planning Website - Business Use Case Descriptions

---

## Business Use Case 1: Register & Login

**Business Use Case ID:** BUC1  
**Business Use Case Name:** Register & Login  
**Actors:** Traveler, System Admin  
**Priority:** Primary

### Short Description
This business use case allows travelers to register for new accounts and authenticate themselves to access the AI-driven travel planning system. System administrators can also use this to access management functions.

### Main Stream of Events
This business use case starts when a user wants to access the travel planning system.

1. The system presents the authentication interface.
2. The user chooses to either register for a new account or login to an existing account.
3. If registering:
   a. The system displays the registration form with required fields.
   b. The user enters username, password, email, and optional personal information.
   c. The user accepts the terms of service and privacy policy.
   d. The user submits the registration form.
   e. The system validates all input data (format, length, uniqueness).
   f. The system creates a new user account in the database.
   g. The system creates an authentication session.
   h. The system redirects the user to the main dashboard.
4. If logging in:
   a. The system displays the login form with username and password fields.
   b. The user enters their username and password.
   c. The user submits the login form.
   d. The system verifies the credentials against the database.
   e. The system creates an authentication session.
   f. The system logs the successful login attempt.
   g. The system redirects the user to the main dashboard.
5. The user can now access all system features based on their role.

### Alternative Streams

**Incorrect credentials (Login)**
If during login authentication (step 4d) the system detects incorrect username or password:
1. The system displays an error message: "Invalid username or password. Please try again."
2. The system logs the failed login attempt.
3. The user can retry, reset password, or choose to register instead.
4. The use case returns to step 2.

**Username already exists (Registration)**
If during registration validation (step 3e) the system detects the username is already taken:
1. The system displays an error message: "Username already taken. Please choose another username."
2. The use case returns to step 3b for the user to enter a different username.

**Invalid email format (Registration)**
If during registration validation (step 3e) the system detects an invalid email format:
1. The system displays an error message: "Please enter a valid email address."
2. The use case returns to step 3b for the user to correct the email.

**Password too weak (Registration)**
If during registration validation (step 3e) the system detects the password does not meet security requirements:
1. The system displays password requirements: "Password must be at least 8 characters with letters and numbers."
2. The use case returns to step 3b for the user to create a stronger password.

**Terms not accepted (Registration)**
If the user attempts to register without accepting terms (step 3c):
1. The system displays: "You must accept the Terms of Service and Privacy Policy to register."
2. The use case returns to step 3c.

**Account locked (Login)**
If the system detects multiple failed login attempts:
1. The system displays: "Account temporarily locked due to multiple failed attempts. Please try again later or reset your password."
2. The use case ends with account locked status.

### Business Rules
- Usernames must be 3-20 characters, containing only letters, numbers, and underscores.
- Passwords must be at least 8 characters long.
- Users must provide a valid email address for account recovery.
- Failed login attempts are logged for security monitoring.
- Account locking occurs after 5 consecutive failed attempts.
- New accounts require email verification (future enhancement).

### Preconditions
- The system is operational and accessible via a web browser.
- The database is available for authentication queries.

### Postconditions
- If successful:
  - The user is authenticated and has an active session.
  - The user is redirected to the main dashboard.
  - A new user account exists in the database (if registration).
  - The successful authentication is logged.
- If unsuccessful:
  - The user remains unauthenticated.
  - The system state is unchanged.
  - Failed attempts are logged for security purposes.

---

## Business Use Case 2: Manage Profile

**Business Use Case ID:** BUC2  
**Business Use Case Name:** Manage Profile  
**Actors:** Traveler  
**Priority:** Secondary

### Short Description
This business use case allows travelers to view and update their personal profile information, including contact details, bio, avatar, password, and privacy settings.

### Main Stream of Events
This business use case starts when a logged-in user wants to manage their profile.

1. The user navigates to the Profile page from the main navigation.
2. The system retrieves the user's current profile data from the database.
3. The system displays the user's profile information in read-only mode initially.
4. The user selects which profile section to manage:
   a. Personal Information
   b. Profile Avatar
   c. Password
   d. Privacy Settings
5. If managing Personal Information:
   a. The user clicks "Edit" on the personal information section.
   b. The system enables editing of name, email, phone, and bio fields.
   c. The user updates the desired information.
   d. The user clicks "Save Changes".
   e. The system validates the updated information.
   f. The system saves the changes to the database.
   g. The system logs the profile update.
   h. The system displays a confirmation message: "Profile updated successfully!"
6. If managing Profile Avatar:
   a. The user clicks "Upload Avatar".
   b. The system opens a file selection dialog.
   c. The user selects an image file from their device.
   d. The system validates the image (format, size).
   e. The system uploads and processes the image.
   f. The system stores the avatar in the file system.
   g. The system updates the user's avatar URL in the database.
   h. The system displays the new avatar with confirmation.
7. If managing Password:
   a. The user clicks "Change Password".
   b. The system displays password change form.
   c. The user enters current password, new password, and confirms new password.
   d. The user submits the password change.
   e. The system verifies the current password is correct.
   f. The system validates the new password meets requirements.
   g. The system hashes and stores the new password.
   h. The system logs the password change.
   i. The system displays: "Password changed successfully!"
8. If managing Privacy Settings:
   a. The user navigates to Privacy Settings.
   b. The system displays current privacy preferences.
   c. The user toggles settings (email notifications, data sharing, etc.).
   d. The user saves the changes.
   e. The system updates privacy settings in the database.
   f. The system confirms the changes are saved.
9. The user can continue managing other profile sections or navigate away.

### Alternative Streams

**Invalid avatar file**
If during avatar upload (step 6d) the system detects invalid file format or oversized file:
1. The system displays: "Please upload a valid image file (JPG, PNG) under 5MB."
2. The use case returns to step 6b for the user to select a different file.

**Current password incorrect**
If during password change (step 7e) the current password verification fails:
1. The system displays: "Current password is incorrect. Please try again."
2. The use case returns to step 7c.

**Passwords do not match**
If during password change (step 7c) the new password and confirmation do not match:
1. The system displays: "New password and confirmation do not match."
2. The use case returns to step 7c.

**Email already in use**
If during personal info update (step 5e) the email is already used by another account:
1. The system displays: "This email is already associated with another account."
2. The use case returns to step 5c.

**User cancels changes**
At any point before saving, the user can click "Cancel" to discard changes:
1. The system confirms: "Discard unsaved changes?"
2. If confirmed, the use case ends without saving.
3. If canceled, the use case returns to the editing state.

### Business Rules
- Avatar images must be JPG or PNG format, maximum 5MB.
- Email changes require verification before taking effect.
- Password changes require entering the current password for security.
- Users can view their own profile at any time.
- Profile changes are logged for audit purposes.
- Users can delete their own account (with confirmation).

### Preconditions
- The user is logged in and authenticated.
- The user's profile data exists in the database.

### Postconditions
- If changes were made:
  - The user's profile is updated in the database.
  - The changes are reflected in the user interface.
  - The profile update is logged.
- If no changes or canceled:
  - The user's profile remains unchanged.
  - No data is modified in the database.

---

## Business Use Case 3: Browse Attractions

**Business Use Case ID:** BUC3  
**Business Use Case Name:** Browse Attractions  
**Actors:** Traveler  
**Priority:** Primary

### Short Description
This business use case allows travelers to discover, explore, and learn about tourist attractions through browsing, filtering, and viewing detailed information.

### Main Stream of Events
This business use case starts when a traveler wants to explore tourist attractions.

1. The user navigates to the Attractions page from the main menu.
2. The system loads the attraction database.
3. The system displays a grid of attraction cards showing:
   - Attraction name
   - Preview image
   - Location city
   - Star rating
   - Brief description teaser
4. The user can filter attractions:
   a. Select a city from the dropdown filter.
   b. The system updates the display to show only attractions in the selected city.
5. The user can scroll or paginate through the attraction list.
6. The user clicks on an attraction card to view details.
7. The system retrieves comprehensive data for the selected attraction.
8. The system displays the attraction detail page with:
   a. High-quality images in a gallery
   b. Full description and history
   c. Location on an interactive map
   d. Visitor information (opening hours, ticket prices)
   e. Current weather conditions at the location
   f. User reviews and ratings
   g. "Add to Trip Plan" button
9. The user can:
   a. View more images in the gallery
   b. Zoom and pan the interactive map
   c. Click the weather to see full forecast
   d. Add the attraction to a trip plan
   e. Return to the attractions list
10. The user continues exploring attractions as desired.

### Alternative Streams

**No attractions in selected city**
If after applying city filter (step 4b) no attractions are found:
1. The system displays: "No attractions found for [City Name]. Try selecting a different city."
2. The system provides a "Clear Filter" button.
3. The user can clear the filter or select another city.
4. The use case returns to step 4.

**Attraction data unavailable**
If when retrieving attraction details (step 7) the system encounters a database error:
1. The system displays: "Unable to load attraction details. Please try again later."
2. The user can return to the attractions list.
3. The use case ends or returns to step 3.

**Weather data unavailable**
If when displaying attraction details (step 8e) weather data cannot be retrieved:
1. The system displays the attraction details without the weather section.
2. The system shows a small indicator: "Weather unavailable"
3. The use case continues with the available information.

**User wants to search**
If the user wants to search attractions by keyword (enhancement):
1. The user enters a search term in the search box.
2. The system filters attractions matching the keyword.
3. The use case continues with the filtered results.

**Image gallery navigation**
When viewing the attraction detail image gallery (step 9a):
1. The user clicks left/right arrows or thumbnails.
2. The system updates the main image display.
3. The use case continues on the detail page.

### Business Rules
- Attraction cards display a maximum of 12 attractions per page.
- Cities with available attractions appear in the filter dropdown.
- Attraction ratings are averaged from user reviews.
- Weather data refreshes every 30 minutes.
- Map shows attraction location with marker and nearby points of interest.
- "Add to Trip Plan" requires an active trip plan or creates a new one.

### Preconditions
- The user is logged in to the system.
- Attraction master data is available in the database.
- Location services and mapping API are available.

### Postconditions
- The user has viewed attraction information.
- The user may have added attractions to a trip plan.
- The system has logged attraction views for analytics.
- User preferences may be updated for future recommendations.

---

## Business Use Case 4: Plan Trip

**Business Use Case ID:** BUC4  
**Business Use Case Name:** Plan Trip  
**Actors:** Traveler, Development Team  
**Priority:** Primary  
**Includes:** Browse Attractions (BUC3), Weather Check (BUC6)

### Short Description
This business use case allows travelers to create personalized trip itineraries with AI-generated recommendations based on destination, duration, and preferences.

### Main Stream of Events
This business use case starts when a traveler wants to plan a new trip.

1. The user navigates to the Trip Planner page.
2. The system displays the trip planning interface.
3. The user enters the basic trip information:
   a. Trip name (required)
   b. Destination city from dropdown
   c. Trip duration in days (1-30)
   d. Optional notes or special requirements
4. The user clicks "Generate AI Itinerary".
5. The system validates the input:
   a. Ensures trip name is provided
   b. Confirms destination city is selected
   c. Verifies duration is within valid range
6. The system fetches supporting data:
   a. Retrieves attractions for the destination (includes BUC3)
   b. Retrieves weather forecast for the trip dates (includes BUC6)
7. The system prepares the AI generation request:
   a. Formats attraction data
   b. Formats weather data
   c. Includes user preferences and notes
8. The system calls the DeepSeek AI API to generate the itinerary.
9. The system receives and processes the AI response:
   a. Parses the structured itinerary
   b. Maps attractions to database entries
   c. Formats daily activities with time slots
10. The system displays the itinerary preview:
    a. Day-by-day breakdown
    b. Morning/afternoon/evening activities
    c. Attraction names and descriptions
    d. Weather information for each day
    e. Estimated activity durations
11. The user reviews the generated itinerary.
12. If satisfied, the user clicks "Save Trip Plan".
13. The system prompts for final confirmation of trip name.
14. The system saves the trip plan to the database.
15. The system logs the trip creation.
16. The system displays: "Trip plan saved successfully! View your trips."
17. The system redirects to the Saved Trips page.
18. The user can view, edit, or share their saved trips.

### Alternative Streams

**User not satisfied with AI itinerary**
If after reviewing (step 11) the user is not satisfied:
1. The user clicks "Adjust Itinerary".
2. The system enters edit mode.
3. The user can:
   a. Drag and drop activities to reorder
   b. Remove attractions they don't want
   c. Add more attractions from the destination list
   d. Adjust time slots
4. The user clicks "Update Itinerary".
5. The system revalidates and saves the modified plan.
6. The use case returns to step 11 for review.

**User wants to regenerate**
Instead of adjusting, the user can click "Regenerate":
1. The user clicks "Regenerate with AI".
2. The system asks: "Regenerate itinerary? Current changes will be lost."
3. If confirmed, the use case returns to step 8.
4. If canceled, the use case returns to the current itinerary.

**AI service unavailable**
If the DeepSeek API call fails (step 8):
1. The system displays: "AI service temporarily unavailable. Please try again later."
2. The user can:
   a. Try again later
   b. Create a manual itinerary without AI
3. The use case either retries or switches to manual mode.

**Missing required information**
If validation fails (step 5):
1. The system highlights missing fields in red.
2. Specific error messages appear: "Please enter a trip name", "Please select a destination".
3. The use case returns to step 3.

**Trip duration too long**
If duration exceeds 30 days:
1. The system displays: "Trip duration cannot exceed 30 days. Please enter a shorter duration."
2. The use case returns to step 3c.

**User cancels**
At any point before saving, the user can click "Cancel" or navigate away:
1. The system confirms: "Exit without saving? Your itinerary will be lost."
2. If confirmed, the use case ends without saving.
3. If canceled, the use case continues.

**User wants to use existing trip as template**
Advanced feature: The user can select a previous trip to use as a template.
1. The user clicks "Use Previous Trip as Template".
2. The system displays the user's saved trips.
3. The user selects a trip to duplicate.
4. The system pre-fills the form with the previous trip's data.
5. The use case continues at step 3 with the template data.

### Business Rules
- Trip names must be unique per user.
- Minimum trip duration is 1 day, maximum is 30 days.
- AI itinerary generation considers weather for outdoor activities.
- Daily itineraries suggest 2-4 attractions per day.
- Saved trips are stored indefinitely unless deleted by the user.
- Users can have unlimited saved trips.
- Trip plans can be shared via unique URL.

### Preconditions
- The user is logged in to the system.
- Attraction data exists for the selected destination.
- DeepSeek API is configured and available.
- Weather service is available for the destination.

### Postconditions
- If successful:
  - A new trip plan exists in the database.
  - The trip is associated with the user's account.
  - The user is redirected to view their saved trips.
  - The trip creation is logged for analytics.
- If canceled or failed:
  - No trip plan is created.
  - The system returns to the previous state.

---

## Business Use Case 5: AI Assistance

**Business Use Case ID:** BUC5  
**Business Use Case Name:** AI Assistance  
**Actors:** Traveler, Development Team, External APIs  
**Priority:** Primary  
**Includes:** API Management (BUC8)

### Short Description
This business use case provides travelers with an intelligent AI assistant for travel-related questions, recommendations, itinerary suggestions, and general travel guidance through natural language conversation.

### Main Stream of Events
This business use case starts when a traveler wants to interact with the AI travel assistant.

1. The user opens the AI Assistant chat interface from any page.
2. The system loads the user's chat history (if any previous conversations).
3. The system displays the chat interface with:
   a. Chat message history
   b. Text input field
   c. Send button
   d. Quick suggestion buttons
4. The system displays a welcome message: "Hello! I'm your AI travel assistant. How can I help you today?"
5. The user inputs a travel-related question or request.
6. The system records the user message to the chat history.
7. The system analyzes the user's intent using NLP (jieba):
   a. Extracts keywords and entities
   b. Classifies the intent (attraction query, trip planning, weather, etc.)
   c. Determines if local rules can handle it
8. If local rules apply (simple queries):
   a. The system matches against predefined response templates.
   b. The system constructs a response from the template.
9. If external AI is needed (complex queries):
   a. The system builds the API request (includes BUC8):
      i. Includes system prompt defining the AI's role
      ii. Includes conversation history for context
      iii. Formats the current user query
   b. The system adds authentication headers with DeepSeek API key.
   c. The system sends the request to DeepSeek API endpoint.
   d. The system waits for response with 30-second timeout.
   e. The system receives the API response.
   f. The system extracts the AI's message from the response.
10. The system formats the response for display:
    a. Applies markdown formatting for readability
    b. Highlights key recommendations
    c. Adds clickable links where appropriate
11. The system displays the AI response in the chat interface.
12. The system saves the updated chat history to the database.
13. The system updates API usage statistics.
14. The user can:
    a. Continue the conversation with follow-up questions
    b. Rate the response as helpful or not helpful
    c. Clear the chat history
    d. Close the chat interface
15. Steps 5-14 repeat as the conversation continues.
16. The user closes the chat interface, ending the use case.

### Alternative Streams

**DeepSeek API unavailable**
If the API call fails or times out (step 9c-9d):
1. The system logs the API failure.
2. The system activates fallback mode.
3. The system checks for keyword matches in the user's query:
   - If "景点" or "attraction" → provide predefined attraction recommendations
   - If "行程" or "itinerary" → guide user to trip planner
   - If "天气" or "weather" → direct to weather check
4. The system provides a helpful fallback response: "I'm having trouble connecting right now, but here's what I can suggest..."
5. The use case continues with the fallback response.

**NLP intent not recognized**
If intent analysis fails to classify (step 7):
1. The system responds with: "I'm not sure I understand. Could you rephrase that? Try asking about attractions, trip planning, weather, or travel tips."
2. The system provides quick suggestion buttons:
   - "Recommend attractions"
   - "Plan a trip"
   - "Check weather"
3. The use case waits for the user's next input.

**Chat history too long**
If the conversation history exceeds maximum context length:
1. The system summarizes older messages to save context.
2. The system retains the most recent exchanges.
3. The API call includes the condensed history.
4. The use case continues normally.

**User rates response**
After the AI responds (step 11), the user can provide feedback:
1. User clicks 👍 "Helpful" or 👎 "Not Helpful".
2. The system records the feedback with the message.
3. The system thanks the user: "Thanks for your feedback!"
4. The feedback is stored for quality improvement.
5. The use case continues.

**User wants to clear history**
The user can clear the chat history:
1. User clicks "Clear Chat".
2. System confirms: "Clear all chat history?"
3. If confirmed, system deletes the chat history from the database.
4. System displays fresh welcome message.
5. Use case restarts at step 4.

**User uses quick suggestions**
Instead of typing, the user can click quick suggestion buttons (step 3d):
1. User clicks a suggestion like "Recommend attractions in Beijing".
2. System inserts the suggestion into the input field.
3. User can edit or just click Send.
4. Use case proceeds to step 5.

**Conversation ends abruptly**
If the user navigates away or closes the browser:
1. System automatically saves the chat history.
2. Next time the user opens the chat, the conversation resumes.
3. No data is lost.

### Business Rules
- Chat history is retained for 30 days by default.
- API calls have a 30-second timeout to prevent hanging.
- Fallback responses are available for common travel queries.
- Conversation context is maintained through the chat session.
- AI responses are limited to travel-related topics.
- Inappropriate content is filtered.
- API usage is tracked for billing and rate limiting.
- User feedback is used to improve response quality.

### Preconditions
- The user is logged in to the system.
- DeepSeek API credentials are configured.
- NLP service (jieba) is available.
- Chat history database is accessible.

### Postconditions
- The chat conversation is saved to the database.
- API usage statistics are updated.
- User feedback (if provided) is recorded.
- The user may have received travel recommendations or information.
- The conversation can be resumed later from the same point.

---

## Business Use Case 6: Weather Check

**Business Use Case ID:** BUC6  
**Business Use Case Name:** Weather Check  
**Actors:** Traveler, External APIs  
**Priority:** Secondary  
**Includes:** API Management (BUC8)

### Short Description
This business use case allows travelers to check current weather conditions and 7-day forecasts for travel destinations to help plan their trips appropriately.

### Main Stream of Events
This business use case starts when a traveler wants to check weather information.

1. The user requests weather information through one of these methods:
   a. Navigates to the Weather page
   b. Clicks weather on an attraction detail page
   c. Weather is automatically included in trip planning
2. The system receives the weather request and extracts the city name.
3. The system checks the weather cache:
   a. Looks for cached data for the requested city
   b. Checks if cached data is less than 30 minutes old
   c. Verifies cached data integrity
4. If valid cached data exists:
   a. The system retrieves the cached weather data.
   b. The use case skips to step 9 for display.
5. If no valid cached data exists:
   a. The system prepares the weather API request (includes BUC8):
      i. Formats the city name parameter
      ii. Adds API authentication
      iii. Requests current conditions and 7-day forecast
   b. The system calls the external weather API.
   c. The system receives the raw API response.
   d. The system parses the JSON response data.
   e. The system extracts key weather information:
      - Current temperature
      - Weather condition (sunny, cloudy, rainy, etc.)
      - Humidity percentage
      - Wind speed
      - Wind direction (in Chinese initially)
      - Atmospheric pressure
      - Visibility
      - 7-day forecast with daily highs/lows
   f. The system translates wind directions to English:
      - "北风" → "North"
      - "南风" → "South"
      - "东风" → "East"
      - "西风" → "West"
      - And intermediate directions
   g. The system stores the processed data in the cache:
      - Sets 30-minute expiration time
      - Stores in memory or file cache
6. The system formats the weather data for display.
7. The system displays the current weather section:
   a. Weather icon representing current condition
   b. Current temperature prominently displayed
   c. High/Low temperature for the day
   d. Weather condition text
   e. Humidity, wind speed & direction, pressure
   f. Visibility information
8. The system displays the 7-day forecast:
   a. One card per day showing:
      - Day of week and date
      - Weather icon
      - High/Low temperatures
      - Brief condition description
9. The weather information is fully displayed to the user.
10. The user can:
    a. Check a different city by entering a new city name
    b. Refresh to get latest data
    c. Add the location to a trip plan
11. If user checks a different city, the use case returns to step 2 with the new city.

### Alternative Streams

**Weather API unavailable**
If the external weather API is unreachable or returns an error (step 5b):
1. The system logs the API error.
2. The system checks if there's any expired cache data available.
3. If expired cache exists:
   a. The system displays the cached data with a note: "Weather data may be outdated"
   b. The use case continues with the expired data.
4. If no data at all:
   a. The system displays: "Weather service temporarily unavailable. Please try again later."
   b. The use case ends without showing weather data.

**City not found**
If the weather API cannot find the requested city (step 5c):
1. The system displays: "City not found. Please check the spelling or try a major city nearby."
2. The system provides a list of popular cities as suggestions.
3. The user can select from suggestions or enter a different city.
4. The use case returns to step 1.

**Cache read/write error**
If there's an error accessing the cache (step 3 or 5g):
1. The system logs the cache error.
2. The system proceeds to call the API directly (if not already done).
3. The system displays the weather data without caching.
4. The use case continues, but cache is skipped for this request.

**Invalid cache data**
If cached data is found but corrupted or invalid (step 3c):
1. The system discards the invalid cache entry.
2. The system proceeds to call the API for fresh data.
3. The use case continues at step 5a.

**User requests refresh**
The user can manually refresh weather data:
1. User clicks "Refresh Weather" button.
2. System bypasses the cache entirely.
3. Use case proceeds to step 5a to fetch fresh data.
4. New data is displayed and cache is updated.

**User wants more details**
The user can click on any forecast day for more details:
1. User clicks on a forecast day card.
2. System expands to show:
   - Hourly forecast for that day
   - Precipitation chance
   - UV index
   - Sunrise/sunset times
3. User can close the detailed view.
4. Use case continues.

**Temperature unit preference**
The system can display in Celsius or Fahrenheit:
1. User toggles °C/°F switch.
2. System converts and redisplay all temperatures.
3. Preference is saved for future visits.
4. Use case continues with selected unit.

### Business Rules
- Weather data is cached for 30 minutes to reduce API calls.
- Wind directions are automatically translated to English.
- Default temperature unit is Celsius.
- 7-day forecast includes daily highs and lows.
- Weather icons correspond to standard weather conditions.
- API calls are rate-limited to prevent excessive usage.
- Cache data expires automatically after 30 minutes.
- Weather data for multiple cities can be cached simultaneously.

### Preconditions
- Weather API is configured with valid credentials.
- The city name is provided or can be determined.
- Network connectivity to the weather API is available.

### Postconditions
- Weather data is displayed to the user.
- If the API was called, fresh data is stored in the cache.
- Cache will automatically expire after 30 minutes.
- User preferences (temperature unit) may be saved.
- If unsuccessful, user is notified but system state unchanged.

---

## Business Use Case 7: System Administration

**Business Use Case ID:** BUC7  
**Business Use Case Name:** System Administration  
**Actors:** System Admin  
**Priority:** Primary

### Short Description
This business use case allows system administrators to manage user accounts, monitor system health, configure settings, and view operational logs for the AI travel planning system.

### Main Stream of Events
This business use case starts when a system administrator wants to perform administrative tasks.

1. The administrator accesses the system and authenticates with admin credentials.
2. The system verifies the administrator's role and permissions.
3. The system displays the Admin Dashboard with overview:
   a. Total users count
   b. Active users today
   c. Trips created this week
   d. System health status indicators
   e. Recent activity feed
4. The administrator selects an administrative module from the menu:
   a. User Management
   b. System Configuration
   c. Performance Monitoring
   d. Log Viewer
   e. Content Management
5. If User Management is selected:
   a. The system displays the user list table with:
      - User ID
      - Username
      - Email
      - Account status
      - Last login date
      - Registration date
   b. The administrator can:
      i. Search and filter users
      ii. Click a user to view details
      iii. Suspend/activate user accounts
      iv. Reset user passwords
      v. View user's trip history
   c. The administrator performs desired user management actions.
   d. The system updates user records in the database.
   e. The system logs all admin actions.
6. If System Configuration is selected:
   a. The system displays configuration categories:
      - API Settings (DeepSeek, Weather)
      - Cache Settings (duration, size)
      - Security Settings (password policies, session timeout)
      - Feature Flags (enable/disable features)
   b. The administrator selects a category to edit.
   c. The system displays current configuration values.
   d. The administrator modifies settings as needed.
   e. The administrator saves the changes.
   f. The system validates the configuration.
   g. The system updates the configuration store.
   h. The system applies changes (may require restart).
7. If Performance Monitoring is selected:
   a. The system displays real-time metrics:
      - CPU usage percentage
      - Memory usage
      - Disk space
      - Active database connections
      - API response times
      - Request rate per minute
   b. The system displays historical charts:
      - Last 24 hours of traffic
      - API usage trends
      - Error rates
   c. The administrator can set alert thresholds.
   d. The administrator views and acknowledges any active alerts.
8. If Log Viewer is selected:
   a. The system displays the log filtering interface.
   b. The administrator sets filter criteria:
      - Date range
      - Log level (INFO, WARNING, ERROR)
      - Log source (user, API, system)
      - User ID (optional)
   c. The system retrieves matching log entries.
   d. The system displays logs with:
      - Timestamp
      - Log level
      - Source
      - Message
      - Context data
   e. The administrator can export logs for analysis.
9. If Content Management is selected:
   a. The system displays attraction content management.
   b. The administrator can:
      - Add new attractions
      - Edit existing attraction details
      - Upload attraction images
      - Approve user-submitted content
      - Remove outdated attractions
10. The administrator can switch between modules as needed.
11. When finished, the administrator logs out.
12. The system terminates the admin session.
13. The use case ends.

### Alternative Streams

**Insufficient privileges**
If a non-admin user attempts to access admin functions (step 2):
1. The system displays: "Access denied. Administrator privileges required."
2. The system logs the unauthorized access attempt.
3. The user is redirected to the main dashboard.
4. The use case ends.

**Configuration validation fails**
If configuration changes fail validation (step 6f):
1. The system highlights invalid fields with specific errors.
2. Example: "API key format is invalid" or "Cache duration must be between 5 and 120 minutes".
3. The administrator corrects the invalid values.
4. The use case returns to step 6d.

**User action requires confirmation**
Before performing critical actions (suspend user, reset password):
1. The system prompts: "Are you sure you want to [action] this user?"
2. The administrator confirms or cancels.
3. If confirmed, the action proceeds.
4. If canceled, no changes are made.

**Log export**
When exporting logs (step 8e):
1. The administrator selects export format (CSV, JSON).
2. The system generates and downloads the log file.
3. The use case continues with the log viewer.

**Alert triggered**
If a performance alert is triggered during monitoring (step 7):
1. The system displays a prominent alert banner.
2. The alert shows: "High CPU usage detected: 95%"
3. The administrator acknowledges the alert.
4. The administrator investigates the issue.
5. The use case continues with the monitoring module.

**System requires restart**
If configuration changes require a system restart (step 6h):
1. The system displays: "Configuration changes require a system restart to take effect."
2. The administrator can:
   a. Restart now
   b. Restart later manually
3. If restart now, the system initiates a graceful restart.
4. The administrator is redirected to login after restart.

**Batch operations**
The administrator can perform batch actions on users:
1. Administrator selects multiple users from the list.
2. Administrator chooses batch action (suspend all, export data).
3. System confirms batch operation.
4. System performs the action on all selected users.
5. System shows completion report.

### Business Rules
- Only users with admin role can access administration functions.
- All admin actions are logged for audit purposes.
- Critical actions require explicit confirmation.
- Password resets generate temporary passwords.
- User suspension prevents login but preserves data.
- Configuration changes are versioned for rollback.
- Logs are retained for 90 days before archiving.
- Alert thresholds are configurable per metric.
- Content changes require admin approval before going live.

### Preconditions
- The administrator has valid credentials with admin role.
- The system is operational and database is accessible.
- Admin dashboard modules are enabled.

### Postconditions
- If changes were made:
  - User accounts may be updated, suspended, or activated.
  - System configuration is updated.
  - Content may be added, edited, or removed.
  - All admin actions are logged in the audit trail.
- The admin session is terminated upon logout.
- System state reflects any changes made during the session.

---

## Business Use Case 8: API Management

**Business Use Case ID:** BUC8  
**Business Use Case Name:** API Management  
**Actors:** Development Team, External APIs  
**Priority:** Primary

### Short Description
This business use case handles the integration, monitoring, and management of external API services (DeepSeek AI and Weather API) that power the system's intelligent features.

### Main Stream of Events
This business use case starts when the system needs to call an external API service.

1. A feature (AI Assistant, Weather Check, Trip Planning) requests external API integration.
2. The API Management layer receives the request.
3. The system identifies which API to call based on the request type:
   a. AI-related requests → DeepSeek API
   b. Weather-related requests → Weather API
4. The system retrieves API credentials from secure configuration:
   a. For DeepSeek: API key, endpoint URL, model name
   b. For Weather: API key, endpoint URL, units preference
5. The system validates that credentials exist and are not empty.
6. The system builds the API request:
   a. Sets the appropriate HTTP method (POST for DeepSeek, GET for Weather)
   b. Constructs the full URL with endpoint and path
   c. Adds required headers:
      - Content-Type: application/json
      - Authorization: Bearer [API Key]
      - Any additional required headers
   d. Prepares the request body (for POST requests):
      - For DeepSeek: messages array, model, temperature, max_tokens
      - Formats according to API schema
7. The system implements request safeguards:
   a. Adds a unique request ID for tracing
   b. Records the start timestamp
   c. Sets timeout configuration (30 seconds)
   d. Implements retry logic for transient errors
8. The system sends the request to the external API endpoint.
9. The system waits for the response, monitoring for timeout.
10. The system receives the response from the external API.
11. The system logs the response metadata:
    a. HTTP status code
    b. Response time
    c. Response size
    d. Request ID correlation
12. The system validates the response status:
    a. If 200 OK → success, proceed
    b. If 4xx → client error, handle appropriately
    c. If 5xx → server error, retry or fail
13. The system parses the response data:
    a. Reads the response body
    b. Parses JSON format
    c. Validates against expected schema
    d. Extracts the relevant data
14. The system processes the data as needed:
    a. For DeepSeek: Extracts the AI message content
    b. For Weather: Translates wind directions, formats temperatures
15. The system returns the processed data to the calling feature.
16. The system updates API usage statistics:
    a. Increments call count for the API
    b. Adds to total response time
    c. Records success/failure status
    d. Updates daily/monthly counters
17. The use case completes successfully.

### Alternative Streams

**API timeout**
If the external API does not respond within the timeout window (step 9):
1. The system aborts the request.
2. The system logs a timeout error with request details.
3. If retry policy allows:
   a. System waits briefly (exponential backoff)
   b. Use case returns to step 8 to retry
   c. Maximum 3 retries
4. If retries exhausted or not enabled:
   a. For DeepSeek: Activate fallback response mechanism
   b. For Weather: Attempt to use cached data if available
   c. Return error or fallback to calling feature
5. The use case continues with error handling or fallback.

**Authentication error (401/403)**
If the API returns authentication failure (step 12b):
1. The system logs the auth error.
2. The system alerts administrators: "API authentication failed - check credentials"
3. The system returns an error: "Service configuration error. Please contact support."
4. For DeepSeek: May use fallback responses if configured
5. The use case ends in error state.

**Rate limit exceeded (429)**
If the API returns rate limit error (step 12b):
1. The system logs the rate limit hit.
2. The system checks Retry-After header if provided.
3. The system implements backoff:
   a. Waits the recommended duration
   b. Or uses exponential backoff starting at 1 second
4. The use case returns to step 8 to retry after waiting.
5. If rate limit persists, the use case fails gracefully.

**Server error (5xx)**
If the API returns server-side error (step 12c):
1. The system logs the server error.
2. The system implements retry logic (up to 3 times).
3. If retries fail:
   a. For DeepSeek: Use fallback responses
   b. For Weather: Use cached data
4. The use case continues with fallback or returns error.

**Invalid response format**
If the response cannot be parsed or schema validation fails (step 13):
1. The system logs the parsing error with response snippet.
2. The system attempts to extract data with fallback parsing.
3. If still unsuccessful:
   a. Use cached data if available
   b. Or return error to calling feature
4. The use case continues.

**Missing credentials**
If API credentials are not configured (step 5):
1. The system logs configuration error.
2. The system alerts administrators: "API credentials not configured"
3. The system returns: "Service unavailable. Please try again later."
4. For DeepSeek: Fallback mode may still work
5. The use case ends.

**Circuit breaker pattern**
If an API repeatedly fails:
1. The system tracks consecutive failures.
2. After 5 consecutive failures:
   a. Circuit breaker opens
   b. All requests to this API fail fast for 5 minutes
   c. Fallback/cache is used exclusively
3. After cool-down period:
   a. Circuit half-opens
   b. Allows one test request
   c. If successful, circuit closes; if not, reopens
4. This prevents overwhelming a failing API.

### Business Rules
- All API requests must include valid authentication.
- Timeout is set to 30 seconds to prevent hanging.
- Retry policy: up to 3 attempts with exponential backoff.
- Circuit breaker activates after 5 consecutive failures.
- API keys are stored encrypted in configuration.
- All API calls are logged with full metadata.
- Usage statistics are collected for billing and monitoring.
- Fallback mechanisms must be available for critical APIs.
- Response parsing validates against JSON schemas.
- Request IDs enable distributed tracing across systems.

### Preconditions
- API credentials are properly configured in the system.
- Network connectivity to external APIs is available.
- The requesting feature has been authorized to use the API.

### Postconditions
- Data is returned to the calling feature, either:
  - Successfully processed from the API response
  - From fallback mechanism or cache
  - As an error condition
- The API call is logged with all metadata.
- Usage statistics are updated.
- If circuit breaker state changed, it's persisted.
- The calling feature can continue processing based on the outcome.

---

## Business Use Case 9: Performance Monitoring

**Business Use Case ID:** BUC9  
**Business Use Case Name:** Performance Monitoring  
**Actors:** Development Team  
**Priority:** Secondary

### Short Description
This business use case enables the development team to monitor system performance, track metrics, identify bottlenecks, and ensure the AI travel planning system operates efficiently and reliably.

### Main Stream of Events
This business use case starts when the development team wants to monitor system performance.

1. The monitoring system continuously collects performance data in the background.
2. Metrics are collected from various system components:
   a. Frontend metrics:
      - Page load times
      - User interaction response times
      - Browser error rates
   b. Backend metrics:
      - API response times
      - Request throughput (requests per minute)
      - Error rates (4xx, 5xx)
      - Database query times
   c. Infrastructure metrics:
      - CPU usage percentage
      - Memory usage (RAM)
      - Disk I/O and space
      - Network bandwidth
   d. External service metrics:
      - DeepSeek API response times
      - Weather API response times
      - API success/failure rates
3. The monitoring system aggregates the collected metrics:
   a. Calculates averages, percentiles (p50, p95, p99)
   b. Computes rates (requests per second, errors per minute)
   c. Tracks trends over time (last hour, day, week)
   d. Correlates related metrics
4. The development team accesses the monitoring dashboard.
5. The system displays the performance overview:
   a. Key metrics at a glance (health score, uptime)
   b. Real-time graphs of critical metrics
   c. Active alerts (if any)
6. The team can select specific time ranges to analyze:
   a. Last 15 minutes
   b. Last hour
   c. Last 24 hours
   d. Last 7 days
   e. Custom date range
7. The dashboard updates to show the selected time period.
8. The team drills down into specific metric categories:
   a. Application Performance:
      - API endpoint response times
      - Slowest endpoints list
      - Error breakdown by status code
   b. Database Performance:
      - Query execution times
      - Connection pool usage
      - Slow query log
   c. Infrastructure:
      - Server resource usage
      - Process list
      - System logs
   d. External Services:
      - DeepSeek API performance
      - Weather API performance
      - API usage and costs
9. The team identifies any performance issues:
   a. Slow API endpoints
   b. High error rates
   c. Resource saturation (CPU, memory)
   d. External service degradation
10. The team investigates issues:
    a. Examines detailed metrics around the issue time
    b. Looks at correlated metrics to find root cause
    c. Reviews logs for error details
    d. Checks if issue is isolated or systemic
11. The team implements optimizations or fixes:
    a. Database query optimization
    b. Code performance improvements
    c. Caching strategy adjustments
    d. Infrastructure scaling
12. The team verifies improvements:
    a. Monitors metrics after changes
    b. Confirms performance improved
    c. Checks for regressions in other areas
13. The team sets or adjusts alert thresholds:
    a. Defines what's considered "normal" performance
    b. Sets warning and critical thresholds
    c. Configures notification channels (email, Slack)
14. The monitoring system continues collecting data in the background.
15. The use case is ongoing as long as the system is running.

### Alternative Streams

**Alert triggered**
If metrics exceed configured thresholds at any time:
1. The monitoring system detects the threshold breach.
2. The system creates an alert entry with:
   a. Metric name and current value
   b. Threshold that was exceeded
   c. Time of the event
   d. Severity level (Warning, Critical)
3. The system sends notifications:
   a. Emails to on-call developers
   b. Slack/Teams alerts
   c. Dashboard banner
4. The development team is notified of the issue.
5. The team acknowledges the alert.
6. The team investigates and resolves (steps 10-12).
7. The team closes the alert once resolved.
8. The use case continues monitoring.

**Scheduled performance report**
The system can generate periodic reports:
1. A scheduled job runs daily/weekly/monthly.
2. The system aggregates metrics for the period.
3. The system generates a performance report:
   a. Summary of key metrics
   b. Trends and comparisons to previous periods
   c. Any issues identified
   d. Recommendations for improvements
4. The report is saved and distributed.
5. The team reviews the report in a meeting.
6. Action items are assigned for any needed work.

**Performance benchmarking**
The team can run benchmark tests:
1. The team configures a load test scenario.
2. The system simulates high traffic (many concurrent users).
3. The monitoring system collects metrics under load.
4. The system identifies breaking points and bottlenecks.
5. A benchmark report is generated.
6. The team uses results to plan optimizations.

**Metric export**
The team can export metrics data:
1. The team selects metrics and time range.
2. The team chooses export format (CSV, JSON, PNG chart).
3. The system generates and downloads the export.
4. The exported data can be used for:
   - Further analysis in spreadsheets
   - Presentations and reports
   - Sharing with stakeholders

**Historical comparison**
The team can compare current and past performance:
1. The team selects two time periods to compare.
2. The system displays metrics side by side.
3. The team identifies improvements or regressions.
4. Correlations between changes and performance can be seen.

**Custom dashboard**
The team can create custom views:
1. The team selects which metrics to display.
2. The team arranges the layout.
3. The custom dashboard is saved for future use.
4. Different team members can have different views.

### Business Rules
- Metrics are collected at 1-minute intervals for real-time data.
- Historical data is retained for 90 days.
- Alert thresholds are configurable per metric.
- Critical alerts require immediate attention.
- Performance reports are generated monthly.
- All optimizations are A/B tested when possible.
- Benchmark tests are run before major releases.
- Performance SLAs are defined and monitored.
- Logs are correlated with metrics for debugging.
- Infrastructure auto-scaling can be triggered by metrics.

### Preconditions
- Monitoring agents are installed on all servers.
- Application instrumentation is in place.
- Metrics database is available and accessible.
- Alerting channels are configured.

### Postconditions
- Performance data is continuously collected and stored.
- The development team has visibility into system health.
- Alerts are sent when issues occur.
- Performance trends are tracked over time.
- Optimizations can be verified through metrics.
- The system is maintained at acceptable performance levels.

---

## Business Use Case Relationships Summary

| Business Use Case | Related BUCs | Relationship Type |
|------------------|--------------|------------------|
| Register & Login (BUC1) | All other BUCs | Precondition |
| Manage Profile (BUC2) | Register & Login (BUC1) | Depends on |
| Browse Attractions (BUC3) | Register & Login (BUC1) | Depends on |
| Plan Trip (BUC4) | Browse Attractions (BUC3), Weather Check (BUC6) | Includes |
| AI Assistance (BUC5) | API Management (BUC8) | Uses |
| Weather Check (BUC6) | API Management (BUC8) | Uses |
| System Administration (BUC7) | Register & Login (BUC1) | Depends on |
| API Management (BUC8) | Performance Monitoring (BUC9) | Monitored by |
| Performance Monitoring (BUC9) | All BUCs | Monitors |

---

## Document History

| Version | Date | Author | Changes |
|---------|------|--------|---------|
| 1.0 | 2026-02-24 | AI Assistant | Initial creation of all business use case descriptions |
