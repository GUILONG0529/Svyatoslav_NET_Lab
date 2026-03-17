const API_BASE = '/api'

export async function fetchAttractions() {
  const response = await fetch(`${API_BASE}/attractions`)
  if (!response.ok) throw new Error('Failed to fetch attractions')
  return response.json()
}

export async function fetchWeather(city) {
  const response = await fetch(`${API_BASE}/weather?city=${encodeURIComponent(city)}`)
  if (!response.ok) throw new Error('Failed to fetch weather')
  return response.json()
}

export async function sendChatMessage(message, sessionId = null, userId = null) {
  const url = `${API_BASE}/chat`
  const payload = { message, session_id: sessionId, user_id: userId }
  
  console.log('[API] sendChatMessage 请求:', { url, payload })
  
  try {
    const response = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    })
    
    console.log('[API] sendChatMessage 响应状态:', response.status, response.statusText)
    
    if (!response.ok) {
      const errorText = await response.text()
      console.error('[API] sendChatMessage 错误响应:', errorText)
      throw new Error(`Failed to send message: ${response.status}`)
    }
    
    const result = await response.json()
    console.log('[API] sendChatMessage 响应数据:', result)
    return result
  } catch (error) {
    console.error('[API] sendChatMessage 异常:', error)
    throw error
  }
}

export async function clearChatHistory(sessionId) {
  const response = await fetch(`${API_BASE}/chat/clear`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ session_id: sessionId })
  })
  if (!response.ok) throw new Error('Failed to clear history')
  return response.json()
}

export async function login(username, password) {
  const response = await fetch(`${API_BASE}/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ username, password })
  })
  if (!response.ok) throw new Error('Login failed')
  return response.json()
}

export async function register(username, password) {
  const response = await fetch(`${API_BASE}/register`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ username, password })
  })
  if (!response.ok) throw new Error('Registration failed')
  return response.json()
}

export async function saveTrip(tripData) {
  const response = await fetch(`${API_BASE}/trips`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(tripData)
  })
  if (!response.ok) throw new Error('Failed to save trip')
  return response.json()
}

export async function fetchTrips(userId) {
  const response = await fetch(`${API_BASE}/trips?user_id=${userId}`)
  if (!response.ok) throw new Error('Failed to fetch trips')
  return response.json()
}

export async function fetchUserProfile(userId) {
  const response = await fetch(`${API_BASE}/users/${userId}`)
  if (!response.ok) throw new Error('Failed to fetch user profile')
  return response.json()
}

export async function updateUserProfile(userId, profileData) {
  const response = await fetch(`${API_BASE}/users/${userId}/profile`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(profileData)
  })
  if (!response.ok) {
    const error = await response.json()
    throw new Error(error.error || 'Failed to update profile')
  }
  return response.json()
}

export async function changeUserPassword(userId, currentPassword, newPassword) {
  const response = await fetch(`${API_BASE}/users/${userId}/password`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ current_password: currentPassword, new_password: newPassword })
  })
  if (!response.ok) {
    const error = await response.json()
    throw new Error(error.error || 'Failed to change password')
  }
  return response.json()
}

export async function fetchPrivacySettings(userId) {
  const response = await fetch(`${API_BASE}/users/${userId}/privacy`)
  if (!response.ok) throw new Error('Failed to fetch privacy settings')
  return response.json()
}

export async function updatePrivacySettings(userId, settings) {
  const response = await fetch(`${API_BASE}/users/${userId}/privacy`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(settings)
  })
  if (!response.ok) {
    const error = await response.json()
    throw new Error(error.error || 'Failed to update privacy settings')
  }
  return response.json()
}

export async function uploadAvatar(userId, file) {
  const formData = new FormData()
  formData.append('avatar', file)
  
  const response = await fetch(`${API_BASE}/users/${userId}/avatar`, {
    method: 'POST',
    body: formData
  })
  
  if (!response.ok) {
    const error = await response.json()
    throw new Error(error.error || 'Failed to upload avatar')
  }
  return response.json()
}
