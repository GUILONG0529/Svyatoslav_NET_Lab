import { useState, useEffect } from 'react'
import { Card, Row, Col, Input, Select, Spin, Typography, Space, Pagination } from 'antd'
import { useNavigate } from 'react-router-dom'
import { fetchAttractions } from '../services/api'
import { images } from '../assets/images'

const { Title } = Typography
const { Search } = Input
const { Option } = Select

function getAttractionImage(attractionId) {
  return images.attractions[attractionId] || null
}

export default function Attractions() {
  const navigate = useNavigate()
  const [attractions, setAttractions] = useState([])
  const [filteredAttractions, setFilteredAttractions] = useState([])
  const [loading, setLoading] = useState(false)
  const [searchText, setSearchText] = useState('')
  const [categoryFilter, setCategoryFilter] = useState('all')
  const [currentPage, setCurrentPage] = useState(1)
  const pageSize = 8

  useEffect(() => {
    loadAttractions()
  }, [])

  useEffect(() => {
    filterAttractions()
  }, [attractions, searchText, categoryFilter])

  useEffect(() => {
    setCurrentPage(1)
  }, [searchText, categoryFilter])

  const getCurrentPageAttractions = () => {
    const startIndex = (currentPage - 1) * pageSize
    const endIndex = startIndex + pageSize
    return filteredAttractions.slice(startIndex, endIndex)
  }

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

  const filterAttractions = () => {
    let filtered = [...attractions]

    if (searchText) {
      filtered = filtered.filter(a => 
        a.name.includes(searchText) || 
        a.description.includes(searchText)
      )
    }

    if (categoryFilter !== 'all') {
      filtered = filtered.filter(a => a.category === categoryFilter)
    }

    setFilteredAttractions(filtered)
  }

  const categories = ['all', ...new Set(attractions.map(a => a.category))]

  return (
    <div className="attractions-page">
      <Title level={2}>Attractions List</Title>

      <Space style={{ marginBottom: '24px', width: '100%' }} wrap>
        <Search
          placeholder="Search attractions..."
          allowClear
          style={{ width: 300 }}
          onSearch={setSearchText}
          onChange={(e) => setSearchText(e.target.value)}
        />
        <Select
          style={{ width: 150 }}
          value={categoryFilter}
          onChange={setCategoryFilter}
          placeholder="Select category"
        >
          {categories.map(cat => (
            <Option key={cat} value={cat}>
              {cat === 'all' ? 'All' : cat}
            </Option>
          ))}
        </Select>
      </Space>

      <Spin spinning={loading}>
        <Row gutter={[24, 24]}>
          {getCurrentPageAttractions().map((attraction) => {
            const imgSrc = getAttractionImage(attraction.id)
            return (
              <Col xs={24} sm={12} md={8} lg={6} key={attraction.id}>
                <Card
                  hoverable
                  cover={
                    imgSrc ? (
                      <img 
                        alt={attraction.name} 
                        src={imgSrc}
                        style={{ height: '180px', objectFit: 'cover' }}
                      />
                    ) : (
                      <div style={{ 
                        height: '180px', 
                        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '64px'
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
                        <p style={{ margin: '4px 0', color: '#1890ff' }}>{attraction.category}</p>
                        <p style={{ margin: '8px 0 0', fontSize: '12px', color: '#888' }}>
                          {attraction.address}
                        </p>
                      </div>
                    }
                  />
                </Card>
              </Col>
            )
          })}
        </Row>
        {!loading && filteredAttractions.length === 0 && (
          <div style={{ textAlign: 'center', padding: '48px', color: '#888' }}>
            No matching attractions found
          </div>
        )}
        {!loading && filteredAttractions.length > 0 && (
          <div style={{ textAlign: 'center', marginTop: '48px' }}>
            <Pagination
              current={currentPage}
              pageSize={pageSize}
              total={filteredAttractions.length}
              onChange={(page) => setCurrentPage(page)}
              showSizeChanger={false}
              showTotal={(total) => `Total ${total} attractions`}
            />
          </div>
        )}
      </Spin>
    </div>
  )
}
