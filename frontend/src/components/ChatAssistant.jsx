import { useState, useRef, useEffect } from 'react'
import { Card, Input, Button, List, Avatar, Typography, Space, FloatButton, Tooltip, message } from 'antd'
import { MessageOutlined, SendOutlined, RobotOutlined, UserOutlined, CloseOutlined, ClearOutlined } from '@ant-design/icons'
import { sendChatMessage, clearChatHistory } from '../services/api'
import { useAuth } from '../context/AuthContext'

const { Text } = Typography

export default function ChatAssistant() {
  const { user } = useAuth()
  const [visible, setVisible] = useState(false)
  const [messages, setMessages] = useState([
    { id: 1, isUser: false, content: 'Hello! I am your AI Travel Assistant. How can I help you today?' }
  ])
  const [inputText, setInputText] = useState('')
  const [loading, setLoading] = useState(false)
  const [sessionId, setSessionId] = useState(null)
  const messagesEndRef = useRef(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages, visible])

  const handleClearHistory = async () => {
    if (sessionId) {
      try {
        await clearChatHistory(sessionId)
        setSessionId(null)
        setMessages([
          { id: 1, isUser: false, content: 'Hello! I am your AI Travel Assistant. How can I help you today?' }
        ])
        message.success('Chat history cleared')
      } catch (error) {
        console.error('Failed to clear history:', error)
      }
    }
  }

  const handleSend = async () => {
    if (!inputText.trim()) return

    const userMessage = { id: Date.now(), isUser: true, content: inputText }
    setMessages(prev => [...prev, userMessage])
    setInputText('')
    setLoading(true)

    console.log('[ChatAssistant] 发送消息:', {
      message: inputText,
      sessionId: sessionId,
      userId: user?.id
    })

    try {
      const result = await sendChatMessage(inputText, sessionId, user?.id)
      console.log('[ChatAssistant] 收到响应:', result)
      
      if (!sessionId && result.session_id) {
        setSessionId(result.session_id)
      }
      const aiMessage = { id: Date.now() + 1, isUser: false, content: result.response }
      setMessages(prev => [...prev, aiMessage])
    } catch (error) {
      console.error('[ChatAssistant] Send failed:', error)
      const errorMessage = { id: Date.now() + 1, isUser: false, content: 'Sorry, something went wrong. Please try again later.' }
      setMessages(prev => [...prev, errorMessage])
    } finally {
      setLoading(false)
    }
  }

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleSend()
    }
  }

  if (!visible) {
    return (
      <FloatButton
        icon={<MessageOutlined />}
        type="primary"
        onClick={() => setVisible(true)}
      />
    )
  }

  return (
    <Card
      className="chat-assistant"
      style={{
        position: 'fixed',
        bottom: 80,
        right: 24,
        width: 400,
        zIndex: 1000,
        boxShadow: '0 4px 12px rgba(0,0,0,0.15)'
      }}
      title={
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Space>
            <RobotOutlined />
            <span>AI Travel Assistant</span>
          </Space>
          <Space>
            <Tooltip title="Clear chat">
              <Button
                type="text"
                icon={<ClearOutlined />}
                onClick={handleClearHistory}
              />
            </Tooltip>
            <Button
              type="text"
              icon={<CloseOutlined />}
              onClick={() => setVisible(false)}
            />
          </Space>
        </div>
      }
    >
      <div style={{ height: 400, overflowY: 'auto', marginBottom: 16 }}>
        <List
          dataSource={messages}
          renderItem={(msg) => (
            <List.Item style={{ border: 'none', padding: '8px 0' }}>
              <div style={{
                display: 'flex',
                flexDirection: msg.isUser ? 'row-reverse' : 'row',
                alignItems: 'flex-start',
                gap: '8px'
              }}>
                <Avatar
                  icon={msg.isUser ? <UserOutlined /> : <RobotOutlined />}
                  style={{ backgroundColor: msg.isUser ? '#1890ff' : '#52c41a' }}
                />
                <div style={{
                  maxWidth: '70%',
                  padding: '10px 14px',
                  borderRadius: '12px',
                  backgroundColor: msg.isUser ? '#e6f7ff' : '#f5f5f5',
                  whiteSpace: 'pre-wrap'
                }}>
                  <Text>{msg.content}</Text>
                </div>
              </div>
            </List.Item>
          )}
        />
        <div ref={messagesEndRef} />
      </div>

      <Space.Compact style={{ width: '100%' }}>
        <Input
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          onKeyPress={handleKeyPress}
          placeholder="Type your question..."
          disabled={loading}
        />
        <Button
          type="primary"
          icon={<SendOutlined />}
          onClick={handleSend}
          loading={loading}
        />
      </Space.Compact>
    </Card>
  )
}
