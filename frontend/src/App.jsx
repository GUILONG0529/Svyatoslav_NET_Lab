import { BrowserRouter as Router, Routes, Route, Link, useNavigate, useLocation } from 'react-router-dom'
import { Layout, Menu, Button, Avatar, Dropdown, Space } from 'antd'
import { 
  HomeOutlined, 
  CompassOutlined, 
  CalendarOutlined, 
  UserOutlined, 
  LogoutOutlined,
  LoginOutlined,
  SettingOutlined
} from '@ant-design/icons'
import { AuthProvider, useAuth } from './context/AuthContext'
import Home from './pages/Home'
import Attractions from './pages/Attractions'
import AttractionDetail from './pages/AttractionDetail'
import TripPlanner from './pages/TripPlanner'
import Profile from './pages/Profile'
import AccountSettings from './pages/AccountSettings'
import Login from './pages/Login'
import Register from './pages/Register'
import ChatAssistant from './components/ChatAssistant'
import './App.css'

const { Header, Content } = Layout

function Navigation() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  const userMenuItems = [
    {
      key: 'profile',
      icon: <UserOutlined />,
      label: 'Profile',
      onClick: () => navigate('/profile')
    },
    {
      key: 'settings',
      icon: <SettingOutlined />,
      label: 'Account Settings',
      onClick: () => navigate('/settings')
    },
    {
      type: 'divider'
    },
    {
      key: 'logout',
      icon: <LogoutOutlined />,
      label: 'Logout',
      onClick: handleLogout
    }
  ]

  const menuItems = [
    {
      key: '/',
      icon: <HomeOutlined />,
      label: <Link to="/">Home</Link>
    },
    {
      key: '/attractions',
      icon: <CompassOutlined />,
      label: <Link to="/attractions">Attractions</Link>
    },
    {
      key: '/planner',
      icon: <CalendarOutlined />,
      label: <Link to="/planner">Trip Planner</Link>
    }
  ]

  return (
    <Header className="header">
      <div className="logo">🧭 AI Travel Assistant</div>
      <Menu
        theme="dark"
        mode="horizontal"
        selectedKeys={[location.pathname]}
        items={menuItems}
        style={{ flex: 1, minWidth: 0 }}
      />
      <div style={{ marginLeft: 'auto' }}>
        {user ? (
          <Dropdown menu={{ items: userMenuItems }}>
            <Space style={{ cursor: 'pointer', color: 'white' }}>
              <Avatar size="small" src={user.avatar} icon={<UserOutlined />} />
              <span>{user.username}</span>
            </Space>
          </Dropdown>
        ) : (
          <Space>
            <Button type="text" style={{ color: 'white' }} onClick={() => navigate('/login')}>
              Login
            </Button>
            <Button type="primary" onClick={() => navigate('/register')}>
              Register
            </Button>
          </Space>
        )}
      </div>
    </Header>
  )
}

function AppContent() {
  return (
    <Router>
      <Layout className="layout">
        <Navigation />
        <Content className="content">
          <div className="site-layout-content">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/attractions" element={<Attractions />} />
              <Route path="/attractions/:id" element={<AttractionDetail />} />
              <Route path="/planner" element={<TripPlanner />} />
              <Route path="/profile" element={<Profile />} />
              <Route path="/settings" element={<AccountSettings />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
            </Routes>
          </div>
        </Content>
        <ChatAssistant />
      </Layout>
    </Router>
  )
}

export default function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  )
}
