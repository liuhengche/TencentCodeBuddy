import React, { useState, useEffect } from 'react';
import { Layout, Menu, Typography, Breadcrumb, message } from 'antd';
import { 
  BookOutlined, 
  FolderOutlined, 
  FileTextOutlined,
  HomeOutlined,
  SearchOutlined,
  StarOutlined,
  SettingOutlined
} from '@ant-design/icons';
import KnowledgeList from './components/KnowledgeList';
import DocumentViewer from './components/DocumentViewer';
import SearchPanel from './components/SearchPanel';
import { mockDocuments, mockFolders } from './data/mockData';
import './App.css';

const { Header, Sider, Content } = Layout;
const { Title } = Typography;

function App() {
  const [collapsed, setCollapsed] = useState(false);
  const [selectedDoc, setSelectedDoc] = useState(null);
  const [currentFolder, setCurrentFolder] = useState('all');
  const [searchVisible, setSearchVisible] = useState(false);
  const [documents, setDocuments] = useState(mockDocuments);
  const [folders, setFolders] = useState(mockFolders);

  useEffect(() => {
    message.success('欢迎使用城大知识中心！');
  }, []);

  const handleDocumentSelect = (doc) => {
    setSelectedDoc(doc);
  };

  const handleFolderSelect = (folderId) => {
    setCurrentFolder(folderId);
    setSelectedDoc(null);
  };

  const handleSearch = (searchTerm) => {
    if (!searchTerm.trim()) {
      setDocuments(mockDocuments);
      return;
    }
    
    const filtered = mockDocuments.filter(doc => 
      doc.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      doc.content.toLowerCase().includes(searchTerm.toLowerCase()) ||
      doc.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()))
    );
    
    setDocuments(filtered);
    message.info(`找到 ${filtered.length} 个相关文档`);
  };

  const filteredDocuments = currentFolder === 'all' 
    ? documents 
    : documents.filter(doc => doc.folderId === currentFolder);

  const menuItems = [
    {
      key: 'all',
      icon: <HomeOutlined />,
      label: '全部文档',
    },
    {
      key: 'search',
      icon: <SearchOutlined />,
      label: '搜索',
    },
    {
      key: 'folders',
      icon: <FolderOutlined />,
      label: '文件夹',
      children: folders.map(folder => ({
        key: folder.id,
        icon: <FolderOutlined />,
        label: folder.name,
      })),
    },
    {
      key: 'favorites',
      icon: <StarOutlined />,
      label: '收藏夹',
    },
    {
      key: 'settings',
      icon: <SettingOutlined />,
      label: '设置',
    },
  ];

  const handleMenuClick = ({ key }) => {
    if (key === 'search') {
      setSearchVisible(!searchVisible);
    } else if (key === 'favorites') {
      const favoritesDocs = mockDocuments.filter(doc => doc.isFavorite);
      setDocuments(favoritesDocs);
      setCurrentFolder('favorites');
      message.info(`显示 ${favoritesDocs.length} 个收藏文档`);
    } else if (key === 'settings') {
      message.info('设置功能开发中...');
    } else if (folders.find(f => f.id === key)) {
      handleFolderSelect(key);
    } else if (key === 'all') {
      setCurrentFolder('all');
      setDocuments(mockDocuments);
    }
  };

  const getCurrentFolderName = () => {
    if (currentFolder === 'all') return '全部文档';
    if (currentFolder === 'favorites') return '收藏夹';
    const folder = folders.find(f => f.id === currentFolder);
    return folder ? folder.name : '未知文件夹';
  };

  return (
    <Layout className="min-h-screen">
      <Header className="bg-cityu-blue shadow-lg">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <BookOutlined className="text-cityu-gold text-2xl" />
            <Title level={3} className="text-white m-0 font-bold">
              CityU Knowledge Hub
            </Title>
            <span className="text-cityu-gold text-sm">城大知识中心</span>
          </div>
          <div className="text-white text-sm">
            香港城市大学 · 个人知识管理工具
          </div>
        </div>
      </Header>

      <Layout>
        <Sider 
          collapsible 
          collapsed={collapsed} 
          onCollapse={setCollapsed}
          className="bg-white shadow-lg"
          width={280}
        >
          <Menu
            mode="inline"
            selectedKeys={[currentFolder]}
            items={menuItems}
            onClick={handleMenuClick}
            className="border-r-0 mt-4"
          />
        </Sider>

        <Layout className="p-6">
          <Breadcrumb className="mb-4">
            <Breadcrumb.Item>
              <HomeOutlined />
            </Breadcrumb.Item>
            <Breadcrumb.Item>
              <FolderOutlined />
              {getCurrentFolderName()}
            </Breadcrumb.Item>
            {selectedDoc && (
              <Breadcrumb.Item>
                <FileTextOutlined />
                {selectedDoc.title}
              </Breadcrumb.Item>
            )}
          </Breadcrumb>

          <Content className="bg-white rounded-lg shadow-sm p-6">
            {searchVisible && (
              <SearchPanel 
                onSearch={handleSearch}
                onClose={() => setSearchVisible(false)}
              />
            )}
            
            {selectedDoc ? (
              <DocumentViewer 
                document={selectedDoc} 
                onBack={() => setSelectedDoc(null)}
                documents={documents}
                onDocumentSelect={handleDocumentSelect}
              />
            ) : (
              <KnowledgeList 
                documents={filteredDocuments}
                folders={folders}
                currentFolder={currentFolder}
                onDocumentSelect={handleDocumentSelect}
                onFolderSelect={handleFolderSelect}
              />
            )}
          </Content>
        </Layout>
      </Layout>
    </Layout>
  );
}

export default App;