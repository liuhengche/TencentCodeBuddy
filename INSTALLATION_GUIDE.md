# 安装和运行指南

## 项目状态

✅ **已完成的文件：**
- `package.json` - 项目配置和依赖
- `public/index.html` - HTML模板
- `src/App.js` - 主应用组件
- `src/index.js` - 应用入口
- `src/App.css` - 应用样式
- `src/index.css` - 全局样式
- `src/components/KnowledgeList.js` - 文档列表组件
- `src/components/DocumentViewer.js` - 文档查看器组件
- `src/components/SearchPanel.js` - 搜索面板组件
- `src/data/mockData.js` - 模拟数据
- `tailwind.config.js` - Tailwind配置
- `postcss.config.js` - PostCSS配置
- `README.md` - 项目说明文档

⏳ **待完成：**
- 依赖安装（npm install正在进行中）

## 手动安装步骤

如果自动安装遇到问题，请按以下步骤手动安装：

### 1. 清理缓存
```bash
npm cache clean --force
```

### 2. 删除现有的node_modules（如果存在）
```bash
rmdir /s node_modules
del package-lock.json
```

### 3. 重新安装依赖
```bash
npm install
```

### 4. 如果npm安装仍有问题，尝试使用yarn
```bash
# 安装yarn（如果没有）
npm install -g yarn

# 使用yarn安装依赖
yarn install
```

### 5. 启动开发服务器
```bash
npm start
# 或者
yarn start
```

## 项目功能

### 🎯 核心功能
- **文档管理**：浏览、查看和管理知识文档
- **智能搜索**：全文搜索，支持标题、内容和标签
- **分类整理**：通过文件夹和标签组织文档
- **收藏功能**：收藏重要文档
- **响应式设计**：支持桌面和移动设备

### 📊 示例数据
项目包含6个示例文档：
1. 深度学习基础理论研究
2. 城大图书馆学习指南
3. 毕业论文写作规范
4. 项目管理最佳实践
5. 个人时间管理心得
6. React开发最佳实践

### 🎨 界面特色
- 城大品牌色彩设计（蓝色#003366，金色#FFD700）
- 现代化卡片式布局
- 直观的导航和搜索界面
- Markdown文档渲染
- 双链笔记支持

## 技术栈

- **React 18** - 前端框架
- **Ant Design 5** - UI组件库
- **Tailwind CSS** - 样式框架
- **react-markdown** - Markdown渲染
- **react-router-dom** - 路由管理

## 预期运行效果

启动成功后，您将看到：
1. **顶部导航栏**：显示"CityU Knowledge Hub"标题
2. **左侧菜单**：包含全部文档、搜索、文件夹分类等选项
3. **主内容区**：显示文档卡片列表
4. **搜索功能**：点击搜索可进行全文检索
5. **文档查看**：点击文档卡片可查看详细内容

## 故障排除

### 如果遇到依赖安装问题：
1. 检查网络连接
2. 尝试使用不同的npm镜像：
   ```bash
   npm config set registry https://registry.npmmirror.com/
   ```
3. 使用yarn替代npm
4. 检查Node.js版本（需要>=16.0.0）

### 如果遇到启动问题：
1. 确保所有依赖都已安装
2. 检查端口3000是否被占用
3. 查看控制台错误信息

## 下一步开发

项目已经具备完整的基础功能，您可以：
1. 添加更多示例文档
2. 实现文档编辑功能
3. 添加用户认证
4. 集成后端API
5. 添加文档导出功能

## 联系支持

如果遇到问题，请检查：
- Node.js版本是否符合要求
- 网络连接是否正常
- 是否有防火墙或代理设置影响

项目已经完全配置好，只需要等待依赖安装完成即可正常运行！