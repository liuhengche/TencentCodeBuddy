import React from 'react';
import { Card, Row, Col, Tag, Typography, Empty, Statistic } from 'antd';
import { 
  FileTextOutlined, 
  CalendarOutlined, 
  TagOutlined,
  EyeOutlined,
  StarFilled,
  StarOutlined
} from '@ant-design/icons';

const { Title, Text, Paragraph } = Typography;

const KnowledgeList = ({ 
  documents, 
  folders, 
  currentFolder, 
  onDocumentSelect, 
  onFolderSelect 
}) => {
  const getCurrentFolderInfo = () => {
    if (currentFolder === 'all') {
      return {
        name: '全部文档',
        description: '这里展示您的所有知识文档',
        count: documents.length
      };
    }
    if (currentFolder === 'favorites') {
      return {
        name: '收藏夹',
        description: '您收藏的重要文档',
        count: documents.length
      };
    }
    const folder = folders.find(f => f.id === currentFolder);
    return folder ? {
      name: folder.name,
      description: folder.description,
      count: documents.length
    } : { name: '未知文件夹', description: '', count: 0 };
  };

  const folderInfo = getCurrentFolderInfo();

  const getTagColor = (tag) => {
    const colors = {
      '学习': 'blue',
      '研究': 'green',
      '项目': 'orange',
      '笔记': 'purple',
      '重要': 'red',
      '待办': 'yellow',
      '完成': 'cyan',
      '城大': 'gold'
    };
    return colors[tag] || 'default';
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('zh-CN', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  if (documents.length === 0) {
    return (
      <div className="text-center py-12">
        <Empty
          image={Empty.PRESENTED_IMAGE_SIMPLE}
          description={
            <span className="text-gray-500">
              {currentFolder === 'all' ? '暂无文档' : `${folderInfo.name} 中暂无文档`}
            </span>
          }
        />
      </div>
    );
  }

  return (
    <div>
      {/* 文件夹信息头部 */}
      <div className="mb-8 p-6 bg-gradient-to-r from-cityu-light-blue to-white rounded-lg border border-gray-200">
        <div className="flex items-center justify-between">
          <div>
            <Title level={2} className="text-cityu-blue mb-2">
              {folderInfo.name}
            </Title>
            <Text className="text-gray-600 text-base">
              {folderInfo.description}
            </Text>
          </div>
          <div className="text-right">
            <Statistic
              title="文档数量"
              value={folderInfo.count}
              valueStyle={{ color: '#003366', fontSize: '2rem', fontWeight: 'bold' }}
            />
          </div>
        </div>
      </div>

      {/* 文档列表 */}
      <Row gutter={[24, 24]}>
        {documents.map((doc) => (
          <Col xs={24} sm={12} lg={8} xl={6} key={doc.id}>
            <Card
              hoverable
              className="knowledge-card h-full"
              onClick={() => onDocumentSelect(doc)}
              cover={
                <div className="h-32 bg-gradient-to-br from-cityu-light-blue to-cityu-gold/20 flex items-center justify-center">
                  <FileTextOutlined className="text-4xl text-cityu-blue" />
                </div>
              }
              actions={[
                <div key="views" className="flex items-center justify-center space-x-1">
                  <EyeOutlined />
                  <span>{doc.views || 0}</span>
                </div>,
                <div key="date" className="flex items-center justify-center space-x-1">
                  <CalendarOutlined />
                  <span className="text-xs">{formatDate(doc.updatedAt)}</span>
                </div>,
                doc.isFavorite ? (
                  <StarFilled key="star" className="text-cityu-gold" />
                ) : (
                  <StarOutlined key="star" className="text-gray-400" />
                )
              ]}
            >
              <Card.Meta
                title={
                  <div className="flex items-start justify-between">
                    <Title level={5} className="text-cityu-blue mb-0 line-clamp-2">
                      {doc.title}
                    </Title>
                  </div>
                }
                description={
                  <div className="space-y-3">
                    <Paragraph 
                      ellipsis={{ rows: 3 }} 
                      className="text-gray-600 text-sm mb-3"
                    >
                      {doc.summary || doc.content.substring(0, 100) + '...'}
                    </Paragraph>
                    
                    <div className="flex flex-wrap gap-1">
                      {doc.tags.slice(0, 3).map((tag, index) => (
                        <Tag 
                          key={index} 
                          color={getTagColor(tag)}
                          className="text-xs"
                        >
                          <TagOutlined className="mr-1" />
                          {tag}
                        </Tag>
                      ))}
                      {doc.tags.length > 3 && (
                        <Tag className="text-xs">+{doc.tags.length - 3}</Tag>
                      )}
                    </div>
                  </div>
                }
              />
            </Card>
          </Col>
        ))}
      </Row>
    </div>
  );
};

export default KnowledgeList;