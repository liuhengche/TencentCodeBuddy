# CityU Knowledge Hub - 城大知识中心

香港城市大学个人知识管理工具，帮助学生和研究人员更好地组织、管理和分享知识文档。

## 功能特性

- 📚 **文档管理**：支持Markdown格式的知识文档管理
- 🗂️ **分类整理**：通过文件夹和标签系统组织文档
- 🔍 **智能搜索**：全文搜索，支持标题、内容和标签搜索
- ⭐ **收藏功能**：收藏重要文档，快速访问
- 🎨 **现代界面**：基于Ant Design的美观用户界面
- 📱 **响应式设计**：支持桌面和移动设备
- 🔗 **双链笔记**：支持文档间的双向链接

## 技术栈

- **前端框架**：React 18
- **UI组件库**：Ant Design 5
- **样式方案**：Tailwind CSS
- **Markdown渲染**：react-markdown
- **路由管理**：React Router
- **构建工具**：Create React App

## 快速开始

### 环境要求

- Node.js >= 16.0.0
- npm >= 8.0.0

### 安装依赖

```bash
npm install
```

### 启动开发服务器

```bash
npm start
```

应用将在 http://localhost:3000 启动

### 构建生产版本

```bash
npm run build
```

## 项目结构

```
src/
├── components/          # React组件
│   ├── DocumentViewer.js   # 文档查看器
│   ├── KnowledgeList.js    # 文档列表
│   └── SearchPanel.js      # 搜索面板
├── data/               # 数据文件
│   └── mockData.js         # 模拟数据
├── App.js              # 主应用组件
├── App.css             # 应用样式
├── index.js            # 应用入口
└── index.css           # 全局样式
```

## 使用指南

### 文档管理

1. **查看文档**：在主界面点击文档卡片查看详细内容
2. **搜索文档**：点击搜索按钮，输入关键词搜索
3. **分类浏览**：通过左侧菜单按文件夹浏览文档
4. **收藏文档**：点击星标图标收藏重要文档

### 搜索功能

- **关键词搜索**：搜索文档标题和内容
- **标签搜索**：点击热门标签快速筛选
- **搜索历史**：自动保存搜索历史，方便重复查找

### 文档查看

- **Markdown渲染**：支持完整的Markdown语法
- **双链笔记**：支持 `[[文档标题]]` 格式的内部链接
- **相关文档**：自动推荐相关文档
- **文档统计**：显示字符数、段落数等统计信息

## 自定义配置

### 主题颜色

项目使用城大的品牌色彩：

- 主色调：`#003366` (城大蓝)
- 辅助色：`#FFD700` (城大金)
- 浅色调：`#E6F3FF` (浅蓝)

可以在 `tailwind.config.js` 中修改这些颜色。

### 添加新文档

在 `src/data/mockData.js` 中添加新的文档数据：

```javascript
{
  id: 'unique-id',
  title: '文档标题',
  content: '# Markdown内容',
  summary: '文档摘要',
  tags: ['标签1', '标签2'],
  folderId: 'folder-id',
  createdAt: '2024-03-01T10:00:00Z',
  updatedAt: '2024-03-01T10:00:00Z',
  views: 0,
  isFavorite: false,
  author: '作者',
  category: '分类'
}
```

## 开发指南

### 添加新组件

1. 在 `src/components/` 目录下创建新组件
2. 使用函数式组件和Hooks
3. 遵循Ant Design的设计规范
4. 添加适当的PropTypes或TypeScript类型

### 样式开发

- 优先使用Tailwind CSS工具类
- 自定义样式写在对应的CSS文件中
- 遵循BEM命名规范
- 保持响应式设计

### 状态管理

- 简单状态使用useState
- 复杂状态考虑useReducer
- 全局状态使用Context API
- 异步操作使用useEffect

## 部署

### 构建应用

```bash
npm run build
```

### 部署到静态服务器

构建完成后，将 `build` 文件夹的内容部署到任何静态文件服务器。

### 环境变量

创建 `.env` 文件配置环境变量：

```
REACT_APP_API_URL=https://api.example.com
REACT_APP_VERSION=1.0.0
```

## 贡献指南

1. Fork 项目
2. 创建功能分支 (`git checkout -b feature/AmazingFeature`)
3. 提交更改 (`git commit -m 'Add some AmazingFeature'`)
4. 推送到分支 (`git push origin feature/AmazingFeature`)
5. 开启 Pull Request

## 许可证

本项目采用 MIT 许可证 - 查看 [LICENSE](LICENSE) 文件了解详情。

## 联系方式

- 项目维护者：CityU Knowledge Hub Team
- 邮箱：knowledge-hub@cityu.edu.hk
- 项目地址：https://github.com/cityu/knowledge-hub

## 更新日志

### v1.0.0 (2024-03-12)

- ✨ 初始版本发布
- 📚 基础文档管理功能
- 🔍 搜索和筛选功能
- 🎨 现代化用户界面
- 📱 响应式设计支持

---

**香港城市大学 · 个人知识管理工具**