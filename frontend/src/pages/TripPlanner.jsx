import { useState, useEffect } from 'react'
import { Card, Button, Typography, Input, Select, Space, List, Checkbox, Divider, message, Steps } from 'antd'
import { PlusOutlined, SaveOutlined, ThunderboltOutlined } from '@ant-design/icons'
import { useAuth } from '../context/AuthContext'
import { fetchAttractions, saveTrip, sendChatMessage } from '../services/api'

const { Title, Text } = Typography
const { TextArea } = Input
const { Option } = Select
const { Step } = Steps

export default function TripPlanner() {
  const { user } = useAuth()
  const [tripName, setTripName] = useState('')
  const [destination, setDestination] = useState('Beijing')
  const [days, setDays] = useState(3)
  const [selectedAttractions, setSelectedAttractions] = useState([])
  const [notes, setNotes] = useState('')
  const [allAttractions, setAllAttractions] = useState([])
  const [availableAttractions, setAvailableAttractions] = useState([])
  const [loading, setLoading] = useState(false)
  const [generatedPlan, setGeneratedPlan] = useState(null)
  const [generating, setGenerating] = useState(false)
  const [sessionId, setSessionId] = useState(null)

  useEffect(() => {
    loadAttractions()
  }, [])

  useEffect(() => {
    filterAttractionsByCity()
  }, [destination, allAttractions])

  const loadAttractions = async () => {
    setLoading(true)
    try {
      const data = await fetchAttractions()
      setAllAttractions(data)
    } catch (error) {
      console.error('Failed to load attractions:', error)
    } finally {
      setLoading(false)
    }
  }

  const filterAttractionsByCity = () => {
    const filtered = allAttractions.filter(a => a.city === destination)
    setAvailableAttractions(filtered)
    setSelectedAttractions(prev => {
      return prev.filter(id => filtered.some(a => a.id === id))
    })
  }

  const toggleAttraction = (id) => {
    setSelectedAttractions(prev => 
      prev.includes(id) ? prev.filter(a => a !== id) : [...prev, id]
    )
  }

  const generateRecommendedPlan = async () => {
    if (!user) {
      message.warning('Please log in first')
      return
    }
    setGenerating(true)
    try {
      const selectedAttractionNames = availableAttractions
        .filter(a => selectedAttractions.includes(a.id))
        .map(a => a.name)
      
      const prompt = `Please plan a ${days}-day trip to ${destination},` +
        (selectedAttractionNames.length > 0 
          ? ` I want to visit these attractions: ${selectedAttractionNames.join(', ')}.` 
          : ' Please recommend some popular attractions.') +
        ' Please provide detailed daily itinerary, including attractions, activities, and notes for each day.'
      
      const response = await sendChatMessage(prompt, sessionId, user?.id)
      if (!sessionId && response.session_id) {
        setSessionId(response.session_id)
      }
      setGeneratedPlan(response)
      message.success('Trip recommendation generated successfully!')
    } catch (error) {
      console.error('Failed to generate plan:', error)
      message.error('Failed to generate recommendation, please try again')
    } finally {
      setGenerating(false)
    }
  }

  const handleSaveTrip = async () => {
    if (!user) {
      message.warning('Please log in first')
      return
    }
    if (!tripName) {
      message.error('Please enter trip name')
      return
    }
    
    setLoading(true)
    try {
      const selectedAttractionNames = availableAttractions
        .filter(a => selectedAttractions.includes(a.id))
        .map(a => a.name)
      
      const fullNotes = notes + 
        (selectedAttractionNames.length > 0 ? `\n\nSelected attractions: ${selectedAttractionNames.join(', ')}` : '') +
        (generatedPlan ? `\n\nAI recommendation: ${generatedPlan.response}` : '')
      
      await saveTrip({
        user_id: user.id,
        name: tripName,
        destination: destination,
        days: days,
        notes: fullNotes
      })
      
      message.success('Trip saved successfully!')
      setTripName('')
      setSelectedAttractions([])
      setNotes('')
      setGeneratedPlan(null)
    } catch (error) {
      console.error('Failed to save trip:', error)
      message.error('Failed to save trip, please try again')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="trip-planner">
      <Title level={2}>AI Trip Planning Assistant</Title>

      <Space direction="vertical" size="large" style={{ width: '100%' }}>
        <Card title="Basic Information">
          <Space direction="vertical" style={{ width: '100%' }}>
            <Input
              placeholder="Trip name"
              value={tripName}
              onChange={(e) => setTripName(e.target.value)}
              prefix="📅"
              style={{ width: '100%' }}
            />
            <Space wrap>
              <Select
                value={destination}
                onChange={setDestination}
                placeholder="Select destination"
                style={{ width: 200 }}
              >
                <Option value="Beijing">Beijing</Option>
                <Option value="Shanghai">Shanghai</Option>
                <Option value="Hangzhou">Hangzhou</Option>
                <Option value="Chengdu">Chengdu</Option>
              </Select>
              <Select
                value={days}
                onChange={setDays}
                placeholder="Days"
                style={{ width: 120 }}
              >
                {[1, 2, 3, 4, 5, 6, 7].map(d => (
                  <Option key={d} value={d}>{d} days</Option>
                ))}
              </Select>
            </Space>
          </Space>
        </Card>

        <Card title="Select Attractions (Optional)">
          <List
            dataSource={availableAttractions}
            renderItem={(attraction) => (
              <List.Item
                actions={[
                  <Checkbox
                    checked={selectedAttractions.includes(attraction.id)}
                    onChange={() => toggleAttraction(attraction.id)}
                  />
                ]}
              >
                <List.Item.Meta
                  title={attraction.name}
                  description={<Text type="secondary">{attraction.category} · {attraction.rating} stars</Text>}
                />
              </List.Item>
            )}
          />
        </Card>

        <Card title="Trip Notes">
          <TextArea
            rows={4}
            placeholder="Add trip notes..."
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
          />
        </Card>

        <Card 
          title="AI Smart Recommendation" 
          extra={
            <Button 
              type="primary" 
              icon={<ThunderboltOutlined />}
              onClick={generateRecommendedPlan}
              loading={generating}
            >
              Generate Recommended Route
            </Button>
          }
        >
          {generatedPlan ? (
            <div style={{ background: '#f0f5ff', padding: '16px', borderRadius: '8px' }}>
              <Text strong style={{ display: 'block', marginBottom: '8px' }}>
                🤖 AI Recommendation:
              </Text>
              <Text>{generatedPlan.response}</Text>
            </div>
          ) : (
            <Text type="secondary">Click "Generate Recommended Route" and AI will intelligently plan your trip based on your selections</Text>
          )}
        </Card>

        <Card>
          <Space>
            <Button 
              type="primary" 
              size="large" 
              icon={<SaveOutlined />}
              onClick={handleSaveTrip}
              loading={loading}
            >
              Save Trip
            </Button>
          </Space>
        </Card>
      </Space>
    </div>
  )
}
