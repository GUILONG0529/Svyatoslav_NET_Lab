import { useState, useEffect, useCallback } from 'react'
import { Card, Typography, Space, Select, Button, Spin, message, Row, Col, Divider, Tag } from 'antd'
import { EnvironmentOutlined, ReloadOutlined, BulbOutlined, ThunderboltOutlined, MailOutlined, CompassOutlined, CalendarOutlined } from '@ant-design/icons'
import { fetchWeather } from '../services/api'

const { Title, Text } = Typography
const { Option } = Select

const DEFAULT_CITIES = ['Beijing', 'Shanghai', 'Guangzhou', 'Shenzhen', 'Hangzhou', 'Chengdu', 'Xi\'an', 'Jinan']

export default function WeatherCard({ defaultCity = 'Beijing' }) {
  const [city, setCity] = useState(defaultCity)
  const [weather, setWeather] = useState(null)
  const [loading, setLoading] = useState(false)
  const [isLocating, setIsLocating] = useState(false)

  const loadWeather = useCallback(async (targetCity) => {
    if (!targetCity) return
    setLoading(true)
    try {
      const data = await fetchWeather(targetCity)
      setWeather(data)
    } catch (error) {
      message.error('Failed to get weather information, please try again later')
      console.error('Weather error:', error)
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    loadWeather(city)
  }, [city, loadWeather])

  const getCurrentLocation = () => {
    if (!navigator.geolocation) {
      message.warning('Your browser does not support geolocation')
      return
    }

    setIsLocating(true)
    navigator.geolocation.getCurrentPosition(
      async (position) => {
        try {
          message.success('Location obtained successfully, defaulting to Beijing weather (demo version)')
          setCity('Beijing')
        } catch (error) {
          message.error('Failed to parse location information')
        } finally {
          setIsLocating(false)
        }
      },
      (error) => {
        setIsLocating(false)
        if (error.code === 1) {
          message.warning('Please allow location access, or select a city manually')
        } else {
          message.error('Failed to get location, please select a city manually')
        }
      },
      {
        timeout: 10000,
        enableHighAccuracy: true
      }
    )
  }

  const getUvTip = (uvIndex) => {
    if (uvIndex <= 2) return { tip: 'UV rays very weak, no protection needed', color: '#52c41a' }
    if (uvIndex <= 5) return { tip: 'UV rays moderate, sunscreen recommended', color: '#faad14' }
    if (uvIndex <= 7) return { tip: 'UV rays strong, avoid prolonged exposure', color: '#fa8c16' }
    if (uvIndex <= 10) return { tip: 'UV rays very strong, must protect yourself', color: '#f5222d' }
    return { tip: 'UV rays extremely strong, avoid going out', color: '#722ed1' }
  }

  return (
    <Card className="weather-card" style={{ width: '100%' }}>
      <div style={{ marginBottom: '16px' }}>
        <Space wrap style={{ width: '100%' }}>
          <Select
            value={city}
            onChange={setCity}
            style={{ flex: 1, minWidth: 120 }}
            placeholder="Select city"
          >
            {DEFAULT_CITIES.map(c => (
              <Option key={c} value={c}>{c}</Option>
            ))}
          </Select>
          <Button
            icon={<EnvironmentOutlined />}
            onClick={getCurrentLocation}
            loading={isLocating}
            style={{ minWidth: 80 }}
          >
            Locate
          </Button>
          <Button
            icon={<ReloadOutlined />}
            onClick={() => loadWeather(city)}
            loading={loading}
            style={{ minWidth: 80 }}
          >
            Refresh
          </Button>
        </Space>
      </div>

      <Spin spinning={loading} tip="Fetching weather information...">
        {weather && (
          <div>
            <div style={{ textAlign: 'center', marginBottom: '24px' }}>
              <div style={{ fontSize: '64px', marginBottom: '8px' }}>
                {weather.current.icon}
              </div>
              <Title level={1} style={{ margin: 0, fontSize: '36px' }}>
                {weather.current.temp}°C
              </Title>
              <Text style={{ fontSize: '16px' }}>{weather.current.weather}</Text>
              <br />
              <Text type="secondary">{weather.city}</Text>
              <br />
              <Text type="secondary" style={{ fontSize: '12px' }}>
                Updated at {weather.update_time}
              </Text>
              <br />
              {weather.using_real_api ? (
                <Tag color="green" style={{ marginTop: '8px' }}>✓ Real-time weather data</Tag>
              ) : (
                <Tag color="orange" style={{ marginTop: '8px' }}>⚡ Simulated data</Tag>
              )}
            </div>

            <Divider />

            <Row gutter={[12, 12]} style={{ marginBottom: '16px' }}>
              <Col xs={12} sm={6}>
                <Card size="small" style={{ textAlign: 'center', height: '100%' }}>
                  <ThunderboltOutlined style={{ fontSize: '20px', color: '#1890ff' }} />
                  <br />
                  <Text strong style={{ fontSize: '12px' }}>Humidity</Text>
                  <br />
                  <Text>{weather.current.humidity}%</Text>
                </Card>
              </Col>
              <Col xs={12} sm={6}>
                <Card size="small" style={{ textAlign: 'center', height: '100%' }}>
                  <CalendarOutlined style={{ fontSize: '20px', color: '#52c41a' }} />
                  <br />
                  <Text strong style={{ fontSize: '12px' }}>Wind</Text>
                  <br />
                  <Text style={{ fontSize: '12px' }}>{weather.current.wind}</Text>
                  <br />
                  <Text>{weather.current.wind_level}</Text>
                </Card>
              </Col>
              <Col xs={12} sm={6}>
                <Card size="small" style={{ textAlign: 'center', height: '100%' }}>
                  <MailOutlined style={{ fontSize: '20px', color: '#722ed1' }} />
                  <br />
                  <Text strong style={{ fontSize: '12px' }}>Visibility</Text>
                  <br />
                  <Text>{weather.current.visibility} km</Text>
                </Card>
              </Col>
              <Col xs={12} sm={6}>
                <Card size="small" style={{ textAlign: 'center', height: '100%' }}>
                  <CompassOutlined style={{ fontSize: '20px', color: '#fa8c16' }} />
                  <br />
                  <Text strong style={{ fontSize: '12px' }}>Pressure</Text>
                  <br />
                  <Text>{weather.current.pressure} hPa</Text>
                </Card>
              </Col>
            </Row>

            <Card size="small" style={{ marginBottom: '12px' }}>
              <Space wrap>
                <Tag color={weather.current.aqi_color} style={{ fontSize: '12px' }}>
                  Air Quality {weather.current.aqi_level}
                </Tag>
                <Text>AQI: {weather.current.aqi}</Text>
              </Space>
            </Card>

            <Card size="small" style={{ marginBottom: '16px' }}>
              <Space wrap>
                <BulbOutlined />
                <Text>UV Index: {weather.current.uv_index}</Text>
                <Tag color={getUvTip(weather.current.uv_index).color} style={{ fontSize: '12px' }}>
                  {getUvTip(weather.current.uv_index).tip}
                </Tag>
              </Space>
            </Card>

            <Divider />

            <Title level={4} style={{ marginBottom: '16px', fontSize: '16px' }}>4-Day Forecast</Title>
            <Row gutter={[12, 12]}>
              {weather.forecast.map((day, index) => (
                <Col xs={12} sm={6} key={index}>
                  <Card size="small" style={{ textAlign: 'center', height: '100%' }}>
                    <Text strong style={{ fontSize: '12px' }}>{day.day_name}</Text>
                    <br />
                    <Text type="secondary" style={{ fontSize: '10px' }}>{day.date}</Text>
                    <br />
                    <span style={{ fontSize: '24px' }}>{day.icon}</span>
                    <br />
                    <Text style={{ fontSize: '12px' }}>{day.weather}</Text>
                    <br />
                    <Text strong>{day.temp_high}°</Text>
                    <Text type="secondary"> / {day.temp_low}°</Text>
                  </Card>
                </Col>
              ))}
            </Row>
          </div>
        )}
      </Spin>
    </Card>
  )
}
