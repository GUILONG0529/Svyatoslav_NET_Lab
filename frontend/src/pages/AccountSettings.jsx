import { useState, useEffect, useRef } from 'react'
import { Card, Form, Input, Button, Typography, Switch, message, Modal, Tabs, Divider, Space, Upload, Avatar, Progress } from 'antd'
import { UserOutlined, LockOutlined, SettingOutlined, MailOutlined, PhoneOutlined, IdcardOutlined, FileTextOutlined, CameraOutlined, DeleteOutlined } from '@ant-design/icons'
import { useAuth } from '../context/AuthContext'
import { useNavigate } from 'react-router-dom'
import { fetchUserProfile, updateUserProfile, changeUserPassword, fetchPrivacySettings, updatePrivacySettings, uploadAvatar } from '../services/api'

const { Title, Text } = Typography
const { TextArea } = Input

export default function AccountSettings() {
  const { user, login } = useAuth()
  const navigate = useNavigate()
  const [profileForm] = Form.useForm()
  const [passwordForm] = Form.useForm()
  const [loading, setLoading] = useState(false)
  const [uploading, setUploading] = useState(false)
  const [uploadProgress, setUploadProgress] = useState(0)
  const [previewUrl, setPreviewUrl] = useState(null)
  const [activeTab, setActiveTab] = useState('profile')
  const [privacySettings, setPrivacySettings] = useState({
    notify_email: true,
    notify_push: true,
    data_sharing: false
  })

  useEffect(() => {
    if (user) {
      loadUserProfile()
      loadPrivacySettings()
    }
    
    const handleSwitchToPasswordTab = () => setActiveTab('password')
    const handleSwitchToPrivacyTab = () => setActiveTab('privacy')
    
    document.addEventListener('switchToPasswordTab', handleSwitchToPasswordTab)
    document.addEventListener('switchToPrivacyTab', handleSwitchToPrivacyTab)
    
    return () => {
      document.removeEventListener('switchToPasswordTab', handleSwitchToPasswordTab)
      document.removeEventListener('switchToPrivacyTab', handleSwitchToPrivacyTab)
    }
  }, [user])

  const loadUserProfile = async () => {
    if (!user) return
    try {
      const profile = await fetchUserProfile(user.id)
      profileForm.setFieldsValue({
        email: profile.email || '',
        phone: profile.phone || '',
        real_name: profile.real_name || '',
        bio: profile.bio || ''
      })
      if (profile.avatar) {
        setPreviewUrl(profile.avatar)
      }
    } catch (error) {
      console.error('Failed to load profile:', error)
    }
  }

  const validateFile = (file) => {
    const allowedTypes = ['image/jpeg', 'image/png', 'image/webp']
    if (!allowedTypes.includes(file.type)) {
      message.error('Only JPG, PNG, WEBP formats are supported')
      return false
    }
    if (file.size > 5 * 1024 * 1024) {
      message.error('Image size cannot exceed 5MB')
      return false
    }
    return true
  }

  const handleAvatarChange = (info) => {
    const { file } = info
    
    if (file.status === 'uploading') {
      setUploading(true)
      setUploadProgress(30)
      return
    }
    
    if (file.status === 'done') {
      return
    }
    
    if (file.originFileObj) {
      if (validateFile(file.originFileObj)) {
        const reader = new FileReader()
        reader.onload = (e) => {
          setPreviewUrl(e.target.result)
        }
        reader.readAsDataURL(file.originFileObj)
      }
    }
  }

  const handleAvatarUpload = async (file) => {
    if (!user) return
    
    if (!validateFile(file)) {
      return false
    }
    
    setUploading(true)
    setUploadProgress(20)
    
    try {
      setUploadProgress(50)
      const result = await uploadAvatar(user.id, file)
      setUploadProgress(100)
      
      login({ ...user, ...result.user })
      setPreviewUrl(result.avatar_url)
      message.success('Avatar uploaded successfully')
      
      setTimeout(() => {
        setUploading(false)
        setUploadProgress(0)
      }, 500)
      
    } catch (error) {
      message.error(error.message || 'Failed to upload avatar')
      setUploading(false)
      setUploadProgress(0)
    }
    
    return false
  }

  const handleRemoveAvatar = async () => {
    if (!user) return
    
    Modal.confirm({
      title: 'Confirm Deletion',
      content: 'Are you sure you want to delete your current avatar?',
      onOk: async () => {
        setLoading(true)
        try {
          const updated = await updateUserProfile(user.id, { avatar: null })
          login({ ...user, ...updated })
          setPreviewUrl(null)
          message.success('Avatar deleted')
        } catch (error) {
          message.error(error.message || 'Deletion failed')
        } finally {
          setLoading(false)
        }
      }
    })
  }

  const loadPrivacySettings = async () => {
    if (!user) return
    try {
      const settings = await fetchPrivacySettings(user.id)
      setPrivacySettings(settings)
    } catch (error) {
      console.error('Failed to load privacy settings:', error)
    }
  }

  const handleUpdateProfile = async (values) => {
    if (!user) return
    Modal.confirm({
      title: 'Confirm Update',
      content: 'Are you sure you want to update your personal information?',
      onOk: async () => {
        setLoading(true)
        try {
          const updated = await updateUserProfile(user.id, values)
          login({ ...user, ...updated })
          message.success('Personal information updated successfully')
        } catch (error) {
          message.error(error.message || 'Update failed')
        } finally {
          setLoading(false)
        }
      }
    })
  }

  const handleChangePassword = async (values) => {
    if (!user) return
    if (values.newPassword !== values.confirmPassword) {
      message.error('Two password entries do not match')
      return
    }
    Modal.confirm({
      title: 'Confirm Password Change',
      content: 'Are you sure you want to change your password? You will need to log in again with your new password.',
      onOk: async () => {
        setLoading(true)
        try {
          await changeUserPassword(user.id, values.currentPassword, values.newPassword)
          message.success('Password changed successfully, please log in again')
          passwordForm.resetFields()
        } catch (error) {
          message.error(error.message || 'Failed to change password')
        } finally {
          setLoading(false)
        }
      }
    })
  }

  const handlePrivacyChange = async (key, value) => {
    if (!user) return
    const newSettings = { ...privacySettings, [key]: value }
    setPrivacySettings(newSettings)
    try {
      await updatePrivacySettings(user.id, newSettings)
      message.success('Privacy settings updated')
    } catch (error) {
      setPrivacySettings(privacySettings)
      message.error('Update failed')
    }
  }

  if (!user) {
    navigate('/login')
    return null
  }

  const tabItems = [
    {
      key: 'profile',
      label: <Space><UserOutlined /> Personal Info</Space>,
      children: (
        <>
          <Card style={{ marginBottom: 24 }}>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
              <Avatar 
                size={120} 
                src={previewUrl} 
                icon={<UserOutlined />}
                style={{ marginBottom: 16 }}
              />
              <Space direction="vertical" style={{ width: '100%' }}>
                <Upload
                  name="avatar"
                  showUploadList={false}
                  beforeUpload={handleAvatarUpload}
                  onChange={handleAvatarChange}
                  accept=".jpg,.jpeg,.png,.webp"
                  disabled={uploading}
                >
                  <Button icon={<CameraOutlined />} loading={uploading}>
                    {uploading ? 'Uploading...' : 'Change Avatar'}
                  </Button>
                </Upload>
                {uploading && (
                  <Progress percent={uploadProgress} status="active" style={{ width: 200 }} />
                )}
                {previewUrl && (
                  <Button 
                    type="text" 
                    danger 
                    icon={<DeleteOutlined />}
                    onClick={handleRemoveAvatar}
                    loading={loading}
                  >
                    Delete Avatar
                  </Button>
                )}
                <Text type="secondary" style={{ fontSize: 12, textAlign: 'center' }}>
                  Supported formats: JPG, PNG, WEBP. Max size: 5MB
                </Text>
              </Space>
            </div>
          </Card>
          
          <Form
            form={profileForm}
            layout="vertical"
            onFinish={handleUpdateProfile}
          >
            <Form.Item
              name="real_name"
              label={<Space><IdcardOutlined /> Full Name</Space>}
              rules={[{ max: 50, message: 'Name can be at most 50 characters' }]}
            >
              <Input placeholder="Please enter your full name" />
            </Form.Item>
            <Form.Item
              name="email"
              label={<Space><MailOutlined /> Email</Space>}
              rules={[
                { type: 'email', message: 'Please enter a valid email address' }
              ]}
            >
              <Input placeholder="Please enter your email" />
            </Form.Item>
            <Form.Item
              name="phone"
              label={<Space><PhoneOutlined /> Phone Number</Space>}
              rules={[
                { pattern: /^1[3-9]\d{9}$/, message: 'Please enter a valid phone number', optional: true }
              ]}
            >
              <Input placeholder="Please enter your phone number" />
            </Form.Item>
            <Form.Item
              name="bio"
              label={<Space><FileTextOutlined /> Bio</Space>}
              rules={[{ max: 500, message: 'Bio can be at most 500 characters' }]}
            >
              <TextArea rows={4} placeholder="Tell us about yourself" />
            </Form.Item>
            <Form.Item>
              <Button type="primary" htmlType="submit" loading={loading} block>
                Save Changes
              </Button>
            </Form.Item>
          </Form>
        </>
      )
    },
    {
      key: 'password',
      label: <Space><LockOutlined /> Change Password</Space>,
      children: (
        <Form
          form={passwordForm}
          layout="vertical"
          onFinish={handleChangePassword}
        >
          <Form.Item
            name="currentPassword"
            label="Current Password"
            rules={[{ required: true, message: 'Please enter current password' }]}
          >
            <Input.Password placeholder="Please enter current password" />
          </Form.Item>
          <Form.Item
            name="newPassword"
            label="New Password"
            rules={[
              { required: true, message: 'Please enter new password' },
              { min: 6, message: 'Password must be at least 6 characters' }
            ]}
          >
            <Input.Password placeholder="Please enter new password (at least 6 characters)" />
          </Form.Item>
          <Form.Item
            name="confirmPassword"
            label="Confirm New Password"
            rules={[{ required: true, message: 'Please confirm new password' }]}
          >
            <Input.Password placeholder="Please enter new password again" />
          </Form.Item>
          <Form.Item>
            <Button type="primary" htmlType="submit" loading={loading} danger block>
              Change Password
            </Button>
          </Form.Item>
        </Form>
      )
    },
    {
      key: 'privacy',
      label: <Space><SettingOutlined /> Privacy Settings</Space>,
      children: (
        <Space direction="vertical" style={{ width: '100%' }} size="large">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <Text strong>Email Notifications</Text>
              <br />
              <Text type="secondary">Receive system email notifications</Text>
            </div>
            <Switch
              checked={privacySettings.notify_email}
              onChange={(checked) => handlePrivacyChange('notify_email', checked)}
            />
          </div>
          <Divider />
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <Text strong>Push Notifications</Text>
              <br />
              <Text type="secondary">Receive push message notifications</Text>
            </div>
            <Switch
              checked={privacySettings.notify_push}
              onChange={(checked) => handlePrivacyChange('notify_push', checked)}
            />
          </div>
          <Divider />
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <Text strong>Data Sharing</Text>
              <br />
              <Text type="secondary">Allow anonymous data collection to improve services</Text>
            </div>
            <Switch
              checked={privacySettings.data_sharing}
              onChange={(checked) => handlePrivacyChange('data_sharing', checked)}
            />
          </div>
        </Space>
      )
    }
  ]

  return (
    <div className="account-settings-page">
      <Title level={2}>Account Settings</Title>
      <Card>
        <Tabs
          activeKey={activeTab}
          onChange={setActiveTab}
          items={tabItems}
        />
      </Card>
    </div>
  )
}
