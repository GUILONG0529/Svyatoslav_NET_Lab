import { useState, useEffect } from 'react'
import { Card, Button, Typography, List, Avatar, Space, message, Modal } from 'antd'
import { useAuth } from '../context/AuthContext'
import { useNavigate } from 'react-router-dom'
import { UserOutlined, LogoutOutlined, CalendarOutlined, SettingOutlined, LockOutlined, IdcardOutlined } from '@ant-design/icons'
import { fetchTrips } from '../services/api'

const { Title, Text, Paragraph } = Typography

export default function Profile() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const [trips, setTrips] = useState([])
  const [loading, setLoading] = useState(false)
  const [selectedTrip, setSelectedTrip] = useState(null)
  const [modalVisible, setModalVisible] = useState(false)

  useEffect(() => {
    if (user) {
      loadUserTrips()
    }
  }, [user])

  const loadUserTrips = async () => {
    if (!user) return
    setLoading(true)
    try {
      const data = await fetchTrips(user.id)
      setTrips(data)
    } catch (error) {
      console.error('Failed to load trips:', error)
      message.error('Failed to load trips')
    } finally {
      setLoading(false)
    }
  }

  const handleLogout = () => {
    logout()
    message.success('Logged out successfully')
    navigate('/')
  }

  const showTripDetails = (trip) => {
    setSelectedTrip(trip)
    setModalVisible(true)
  }

  if (!user) {
    navigate('/login')
    return null
  }

  return (
    <div className="profile-page">
      <Title level={2}>Profile</Title>

      <Space direction="vertical" size="large" style={{ width: '100%' }}>
        <Card>
          <div style={{ display: 'flex', alignItems: 'center', gap: '24px' }}>
            <Avatar size={80} src={user.avatar} icon={<UserOutlined />} />
            <div>
              <Title level={3} style={{ margin: 0 }}>{user.username}</Title>
              <Text type="secondary">Welcome back!</Text>
            </div>
            <Button 
              style={{ marginLeft: 'auto' }} 
              icon={<LogoutOutlined />}
              onClick={handleLogout}
            >
              Logout
            </Button>
          </div>
        </Card>

        <Card title="My Trips" extra={<Button onClick={loadUserTrips} loading={loading}>Refresh</Button>}>
          <List
            dataSource={trips}
            loading={loading}
            locale={{ emptyText: 'No trips yet, go plan one!' }}
            renderItem={(trip) => {
              const calendarIcon = <CalendarOutlined style={{ fontSize: '24px' }} />;
              const tripDescription = (
                <Space>
                  <Text>{trip.destination}</Text>
                  <Text type="secondary">·</Text>
                  <Text type="secondary">{trip.days} days</Text>
                  <Text type="secondary">·</Text>
                  <Text type="secondary">{new Date(trip.created_at).toLocaleDateString()}</Text>
                </Space>
              );
              
              return (
                <List.Item actions={[<Button type="link" onClick={() => showTripDetails(trip)}>View Details</Button>]}>
                  <List.Item.Meta
                    avatar={calendarIcon}
                    title={trip.name}
                    description={tripDescription}
                  />
                </List.Item>
              );
            }}
          />
        </Card>

        <Card title="Account Settings">
          <Space direction="vertical" style={{ width: '100%' }}>
            <Button 
              block 
              icon={<IdcardOutlined />}
              onClick={() => navigate('/settings')}
            >
              Edit Personal Info
            </Button>
            <Button 
              block 
              icon={<LockOutlined />}
              onClick={() => { navigate('/settings'); setTimeout(() => { document.dispatchEvent(new CustomEvent('switchToPasswordTab')); }, 100); }}
            >
              Change Password
            </Button>
            <Button 
              block 
              icon={<SettingOutlined />}
              onClick={() => { navigate('/settings'); setTimeout(() => { document.dispatchEvent(new CustomEvent('switchToPrivacyTab')); }, 100); }}
            >
              Privacy Settings
            </Button>
          </Space>
        </Card>
      </Space>

      <Modal
        title={selectedTrip?.name}
        open={modalVisible}
        onCancel={() => setModalVisible(false)}
        footer={[
          <Button key="close" onClick={() => setModalVisible(false)}>
            Close
          </Button>
        ]}
        width={600}
      >
        {selectedTrip && (
          <Space direction="vertical" style={{ width: '100%' }}>
            <div>
              <Text strong>Destination:</Text>
              <Text>{selectedTrip.destination || 'Not set'}</Text>
            </div>
            <div>
              <Text strong>Days:</Text>
              <Text>{selectedTrip.days || 'Not set'} days</Text>
            </div>
            <div>
              <Text strong>Created at:</Text>
              <Text>{new Date(selectedTrip.created_at).toLocaleString()}</Text>
            </div>
            {selectedTrip.notes && (
              <div>
                <Text strong>Notes:</Text>
                <Paragraph style={{ whiteSpace: 'pre-wrap', marginTop: '8px' }}>
                  {selectedTrip.notes}
                </Paragraph>
              </div>
            )}
          </Space>
        )}
      </Modal>
    </div>
  )
}
