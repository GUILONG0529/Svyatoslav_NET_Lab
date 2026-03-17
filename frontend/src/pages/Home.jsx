import { useState, useEffect } from 'react'
import { Button, Card, Typography, Space, Row, Col } from 'antd'
import { useNavigate } from 'react-router-dom'
import { fetchAttractions } from '../services/api'
import { images } from '../assets/images'
import WeatherCard from '../components/WeatherCard'

const { Title, Paragraph } = Typography

function getAttractionImage(attractionId) {
  return images.attractions[attractionId] || null
}

function getHeroBackground() {
  return images.heroBackground || null
}

export default function Home() {
  const navigate = useNavigate()
  const [attractions, setAttractions] = useState([])
  const [loading, setLoading] = useState(false)
  const heroBg = getHeroBackground()

  useEffect(() => {
    loadAttractions()
  }, [])

  const loadAttractions = async () => {
    setLoading(true)
    try {
      const data = await fetchAttractions()
      setAttractions(data)
    } catch (error) {
      console.error('Failed to load attractions:', error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="home-page">
      <div 
        className="hero-section" 
        style={heroBg ? {
          backgroundImage: `url(${heroBg})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat'
        } : {}}
      >
        <Title level={1}>🧭 AI Travel Assistant</Title>
        <Paragraph className="hero-description">
          Smartly plan your travel routes, discover amazing attractions, and enjoy the perfect journey
        </Paragraph>
        <Space size="large">
          <Button type="primary" size="large" onClick={() => navigate('/attractions')}>
            Browse Attractions
          </Button>
          <Button size="large" onClick={() => navigate('/planner')}>
            Plan Trip
          </Button>
        </Space>
      </div>

      <div className="section">
        <Row gutter={[24, 24]}>
          <Col xs={24} md={16}>
            <Title level={2} style={{ marginBottom: '30px' }}>Popular Attractions</Title>
            <Row gutter={[24, 24]}>
              {attractions.slice(0, 6).map((attraction) => {
                const imgSrc = getAttractionImage(attraction.id)
                return (
                  <Col xs={24} sm={12} md={12} key={attraction.id}>
                    <Card
                      hoverable
                      loading={loading}
                      cover={
                        imgSrc ? (
                          <img 
                            alt={attraction.name} 
                            src={imgSrc}
                            style={{ height: '160px', objectFit: 'cover' }}
                          />
                        ) : (
                          <div style={{ 
                            height: '160px', 
                            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            fontSize: '48px'
                          }}>
                            🏛️
                          </div>
                        )
                      }
                      onClick={() => navigate(`/attractions/${attraction.id}`)}
                    >
                      <Card.Meta
                        title={attraction.name}
                        description={
                          <div>
                            <p style={{ margin: '4px 0' }}>⭐ {attraction.rating}</p>
                            <p style={{ margin: '4px 0', fontSize: '12px', color: '#888' }}>
                              {attraction.category}
                            </p>
                          </div>
                        }
                      />
                    </Card>
                  </Col>
                )
              })}
            </Row>
          </Col>
          <Col xs={24} md={8}>
            <Title level={2} style={{ marginBottom: '30px' }}>Real-time Weather</Title>
            <WeatherCard defaultCity="Beijing" />
          </Col>
        </Row>
      </div>

      <div className="section">
        <Title level={2} style={{ marginBottom: '30px' }}>Featured Features</Title>
        <Row gutter={[24, 24]}>
          <Col xs={24} sm={8}>
            <Card>
              <div style={{ textAlign: 'center', padding: '20px' }}>
                <div style={{ fontSize: '48px', marginBottom: '16px' }}>🤖</div>
                <Title level={4}>Smart Chat</Title>
                <Paragraph>Natural language interaction to understand your travel needs</Paragraph>
              </div>
            </Card>
          </Col>
          <Col xs={24} sm={8}>
            <Card>
              <div style={{ textAlign: 'center', padding: '20px' }}>
                <div style={{ fontSize: '48px', marginBottom: '16px' }}>🗺️</div>
                <Title level={4}>Route Planning</Title>
                <Paragraph>Intelligently plan optimal routes to save time and hassle</Paragraph>
              </div>
            </Card>
          </Col>
          <Col xs={24} sm={8}>
            <Card>
              <div style={{ textAlign: 'center', padding: '20px' }}>
                <div style={{ fontSize: '48px', marginBottom: '16px' }}>🌤️</div>
                <Title level={4}>Real-time Weather</Title>
                <Paragraph>Check destination weather and prepare for your trip</Paragraph>
              </div>
            </Card>
          </Col>
        </Row>
      </div>
    </div>
  )
}
