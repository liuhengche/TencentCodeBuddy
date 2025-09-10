import React, { useState, useEffect } from 'react';
import { 
  Input, 
  Card, 
  Button, 
  Space, 
  Tag, 
  Typography,
  Divider,
  Empty
} from 'antd';
import { 
  SearchOutlined, 
  CloseOutlined,
  FilterOutlined,
  TagOutlined
} from '@ant-design/icons';

const { Title, Text } = Typography;
const { Search } = Input;

const SearchPanel = ({ onSearch, onClose }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [searchHistory, setSearchHistory] = useState([]);
  const [popularTags] = useState([
    '学习', '研究', '项目', '笔记', '重要', '城大', '待办', '完成'
  ]);

  useEffect(() => {
    // 从本地存储加载搜索历史
    const history = localStorage.getItem('searchHistory');
    if (history) {
      setSearchHistory(JSON.parse(history));
    }
  }, []);

  const handleSearch = (value) => {
    if (!value.trim()) return;
    
    // 更新搜索历史
    const newHistory = [value, ...searchHistory.filter(item => item !== value)].slice(0, 10);
    setSearchHistory(newHistory);
    localStorage.setItem('searchHistory', JSON.stringify(newHistory));
    
    onSearch(value);
    setSearchTerm('');
  };

  const handleTagSearch = (tag) => {
    handleSearch(tag);
  };

  const handleHistorySearch = (term) => {
    handleSearch(term);
  };

  const clearHistory = () => {
    setSearchHistory([]);
    localStorage.removeItem('searchHistory');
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

  return (
    <Card 
      className="mb-6 search-panel"
      title={
        <div className="flex items-center justify-between">
          <Space>
            <SearchOutlined className="text-cityu-blue" />
            <Title level={4} className="mb-0 text-cityu-blue">
              智能搜索
            </Title>
          </Space>
          <Button 
            type="text" 
            icon={<CloseOutlined />} 
            onClick={onClose}
            className="text-gray-500 hover:text-cityu-blue"
          />
        </div>
      }
    >
      {/* 搜索输入框 */}
      <div className="mb-6">
        <Search
          placeholder="搜索文档标题、内容或标签..."
          allowClear
          enterButton={
            <Button type="primary" icon={<SearchOutlined />}>
              搜索
            </Button>
          }
          size="large"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          onSearch={handleSearch}
          className="search-input"
        />
        <Text className="text-gray-500 text-sm mt-2 block">
          支持关键词搜索，可搜索标题、内容和标签
        </Text>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* 热门标签 */}
        <div>
          <div className="flex items-center mb-3">
            <TagOutlined className="text-cityu-blue mr-2" />
            <Title level={5} className="mb-0">热门标签</Title>
          </div>
          <div className="space-y-2">
            <div className="flex flex-wrap gap-2">
              {popularTags.map(tag => (
                <Tag
                  key={tag}
                  color={getTagColor(tag)}
                  className="cursor-pointer hover:scale-105 transition-transform px-3 py-1"
                  onClick={() => handleTagSearch(tag)}
                >
                  {tag}
                </Tag>
              ))}
            </div>
          </div>
        </div>

        {/* 搜索历史 */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center">
              <FilterOutlined className="text-cityu-blue mr-2" />
              <Title level={5} className="mb-0">搜索历史</Title>
            </div>
            {searchHistory.length > 0 && (
              <Button 
                type="text" 
                size="small" 
                onClick={clearHistory}
                className="text-gray-500 hover:text-cityu-blue"
              >
                清空
              </Button>
            )}
          </div>
          
          {searchHistory.length > 0 ? (
            <div className="space-y-2">
              {searchHistory.map((term, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between p-2 bg-gray-50 rounded-lg cursor-pointer hover:bg-cityu-light-blue transition-colors"
                  onClick={() => handleHistorySearch(term)}
                >
                  <Text className="text-gray-700">{term}</Text>
                  <SearchOutlined className="text-gray-400" />
                </div>
              ))}
            </div>
          ) : (
            <Empty 
              image={Empty.PRESENTED_IMAGE_SIMPLE}
              description="暂无搜索历史"
              className="py-4"
            />
          )}
        </div>
      </div>

      <Divider />

      {/* 搜索提示 */}
      <div className="bg-cityu-light-blue p-4 rounded-lg">
        <Title level={5} className="text-cityu-blue mb-2">
          搜索技巧
        </Title>
        <div className="space-y-1 text-sm text-gray-600">
          <div>• 使用关键词搜索文档标题和内容</div>
          <div>• 点击标签快速筛选相关文档</div>
          <div>• 搜索历史会自动保存，方便重复查找</div>
          <div>• 支持中英文混合搜索</div>
        </div>
      </div>
    </Card>
  );
};

export default SearchPanel;