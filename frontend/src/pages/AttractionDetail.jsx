import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { Card, Button, Typography, Tag, Row, Col, Space, Divider, List } from 'antd'
import { ArrowLeftOutlined, CalendarOutlined, EnvironmentOutlined, StarOutlined } from '@ant-design/icons'
import { fetchAttractions } from '../services/api'
import MapComponent from '../components/MapComponent'
import WeatherCard from '../components/WeatherCard'
import { images } from '../assets/images'

const { Title, Paragraph, Text } = Typography

function getAttractionImage(attractionId) {
  return images.attractions[attractionId] || null
}

export default function AttractionDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [attraction, setAttraction] = useState(null)
  const [nearbyAttractions, setNearbyAttractions] = useState([])
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    loadAttraction()
  }, [id])

  const loadAttraction = async () => {
    setLoading(true)
    try {
      const data = await fetchAttractions()
      const found = data.find(a => a.id === parseInt(id))
      setAttraction(found)
      
      const nearby = data
        .filter(a => a.id !== parseInt(id))
        .slice(0, 3)
      setNearbyAttractions(nearby)
    } catch (error) {
      console.error('Failed to load attraction:', error)
    } finally {
      setLoading(false)
    }
  }

  if (loading) return <div style={{ padding: '48px', textAlign: 'center' }}>Loading...</div>
  if (!attraction) return <div style={{ padding: '48px', textAlign: 'center' }}>Attraction not found</div>

  const imgSrc = getAttractionImage(attraction.id)

  return (
    <div className="attraction-detail">
      <Button 
        type="text" 
        icon={<ArrowLeftOutlined />} 
        onClick={() => navigate(-1)}
        style={{ marginBottom: '24px' }}
      >
        Back
      </Button>

      <Row gutter={[32, 32]}>
        <Col xs={24} md={14}>
          <Card
            cover={
              imgSrc ? (
                <img 
                  alt={attraction.name} 
                  src={imgSrc}
                  style={{ height: '400px', objectFit: 'cover' }}
                />
              ) : (
                <div style={{ 
                  height: '400px', 
                  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '120px'
                }}>
                  🏛️
                </div>
              )
            }
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
              <Title level={2} style={{ margin: 0 }}>{attraction.name}</Title>
              <Tag color="blue" style={{ fontSize: '16px', padding: '4px 12px' }}>
                {attraction.category}
              </Tag>
            </div>

            <Space style={{ marginBottom: '24px' }}>
              <Text strong><StarOutlined style={{ color: '#faad14' }} /> {attraction.rating}</Text>
              <Text><EnvironmentOutlined /> {attraction.address}</Text>
              <Text><CalendarOutlined /> {attraction.opening_time}</Text>
            </Space>

            <Divider />

            <Title level={4}>Attraction Introduction</Title>
            <Paragraph style={{ fontSize: '16px', lineHeight: '1.8' }}>
              {attraction.description}
            </Paragraph>

            <Divider />

            <Title level={4}>Ticket Information</Title>
            <Card className="ticket-info" style={{ marginBottom: '24px' }}>
              <div className="ticket-section">
                <h5 style={{ marginBottom: '12px' }}>Ticket Prices</h5>
                <Row gutter={16}>
                  <Col xs={24} sm={12}>
                    <div className="ticket-item">
                      <Text strong>Standard Ticket:</Text> ¥{attraction.ticket_price?.standard || 100}
                    </div>
                    <div className="ticket-item">
                      <Text strong>Student Ticket:</Text> ¥{attraction.ticket_price?.student || 50}
                    </div>
                    <div className="ticket-item">
                      <Text strong>Senior Ticket:</Text> ¥{attraction.ticket_price?.senior || 50}
                    </div>
                  </Col>
                  <Col xs={24} sm={12}>
                    <div className="ticket-item">
                      <Text strong>Child Ticket:</Text> ¥{attraction.ticket_price?.child || 30}
                    </div>
                    <div className="ticket-item">
                      <Text strong>Disabled Ticket:</Text> ¥{attraction.ticket_price?.disabled || 0}
                    </div>
                  </Col>
                </Row>
              </div>

              <Divider style={{ margin: '16px 0' }} />

              <div className="ticket-section">
                <h5 style={{ marginBottom: '12px' }}>Booking Channels</h5>
                <div className="booking-channel">
                  <Text strong>Online:</Text>
                  <p>Official website: {attraction.booking_website ? (
                    <a href={attraction.booking_website} target="_blank" rel="noopener noreferrer" style={{ color: '#1890ff' }}>{attraction.booking_website}</a>
                  ) : (
                    <span style={{ color: '#888' }}>No official website available</span>
                  )}</p>
                  <p>Third-party platforms: Ctrip, Fliggy, Meituan</p>
                </div>
                <div className="booking-channel">
                  <Text strong>Offline:</Text>
                  <p>On-site ticket office</p>
                  <p>Authorized ticket agents</p>
                </div>
              </div>

              <Divider style={{ margin: '16px 0' }} />

              <div className="ticket-section">
                <h5 style={{ marginBottom: '12px' }}>Opening & Booking Hours</h5>
                <div className="time-info">
                  <Text strong>Opening Hours:</Text> {attraction.opening_time || '9:00 - 17:00'}
                </div>
                <div className="time-info">
                  <Text strong>Booking Time:</Text> 8:00 - 16:00 daily
                </div>
              </div>

              <Divider style={{ margin: '16px 0' }} />

              <div className="ticket-section">
                <h5 style={{ marginBottom: '12px' }}>Special Notes</h5>
                <List
                  size="small"
                  dataSource={[
                    'Valid ID required for ticket purchase',
                    'Advance booking recommended during peak season',
                    'Children under 1.2m enter for free',
                    'Senior citizens aged 65+ need to show ID for discount',
                    'Student tickets require valid student ID'
                  ]}
                  renderItem={(item, index) => (
                    <List.Item key={index}>
                      <span style={{ marginRight: '8px' }}>•</span>{item}
                    </List.Item>
                  )}
                />
              </div>
            </Card>
          </Card>
        </Col>

        <Col xs={24} md={10}>
          <Card title="Location Information" style={{ marginBottom: '24px' }}>
            <MapComponent 
              lat={attraction.coordinates.lat} 
              lng={attraction.coordinates.lng} 
              name={attraction.name}
              height="300px"
            />
            <Paragraph style={{ marginTop: '16px' }}>
              <Text strong>Longitude:</Text> {attraction.coordinates.lng}<br />
              <Text strong>Latitude:</Text> {attraction.coordinates.lat}
            </Paragraph>
          </Card>

          <WeatherCard defaultCity={attraction.city || 'Beijing'} />

          <Card title="Nearby Attractions" style={{ marginTop: '24px' }}>
            <List
              dataSource={nearbyAttractions}
              renderItem={(item) => (
                <List.Item
                  style={{ cursor: 'pointer' }}
                  onClick={() => navigate(`/attractions/${item.id}`)}
                >
                  <List.Item.Meta
                    avatar={<EnvironmentOutlined />}
                    title={item.name}
                    description={`${item.category} · ${item.rating} stars`}
                  />
                </List.Item>
              )}
            />
          </Card>
        </Col>
      </Row>
    </div>
  )
}
