import React, { useState } from 'react';
import { 
  Button, 
  Typography, 
  Tag, 
  Divider, 
  Space, 
  Card, 
  Row, 
  Col,
  Tooltip,
  message
} from 'antd';
import { 
  ArrowLeftOutlined, 
  StarOutlined, 
  StarFilled,
  ShareAltOutlined,
  EditOutlined,
  DeleteOutlined,
  EyeOutlined,
  CalendarOutlined,
  TagOutlined,
  FileTextOutlined
} from '@ant-design/icons';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import remarkWikiLink from 'remark-wiki-link';

const { Title, Text, Paragraph } = Typography;

const DocumentViewer = ({ 
  document, 
  onBack, 
  documents, 
  onDocumentSelect 
}) => {
  const [isFavorite, setIsFavorite] = useState(document.isFavorite);

  const handleFavoriteToggle = () => {
    setIsFavorite(!isFavorite);
    message.success(isFavorite ? '已取消收藏' : '已添加到收藏夹');
  };

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    message.success('链接已复制到剪贴板');
  };

  const handleEdit = () => {
    message.info('编辑功能开发中...');
  };

  const handleDelete = () => {
    message.warning('删除功能开发中...');
  };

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
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  // 获取相关文档（同标签或同文件夹）
  const getRelatedDocuments = () => {
    return documents
      .filter(doc => 
        doc.id !== document.id && 
        (doc.folderId === document.folderId || 
         doc.tags.some(tag => document.tags.includes(tag)))
      )
      .slice(0, 4);
  };

  const relatedDocs = getRelatedDocuments();

  return (
    <div className="document-viewer">
      {/* 头部操作栏 */}
      <div className="mb-6 flex items-center justify-between">
        <Button 
          icon={<ArrowLeftOutlined />} 
          onClick={onBack}
          size="large"
          className="flex items-center"
        >
          返回列表
        </Button>
        
        <Space size="middle">
          <Tooltip title={isFavorite ? '取消收藏' : '添加收藏'}>
            <Button 
              icon={isFavorite ? <StarFilled /> : <StarOutlined />}
              onClick={handleFavoriteToggle}
              className={isFavorite ? 'text-cityu-gold border-cityu-gold' : ''}
            />
          </Tooltip>
          <Tooltip title="分享文档">
            <Button icon={<ShareAltOutlined />} onClick={handleShare} />
          </Tooltip>
          <Tooltip title="编辑文档">
            <Button icon={<EditOutlined />} onClick={handleEdit} />
          </Tooltip>
          <Tooltip title="删除文档">
            <Button icon={<DeleteOutlined />} danger onClick={handleDelete} />
          </Tooltip>
        </Space>
      </div>

      <Row gutter={24}>
        {/* 主内容区域 */}
        <Col xs={24} lg={18}>
          <Card className="mb-6">
            {/* 文档标题和元信息 */}
            <div className="mb-6">
              <Title level={1} className="text-cityu-blue mb-4">
                {document.title}
              </Title>
              
              <div className="flex flex-wrap items-center gap-4 mb-4 text-gray-600">
                <Space>
                  <CalendarOutlined />
                  <Text>创建于 {formatDate(document.createdAt)}</Text>
                </Space>
                <Space>
                  <CalendarOutlined />
                  <Text>更新于 {formatDate(document.updatedAt)}</Text>
                </Space>
                <Space>
                  <EyeOutlined />
                  <Text>{document.views || 0} 次查看</Text>
                </Space>
                <Space>
                  <FileTextOutlined />
                  <Text>{document.content.length} 字符</Text>
                </Space>
              </div>

              {/* 标签 */}
              <div className="mb-6">
                <Space wrap>
                  {document.tags.map((tag, index) => (
                    <Tag 
                      key={index} 
                      color={getTagColor(tag)}
                      className="px-3 py-1"
                    >
                      <TagOutlined className="mr-1" />
                      {tag}
                    </Tag>
                  ))}
                </Space>
              </div>

              {/* 摘要 */}
              {document.summary && (
                <div className="mb-6 p-4 bg-cityu-light-blue rounded-lg">
                  <Title level={5} className="text-cityu-blue mb-2">
                    文档摘要
                  </Title>
                  <Paragraph className="text-gray-700 mb-0">
                    {document.summary}
                  </Paragraph>
                </div>
              )}
            </div>

            <Divider />

            {/* 文档内容 */}
            <div className="markdown-content">
              <ReactMarkdown
                remarkPlugins={[remarkGfm, remarkWikiLink]}
                components={{
                  a: ({ node, ...props }) => {
                    if (props.href && props.href.startsWith('[[') && props.href.endsWith(']]')) {
                      return (
                        <span 
                          className="wiki-link cursor-pointer"
                          onClick={() => {
                            const linkText = props.href.slice(2, -2);
                            const linkedDoc = documents.find(doc => 
                              doc.title.toLowerCase().includes(linkText.toLowerCase())
                            );
                            if (linkedDoc) {
                              onDocumentSelect(linkedDoc);
                            } else {
                              message.info(`未找到文档: ${linkText}`);
                            }
                          }}
                        >
                          {props.children}
                        </span>
                      );
                    }
                    return <a {...props} target="_blank" rel="noopener noreferrer" />;
                  }
                }}
              >
                {document.content}
              </ReactMarkdown>
            </div>
          </Card>
        </Col>

        {/* 侧边栏 */}
        <Col xs={24} lg={6}>
          {/* 相关文档 */}
          {relatedDocs.length > 0 && (
            <Card 
              title="相关文档" 
              size="small"
              className="mb-4"
            >
              <div className="space-y-3">
                {relatedDocs.map(doc => (
                  <div 
                    key={doc.id}
                    className="p-3 border border-gray-200 rounded-lg cursor-pointer hover:border-cityu-gold hover:bg-cityu-light-blue transition-all"
                    onClick={() => onDocumentSelect(doc)}
                  >
                    <Title level={5} className="mb-1 text-cityu-blue line-clamp-2">
                      {doc.title}
                    </Title>
                    <Text className="text-gray-600 text-sm">
                      {formatDate(doc.updatedAt)}
                    </Text>
                    <div className="mt-2">
                      {doc.tags.slice(0, 2).map((tag, index) => (
                        <Tag key={index} size="small" color={getTagColor(tag)}>
                          {tag}
                        </Tag>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          )}

          {/* 文档统计 */}
          <Card title="文档信息" size="small">
            <div className="space-y-3">
              <div className="flex justify-between">
                <Text>字符数</Text>
                <Text strong>{document.content.length}</Text>
              </div>
              <div className="flex justify-between">
                <Text>段落数</Text>
                <Text strong>{document.content.split('\n\n').length}</Text>
              </div>
              <div className="flex justify-between">
                <Text>标签数</Text>
                <Text strong>{document.tags.length}</Text>
              </div>
              <div className="flex justify-between">
                <Text>查看次数</Text>
                <Text strong>{document.views || 0}</Text>
              </div>
            </div>
          </Card>
        </Col>
      </Row>
    </div>
  );
};

export default DocumentViewer;