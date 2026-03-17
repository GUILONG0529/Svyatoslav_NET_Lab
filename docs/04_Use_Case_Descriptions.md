# AI-Driven Travel Planning Website - Use Case Descriptions

---

## Use Case 1: User Authentication

**Use Case ID:** UC1  
**Use Case Name:** User Authentication  
**Actors:** Traveler, System Admin

### Short Description
This use case describes how a user registers for a new account or logs into the AI-driven travel planning system.

### Main Stream of Events
This use case starts when the user wants to access the travel planning system.

1. The system displays the login/register page.
2. The user chooses to either login or register.
3. If registering:
   a. The system prompts for username, password, email, and optional information.
   b. The user enters the required information.
   c. The system validates the input data.
   d. The system checks username availability.
   e. The system creates the user account.
   f. The system automatically logs the user in.
4. If logging in:
   a. The system prompts for a username and password.
   b. The user enters a username and password.
   c. The system checks the username and password.
   d. The system grants access to the system.
5. The system redirects the user to the homepage.

### Alternative Streams

**Incorrect username/password**
If, during the execution of the Main Thread (login path), it is discovered that the user has entered an incorrect username and/or password, the system displays an error message: "Invalid username or password. Please try again." The user can return to the beginning of the Main Thread or choose not to log in, which ends the use case.

**Username already exists**
If, during the execution of the Main Thread (registration path), it is discovered that the chosen username already exists, the system displays an error message: "Username already taken. Please choose another." The user can enter a different username or choose not to register, which ends the use case.

**Invalid input data**
If, during the execution of the Main Thread, the user enters invalid data (e.g., invalid email format, password too short), the system displays specific validation error messages. The user can correct the input and continue or cancel, which ends the use case.

### Preconditions
- The system is operational and accessible via a web browser.

### Postconditions
- If the use case is successful (login or registration), the user is logged in and redirected to the homepage.
- If registration was successful, a new user account is created in the database.
- If the use case is unsuccessful, the system state does not change.

---

## Use Case 2: Explore Attractions

**Use Case ID:** UC2  
**Use Case Name:** Explore Attractions  
**Actors:** Traveler

### Short Description
This use case allows a user to browse, search, filter, and view detailed information about tourist attractions in various cities.

### Main Stream of Events
This use case starts when the user wants to explore tourist attractions.

1. The user navigates to the Attractions page.
2. The system loads and displays the list of attractions.
3. The user can filter attractions by selecting a city from the dropdown menu.
4. The system updates the attraction list based on the selected filter.
5. The user clicks on an attraction card to view details.
6. The system retrieves the attraction data from the database.
7. The system displays the attraction details including:
   - Name and description
   - Location on an interactive map
   - Images
   - Visitor information (opening hours, ticket price, etc.)
   - Current weather information
8. The user can return to the attraction list or add the attraction to a trip plan.

### Alternative Streams

**No attractions found**
If no attractions match the selected filter criteria, the system displays a message: "No attractions found for this city. Please try another city or clear the filter." The user can select a different city or clear the filter.

**Attraction data unavailable**
If the system cannot retrieve attraction data due to a database error, the system displays an error message: "Unable to load attraction information. Please try again later." The use case ends.

**Weather data unavailable**
If weather data cannot be retrieved for the attraction's location, the system displays the attraction details without weather information and shows a message: "Weather information temporarily unavailable." The use case continues with the available information.

### Preconditions
- The user is logged in to the system.
- Attraction master data is available in the database.

### Postconditions
- If successful, the user has viewed attraction information.
- The user may choose to add the attraction to a trip plan (see Use Case 3).
- The system state remains unchanged otherwise.

---

## Use Case 3: Plan Trip

**Use Case ID:** UC3  
**Use Case Name:** Plan Trip  
**Actors:** Traveler, Development Team

### Short Description
This use case allows a user to create, edit, save, and manage personalized trip itineraries with AI-generated recommendations.

### Main Stream of Events
This use case starts when the user wants to plan a new trip.

1. The user navigates to the Trip Planner page.
2. The system displays the trip plan creation form.
3. The user enters the trip name (required).
4. The user selects a destination city from the dropdown.
5. The user sets the trip duration in days (1-30 days).
6. The user may add optional notes or preferences.
7. The user clicks "Generate AI Itinerary".
8. The system fetches attraction data for the selected destination.
9. The system fetches weather data for the destination.
10. The system calls the AI service to generate the itinerary.
11. The system processes the AI response and formats the itinerary.
12. The system displays the itinerary preview with:
    - Daily activities
    - Attraction recommendations
    - Weather information for each day
13. The user reviews the generated itinerary.
14. If satisfied, the user clicks "Save Trip Plan".
15. The system validates the trip data.
16. The system saves the trip plan to the database.
17. The system displays a confirmation message: "Trip plan saved successfully!"
18. The system redirects the user to the saved trips list.

### Alternative Streams

**User not satisfied with itinerary**
If the user is not satisfied with the generated itinerary after step 13, they can click "Adjust Itinerary". The system allows the user to:
- Manually adjust daily activities
- Reorder attractions
- Add or remove attractions
After adjustments, the user can return to reviewing (step 13) or save the modified plan.

**AI service unavailable**
If the AI service is unavailable during step 10, the system displays an error message: "AI service temporarily unavailable. Please try again later." The user can try again later or cancel, which ends the use case.

**Trip name missing**
If the user attempts to generate or save an itinerary without entering a trip name, the system displays an error: "Please enter a trip name." The use case returns to step 3.

**Trip duration invalid**
If the user enters a trip duration outside the 1-30 day range, the system displays an error: "Trip duration must be between 1 and 30 days." The use case returns to step 5.

**User cancels**
At any point, the user can click "Cancel" or navigate away, which ends the use case without saving any changes.

### Preconditions
- The user is logged in to the system.
- Attraction data is available for the selected destination.
- AI service is configured and available.

### Postconditions
- If successful, a new trip plan is saved in the database.
- The user can view and manage their saved trips.
- If unsuccessful or canceled, the system state does not change.

---

## Use Case 4: AI Assistant

**Use Case ID:** UC4  
**Use Case Name:** AI Assistant  
**Actors:** Traveler, Development Team, External APIs

### Short Description
This use case allows a user to interact with an AI travel assistant to get recommendations, ask questions, and receive personalized travel advice.

### Main Stream of Events
This use case starts when the user wants to chat with the AI travel assistant.

1. The user opens the AI Assistant chat interface.
2. The system loads the chat history (if any).
3. The system displays a welcome message.
4. The user enters a travel-related question or request.
5. The system records the user message to the chat history.
6. The system analyzes the user intent using NLP.
7. The system determines the response strategy.
8. The system checks if local rules can handle the query.
9. If external AI is needed:
   a. The system builds the API request with context.
   b. The system calls the DeepSeek API.
   c. The system receives and parses the API response.
10. The system processes and formats the response.
11. The system displays the AI response in the chat interface.
12. The system updates and saves the chat history.
13. The system waits for the next user input.
14. Steps 4-13 repeat as needed.
15. The user closes the chat interface or navigates away, ending the use case.

### Alternative Streams

**DeepSeek API unavailable**
If the DeepSeek API call fails or times out during step 9b-9c, the system uses a fallback response mechanism. The system checks for predefined responses based on keywords and provides a helpful fallback response. The use case continues with the fallback response.

**NLP intent not recognized**
If the NLP service cannot recognize the user's intent during step 6, the system prompts the user: "I'm not sure I understand. Could you rephrase your question or ask about attractions, trip planning, weather, or travel recommendations?" The use case returns to step 4.

**Chat history not available**
If chat history cannot be loaded during step 2, the system starts a fresh conversation without history and displays the welcome message. The use case continues normally.

**User provides feedback**
After step 11, the user may click "Helpful" or "Not Helpful" to rate the AI response. The system records this feedback for quality improvement. The use case continues.

### Preconditions
- The user is logged in to the system.
- The AI service is configured with API credentials.

### Postconditions
- The chat session is recorded and saved to the database.
- API usage statistics are updated.
- If feedback was provided, it is stored for quality monitoring.
- The user may have received travel recommendations or information.

---

## Use Case 5: Weather Information

**Use Case ID:** UC5  
**Use Case Name:** Weather Information  
**Actors:** Traveler, External APIs

### Short Description
This use case allows a user to check current weather conditions and 7-day forecasts for travel destinations.

### Main Stream of Events
This use case starts when the user wants to check weather information.

1. The user navigates to a page with weather functionality or requests weather for a specific city.
2. The system receives the weather query and extracts the city name.
3. The system checks the weather cache for recent data.
4. If valid cached data exists (less than 30 minutes old):
   a. The system retrieves the cached weather data.
5. If no valid cached data exists:
   a. The system calls the external weather API.
   b. The system parses the API response.
   c. The system translates wind directions to English.
   d. The system stores the weather data in the cache.
6. The system formats the weather data for display.
7. The system displays the current weather information:
   - Temperature
   - Weather condition (sunny, cloudy, etc.)
   - Humidity
   - Wind speed and direction
   - Pressure
   - Visibility
8. The system displays the 7-day weather forecast.
9. The weather card is updated with the latest information.

### Alternative Streams

**Weather API unavailable**
If the external weather API is unavailable during step 5a, the system displays a message: "Weather service temporarily unavailable. Please try again later." The use case ends without displaying weather information.

**City not found**
If the weather API cannot find the requested city during step 5a-5b, the system displays an error: "City not found. Please check the spelling or try a different city name." The user can try another city or cancel, ending the use case.

**Cache error**
If there is an error reading from or writing to the cache, the system proceeds by calling the API directly (if not already done) and displays the weather data without using the cache. A warning is logged, but the use case continues.

**Invalid cache data**
If cached data is found but is corrupted or invalid, the system discards the cached data and proceeds to call the API (step 5a). The use case continues normally.

### Preconditions
- The weather API is configured with valid credentials.
- The city name is provided or can be determined.

### Postconditions
- Weather data is displayed to the user.
- If the API was called, the cache is updated with fresh weather data.
- If unsuccessful, the user is notified but the system state remains unchanged.

---

## Use Case 6: System Management

**Use Case ID:** UC6  
**Use Case Name:** System Management  
**Actors:** System Admin

### Short Description
This use case allows system administrators to manage user accounts, monitor system health, and configure system settings.

### Main Stream of Events
This use case starts when a system administrator wants to perform management tasks.

1. The system administrator logs in with admin credentials.
2. The system verifies admin privileges.
3. The system displays the admin dashboard.
4. The administrator selects a management function:
   a. User Management
   b. System Configuration
   c. Performance Monitoring
   d. Log Viewing
5. If User Management is selected:
   a. The system displays the user list.
   b. The administrator can view user details, suspend accounts, or reset passwords.
   c. The system updates the user status in the database.
6. If System Configuration is selected:
   a. The system displays configuration options.
   b. The administrator modifies settings (API keys, cache duration, etc.).
   c. The system saves the updated configuration.
7. If Performance Monitoring is selected:
   a. The system displays system metrics (CPU, memory, API usage).
   b. The administrator reviews the performance data.
8. If Log Viewing is selected:
   a. The system displays user operation logs.
   b. The administrator can filter and search logs.
9. The administrator can switch between functions or log out.
10. The administrator logs out, ending the use case.

### Alternative Streams

**Insufficient privileges**
If the user attempting to access admin functions does not have admin privileges during step 2, the system displays an error: "Access denied. Administrator privileges required." The use case ends.

**Configuration save fails**
If saving configuration changes fails during step 6c, the system displays an error: "Failed to save configuration. Please try again." The administrator can retry or cancel, returning to step 4.

**User action confirmation**
Before performing critical actions (suspending accounts, resetting passwords), the system prompts for confirmation: "Are you sure you want to perform this action?" If confirmed, the action proceeds. If canceled, the use case returns to the previous state.

### Preconditions
- The administrator has valid admin credentials.
- The system is operational.

### Postconditions
- If changes were made, the system configuration or user accounts are updated.
- Admin actions are logged in the system.
- The administrator is logged out if the use case completed normally.

---

## Use Case 7: API Integration

**Use Case ID:** UC7  
**Use Case Name:** API Integration  
**Actors:** Development Team, External APIs

### Short Description
This use case describes how the system integrates with external APIs (DeepSeek for AI, weather service for weather data) to provide enhanced functionality.

### Main Stream of Events
This use case starts when the system needs to call an external API service.

1. The system receives a request requiring external API integration.
2. The system identifies which API to call (DeepSeek or Weather API).
3. The system retrieves the API credentials from configuration.
4. The system builds the API request with:
   - Required headers (authentication, content type)
   - Request payload (query parameters or JSON body)
5. The system sends the request to the external API endpoint.
6. The system waits for the API response (with timeout).
7. The system receives the API response.
8. The system validates the response status.
9. The system parses the response data (JSON format).
10. The system processes the data as needed (translation, formatting).
11. The system returns the processed data to the calling function.
12. The system logs the API call for statistics and monitoring.

### Alternative Streams

**API timeout**
If the external API does not respond within the timeout period (30 seconds) during step 6, the system aborts the request and logs a timeout error. For DeepSeek API, the system uses a fallback response. For Weather API, the system attempts to use cached data if available.

**API authentication error**
If the API returns an authentication error (invalid API key) during step 8, the system logs the error and displays: "API configuration error. Please contact support." The use case ends with an error state.

**API rate limit exceeded**
If the API returns a rate limit error during step 8, the system logs the error and implements a retry mechanism with exponential backoff or uses cached/fallback data. The use case may retry or end gracefully.

**Invalid API response**
If the API returns data in an unexpected format or invalid JSON during step 9, the system logs a parsing error and uses fallback/cached data if available. The use case continues with alternative data or ends with an error.

**Network error**
If a network error occurs while sending the request or receiving the response, the system logs the error and attempts to use cached data or fallback responses. The use case may continue with alternative data or notify the user of the issue.

### Preconditions
- API credentials are properly configured in the system.
- Network connectivity to external APIs is available.

### Postconditions
- The requested data is retrieved and processed successfully, or
- An error is logged and fallback mechanisms are activated, or
- The user is notified of the issue if data cannot be retrieved.
- All API calls are logged for monitoring and statistics.

---

## Use Case Relationships Summary

| Use Case | Related Use Cases | Relationship Type |
|----------|-------------------|------------------|
| User Authentication (UC1) | All other use cases | Precondition |
| Explore Attractions (UC2) | Plan Trip (UC3) | Includes |
| Plan Trip (UC3) | Explore Attractions (UC2) | Includes |
| Plan Trip (UC3) | Weather Information (UC5) | Includes |
| AI Assistant (UC4) | API Integration (UC7) | Uses |
| Weather Information (UC5) | API Integration (UC7) | Uses |
| System Management (UC6) | User Authentication (UC1) | Includes |

---
