// 模拟文件夹数据
export const mockFolders = [
  {
    id: 'academic',
    name: '学术研究',
    description: '学术论文、研究笔记和相关资料',
    color: '#1890ff',
    icon: 'book',
    createdAt: '2024-01-15T10:00:00Z',
    updatedAt: '2024-03-10T15:30:00Z'
  },
  {
    id: 'projects',
    name: '项目管理',
    description: '各类项目的规划、进度和总结文档',
    color: '#52c41a',
    icon: 'project',
    createdAt: '2024-01-20T09:00:00Z',
    updatedAt: '2024-03-08T11:20:00Z'
  },
  {
    id: 'learning',
    name: '学习笔记',
    description: '课程笔记、学习心得和知识总结',
    color: '#722ed1',
    icon: 'read',
    createdAt: '2024-02-01T14:00:00Z',
    updatedAt: '2024-03-12T09:45:00Z'
  },
  {
    id: 'personal',
    name: '个人随笔',
    description: '个人思考、生活感悟和随笔记录',
    color: '#fa8c16',
    icon: 'edit',
    createdAt: '2024-02-10T16:00:00Z',
    updatedAt: '2024-03-05T13:15:00Z'
  }
];

// 模拟文档数据
export const mockDocuments = [
  {
    id: 'doc1',
    title: '深度学习基础理论研究',
    content: `# 深度学习基础理论研究

## 概述

深度学习作为机器学习的一个重要分支，在近年来取得了突破性进展。本文档整理了深度学习的基础理论知识。

## 神经网络基础

### 感知机模型
感知机是神经网络的基础单元，由以下组件构成：
- **输入层**：接收外部数据
- **权重**：调节输入信号的强度
- **激活函数**：决定神经元是否被激活

### 多层感知机
多层感知机（MLP）是最基本的深度学习模型：

\`\`\`python
import numpy as np
import tensorflow as tf

# 构建简单的MLP模型
model = tf.keras.Sequential([
    tf.keras.layers.Dense(128, activation='relu', input_shape=(784,)),
    tf.keras.layers.Dropout(0.2),
    tf.keras.layers.Dense(10, activation='softmax')
])
\`\`\`

## 反向传播算法

反向传播是训练神经网络的核心算法：

1. **前向传播**：计算网络输出
2. **损失计算**：比较预测值与真实值
3. **反向传播**：计算梯度
4. **参数更新**：使用梯度下降更新权重

## 常见激活函数

| 函数名 | 公式 | 特点 |
|--------|------|------|
| Sigmoid | σ(x) = 1/(1+e^(-x)) | 输出范围(0,1) |
| ReLU | f(x) = max(0,x) | 计算简单，解决梯度消失 |
| Tanh | tanh(x) = (e^x-e^(-x))/(e^x+e^(-x)) | 输出范围(-1,1) |

## 优化算法

### 梯度下降变种
- **SGD**：随机梯度下降
- **Adam**：自适应矩估计
- **RMSprop**：均方根传播

### 学习率调度
学习率的选择对模型训练至关重要：
- 过大：可能导致震荡
- 过小：收敛速度慢

## 正则化技术

### Dropout
随机丢弃部分神经元，防止过拟合：

\`\`\`python
# Dropout层的使用
tf.keras.layers.Dropout(0.5)
\`\`\`

### 批量归一化
标准化每一层的输入，加速训练：

\`\`\`python
# 批量归一化
tf.keras.layers.BatchNormalization()
\`\`\`

## 卷积神经网络（CNN）

CNN特别适用于图像处理任务：

### 卷积层
- **卷积核**：特征提取器
- **步长**：控制滑动距离
- **填充**：保持特征图尺寸

### 池化层
- **最大池化**：取局部最大值
- **平均池化**：取局部平均值

## 循环神经网络（RNN）

RNN适用于序列数据处理：

### LSTM
长短期记忆网络解决了传统RNN的梯度消失问题：
- **遗忘门**：决定丢弃信息
- **输入门**：决定存储信息
- **输出门**：决定输出信息

### GRU
门控循环单元是LSTM的简化版本。

## 注意力机制

注意力机制让模型能够关注输入的重要部分：

### Self-Attention
自注意力机制是Transformer的核心：

\`\`\`python
# 简化的自注意力计算
def self_attention(Q, K, V):
    scores = tf.matmul(Q, K, transpose_b=True)
    weights = tf.nn.softmax(scores)
    output = tf.matmul(weights, V)
    return output
\`\`\`

## 实践建议

1. **数据预处理**：标准化、归一化
2. **模型选择**：根据任务选择合适架构
3. **超参数调优**：网格搜索、贝叶斯优化
4. **模型评估**：交叉验证、测试集评估

## 参考资料

- [[神经网络与深度学习]] - 邱锡鹏
- [[Deep Learning]] - Ian Goodfellow
- [[Pattern Recognition and Machine Learning]] - Christopher Bishop

## 总结

深度学习理论涉及多个方面，需要系统性学习和实践。掌握基础理论对于深入理解和应用深度学习技术至关重要。

---
*最后更新：2024年3月12日*`,
    summary: '深度学习基础理论的系统性整理，包括神经网络基础、反向传播算法、激活函数、优化算法、正则化技术、CNN、RNN和注意力机制等核心概念。',
    tags: ['学习', '研究', '深度学习', '神经网络', '机器学习', '城大'],
    folderId: 'academic',
    createdAt: '2024-03-01T10:00:00Z',
    updatedAt: '2024-03-12T15:30:00Z',
    views: 156,
    isFavorite: true,
    author: '张同学',
    category: '学术研究'
  },
  {
    id: 'doc2',
    title: '城大图书馆学习指南',
    content: `# 香港城市大学图书馆学习指南

## 图书馆概况

香港城市大学图书馆是学校的学术心脏，为师生提供丰富的学习资源和优质的学习环境。

## 开放时间

### 主图书馆
- **周一至周五**：8:00 AM - 12:00 AM
- **周六**：9:00 AM - 10:00 PM  
- **周日**：10:00 AM - 12:00 AM

### 法律图书馆
- **周一至周五**：9:00 AM - 10:00 PM
- **周六**：10:00 AM - 6:00 PM
- **周日**：12:00 PM - 10:00 PM

## 楼层分布

### B1层 - 地下一层
- **24小时学习区**：提供全天候学习空间
- **小组讨论室**：需要预约
- **打印复印区**：自助服务

### G层 - 地面层
- **服务台**：咨询和借还书服务
- **新书展示区**：最新到馆图书
- **休闲阅读区**：报纸杂志

### 1层
- **参考书区**：不外借的参考资料
- **期刊区**：学术期刊和杂志
- **电子资源区**：计算机和数据库访问

### 2层
- **中文图书区**：中文学术图书
- **安静学习区**：个人学习空间
- **研究生学习室**：需学生证进入

### 3层
- **英文图书区**：英文学术图书
- **特藏区**：珍贵图书和手稿
- **多媒体区**：视听资料

## 学习空间类型

### 个人学习区
- **安静区域**：禁止交谈
- **普通区域**：允许轻声交谈
- **24小时区域**：全天开放

### 小组学习区
- **小组讨论室**：2-6人使用
- **研讨室**：6-12人使用
- **多媒体室**：配备投影设备

## 预约系统

### 在线预约
1. 登录图书馆网站
2. 选择"空间预约"
3. 选择日期和时间
4. 确认预约信息

### 预约规则
- **提前预约**：最多提前7天
- **使用时长**：最长4小时
- **取消预约**：至少提前2小时

## 图书借阅

### 借阅权限
| 用户类型 | 借书数量 | 借阅期限 | 续借次数 |
|----------|----------|----------|----------|
| 本科生 | 10本 | 2周 | 2次 |
| 研究生 | 20本 | 4周 | 3次 |
| 教职工 | 50本 | 8周 | 5次 |

### 借阅流程
1. **查找图书**：使用在线目录
2. **定位图书**：记录索书号
3. **自助借阅**：使用自助借还机
4. **人工借阅**：服务台办理

## 电子资源

### 数据库访问
- **校园网内**：直接访问
- **校园网外**：VPN连接
- **移动设备**：专用APP

### 主要数据库
- **Web of Science**：学术文献检索
- **IEEE Xplore**：工程技术文献
- **JSTOR**：人文社科期刊
- **ProQuest**：学位论文数据库

## 学习技巧

### 高效学习方法
1. **制定计划**：明确学习目标
2. **选择环境**：根据需要选择区域
3. **时间管理**：使用番茄工作法
4. **定期休息**：避免疲劳学习

### 资源利用
- **参考咨询**：寻求图书馆员帮助
- **培训课程**：参加信息素养培训
- **学科指南**：查看专业资源指南

## 特色服务

### 研究支持
- **文献传递**：获取馆外资源
- **查收查引**：学术影响力分析
- **开题支持**：文献调研指导

### 技术支持
- **设备借用**：笔记本电脑、充电器
- **软件使用**：统计分析软件培训
- **3D打印**：创新实验室服务

## 注意事项

### 行为规范
- **保持安静**：在指定区域
- **爱护设施**：正确使用设备
- **禁止饮食**：除指定区域外
- **整理座位**：离开时收拾

### 违规处理
- **超期罚款**：每天每本2港币
- **损坏赔偿**：按原价赔偿
- **违规记录**：影响借阅权限

## 联系方式

### 服务台
- **电话**：+852 3442-7654
- **邮箱**：library@cityu.edu.hk
- **微信**：CityU_Library

### 在线咨询
- **实时聊天**：工作时间内
- **邮件咨询**：24小时内回复
- **预约咨询**：深度学术支持

## 实用链接

- [图书馆主页](https://www.cityu.edu.hk/lib/)
- [在线目录](https://library.cityu.edu.hk)
- [空间预约](https://booking.cityu.edu.hk)
- [电子资源](https://databases.cityu.edu.hk)

---
*更新时间：2024年3月10日*`,
    summary: '香港城市大学图书馆的全面使用指南，包括开放时间、楼层分布、学习空间、预约系统、借阅规则、电子资源和特色服务等实用信息。',
    tags: ['城大', '图书馆', '学习', '指南', '实用'],
    folderId: 'learning',
    createdAt: '2024-02-15T14:00:00Z',
    updatedAt: '2024-03-10T11:20:00Z',
    views: 89,
    isFavorite: true,
    author: '李同学',
    category: '学习指南'
  },
  {
    id: 'doc3',
    title: '毕业论文写作规范',
    content: `# 毕业论文写作规范

## 论文结构

### 基本组成部分
1. **封面**：包含论文题目、作者信息、指导教师等
2. **摘要**：中英文摘要，各300-500字
3. **目录**：章节标题和页码
4. **正文**：论文主体内容
5. **参考文献**：引用的文献资料
6. **附录**：补充材料（如需要）

### 正文结构
- **引言**：研究背景、目的、意义
- **文献综述**：相关研究现状
- **研究方法**：研究设计和方法
- **结果与分析**：研究发现和讨论
- **结论**：总结和展望

## 格式要求

### 页面设置
- **纸张**：A4纸
- **页边距**：上下2.5cm，左右2cm
- **行距**：1.5倍行距
- **字体**：中文宋体，英文Times New Roman

### 标题格式
- **一级标题**：黑体，16号，居中
- **二级标题**：黑体，14号，左对齐
- **三级标题**：黑体，12号，左对齐
- **正文**：宋体，12号

### 图表规范
- **图片**：居中放置，下方标注图号和图题
- **表格**：居中放置，上方标注表号和表题
- **编号**：按章节编号，如图1-1、表2-1

## 引用规范

### 文内引用
- **直接引用**：使用引号，标注页码
- **间接引用**：转述观点，标注出处
- **多个作者**：(张三，李四，2023)
- **单个作者**：(王五，2023)

### 参考文献格式

#### 期刊文章
张三，李四. 深度学习在自然语言处理中的应用[J]. 计算机科学，2023，50(3): 15-22.

#### 图书
王五. 机器学习理论与实践[M]. 北京：清华大学出版社，2023.

#### 会议论文
赵六. 基于Transformer的文本分类方法[C]//第十届自然语言处理会议论文集. 上海，2023: 45-52.

#### 网络资源
钱七. 人工智能发展趋势[EB/OL]. (2023-03-01)[2023-03-15]. https://example.com

## 写作技巧

### 语言表达
- **准确性**：用词准确，表达清晰
- **简洁性**：避免冗余，言简意赅
- **逻辑性**：结构清晰，层次分明
- **客观性**：避免主观臆断

### 段落组织
- **主题句**：每段开头明确主题
- **支撑句**：提供证据和论证
- **过渡句**：连接段落和章节
- **总结句**：概括段落要点

## 常见问题

### 内容问题
- **主题不明确**：缺乏清晰的研究问题
- **结构混乱**：章节安排不合理
- **论证不足**：缺乏有力的证据支持
- **创新性不够**：缺乏新的见解或发现

### 格式问题
- **引用不规范**：格式不统一或信息不全
- **图表不清晰**：质量差或标注不明
- **字体不统一**：混用不同字体和字号
- **页码错误**：目录与正文页码不符

## 质量检查

### 内容检查清单
- [ ] 研究问题明确
- [ ] 文献综述全面
- [ ] 方法描述详细
- [ ] 结果分析深入
- [ ] 结论合理可信

### 格式检查清单
- [ ] 页面设置正确
- [ ] 标题格式统一
- [ ] 图表规范清晰
- [ ] 引用格式正确
- [ ] 参考文献完整

## 时间安排

### 写作进度规划
| 阶段 | 时间 | 主要任务 |
|------|------|----------|
| 准备阶段 | 1-2周 | 文献调研，确定大纲 |
| 初稿阶段 | 4-6周 | 完成各章节初稿 |
| 修改阶段 | 2-3周 | 内容修改和完善 |
| 定稿阶段 | 1周 | 格式调整和最终检查 |

### 里程碑节点
- **开题报告**：确定研究方向和方法
- **中期检查**：完成文献综述和方法部分
- **初稿完成**：完成论文主体内容
- **答辩准备**：准备答辩材料和演示

## 答辩准备

### 答辩材料
- **论文正本**：装订整齐的最终版本
- **PPT演示**：15-20分钟的汇报材料
- **答辩记录**：准备回答常见问题

### 演示技巧
- **时间控制**：严格控制在规定时间内
- **重点突出**：强调创新点和贡献
- **逻辑清晰**：按照论文结构组织
- **互动准备**：预期可能的提问

## 参考资源

### 写作指导书籍
- 《学术论文写作指南》
- 《研究方法与论文写作》
- 《如何写好学术论文》

### 在线资源
- [学术写作中心](https://writing.cityu.edu.hk)
- [论文格式模板](https://templates.cityu.edu.hk)
- [引用格式生成器](https://citation.cityu.edu.hk)

---
*最后更新：2024年3月08日*`,
    summary: '毕业论文写作的完整指南，涵盖论文结构、格式要求、引用规范、写作技巧、质量检查、时间安排和答辩准备等各个方面。',
    tags: ['学习', '论文', '写作', '规范', '毕业', '城大'],
    folderId: 'academic',
    createdAt: '2024-02-20T09:00:00Z',
    updatedAt: '2024-03-08T16:45:00Z',
    views: 234,
    isFavorite: false,
    author: '陈同学',
    category: '学术写作'
  },
  {
    id: 'doc4',
    title: '项目管理最佳实践',
    content: `# 项目管理最佳实践

## 项目管理概述

项目管理是运用专业知识、技能、工具和技术来满足项目要求的实践。有效的项目管理能够确保项目按时、按预算、按质量要求完成。

## 项目生命周期

### 启动阶段
- **项目章程**：定义项目目标和范围
- **利益相关者识别**：确定项目相关人员
- **可行性分析**：评估项目可行性
- **资源评估**：初步估算所需资源

### 规划阶段
- **工作分解结构（WBS）**：将项目分解为可管理的任务
- **进度计划**：制定详细的时间安排
- **资源计划**：确定人力、物力需求
- **风险管理计划**：识别和应对潜在风险

### 执行阶段
- **任务分配**：将工作分配给团队成员
- **进度监控**：跟踪项目进展
- **质量控制**：确保交付物符合要求
- **沟通管理**：保持有效的信息流通

### 监控阶段
- **绩效测量**：使用KPI监控项目表现
- **变更管理**：处理项目变更请求
- **问题解决**：及时处理出现的问题
- **报告制作**：定期向利益相关者汇报

### 收尾阶段
- **交付验收**：确认项目成果符合要求
- **文档归档**：整理项目文档和资料
- **经验总结**：提取项目经验教训
- **资源释放**：释放项目资源

## 核心管理领域

### 范围管理
- **需求收集**：全面了解项目需求
- **范围定义**：明确项目边界
- **范围控制**：防止范围蔓延

### 时间管理
- **活动定义**：识别项目活动
- **活动排序**：确定活动依赖关系
- **资源估算**：估算活动所需资源
- **进度制定**：创建项目进度计划

### 成本管理
- **成本估算**：预估项目总成本
- **预算制定**：分配成本到各个活动
- **成本控制**：监控实际支出

### 质量管理
- **质量规划**：制定质量标准
- **质量保证**：确保过程符合标准
- **质量控制**：检查交付物质量

## 项目管理工具

### 规划工具
- **甘特图**：可视化项目进度
- **网络图**：显示活动依赖关系
- **里程碑图**：标记重要节点
- **资源直方图**：显示资源使用情况

### 跟踪工具
- **仪表板**：实时显示项目状态
- **燃尽图**：显示剩余工作量
- **挣值分析**：综合评估项目绩效
- **风险登记册**：跟踪项目风险

### 协作工具
- **项目管理软件**：如Microsoft Project、Jira
- **协作平台**：如Slack、Teams
- **文档共享**：如SharePoint、Google Drive
- **视频会议**：如Zoom、Skype

## 团队管理

### 团队建设
- **角色定义**：明确每个成员的职责
- **技能评估**：了解团队成员能力
- **培训计划**：提升团队技能
- **激励机制**：保持团队积极性

### 沟通管理
- **沟通计划**：制定沟通策略
- **会议管理**：高效组织项目会议
- **报告制度**：建立定期报告机制
- **冲突解决**：处理团队内部冲突

### 绩效管理
- **目标设定**：设置清晰的绩效目标
- **进度跟踪**：监控个人和团队进展
- **反馈机制**：提供及时的绩效反馈
- **认可奖励**：表彰优秀表现

## 风险管理

### 风险识别
- **头脑风暴**：团队讨论潜在风险
- **检查清单**：使用标准风险清单
- **专家判断**：咨询领域专家
- **历史数据**：参考类似项目经验

### 风险分析
- **定性分析**：评估风险概率和影响
- **定量分析**：计算风险的数值影响
- **风险矩阵**：可视化风险等级
- **敏感性分析**：识别关键风险因素

### 风险应对
- **规避**：改变项目计划避免风险
- **转移**：将风险转移给第三方
- **减轻**：降低风险概率或影响
- **接受**：接受风险并制定应急计划

## 敏捷项目管理

### Scrum框架
- **产品负责人**：定义产品需求
- **Scrum Master**：促进团队协作
- **开发团队**：实现产品功能
- **Sprint**：固定时间的开发周期

### 敏捷实践
- **用户故事**：从用户角度描述需求
- **迭代开发**：短周期快速交付
- **每日站会**：同步团队进展
- **回顾会议**：持续改进过程

### 看板方法
- **可视化工作流**：使用看板展示任务状态
- **限制在制品**：控制同时进行的工作量
- **持续改进**：不断优化工作流程

## 项目成功因素

### 关键成功因素
1. **明确的目标**：清晰定义项目目标
2. **高层支持**：获得管理层支持
3. **合适的团队**：组建有能力的团队
4. **有效沟通**：保持良好的沟通
5. **风险管理**：主动识别和管理风险

### 常见失败原因
- **需求不明确**：项目目标模糊
- **范围蔓延**：项目范围不断扩大
- **资源不足**：人力或资金不够
- **沟通不畅**：信息传递有问题
- **变更频繁**：需求变更过于频繁

## 项目评估指标

### 进度指标
- **计划完成率**：按计划完成的任务比例
- **里程碑达成率**：按时达成的里程碑比例
- **关键路径偏差**：关键路径的时间偏差

### 成本指标
- **成本绩效指数（CPI）**：实际成本效率
- **进度绩效指数（SPI）**：进度执行效率
- **完工估算（EAC）**：项目完工预计总成本

### 质量指标
- **缺陷密度**：单位工作量的缺陷数
- **返工率**：需要返工的工作比例
- **客户满意度**：客户对项目成果的满意程度

## 最佳实践建议

### 项目启动
1. **充分的前期准备**：投入足够时间进行规划
2. **明确的项目章程**：获得正式的项目授权
3. **利益相关者参与**：让关键人员参与项目规划

### 项目执行
1. **定期检查点**：设置定期的项目检查点
2. **主动沟通**：主动与团队和利益相关者沟通
3. **灵活应变**：根据情况调整项目计划

### 项目收尾
1. **正式验收**：确保项目成果得到正式认可
2. **知识转移**：将项目知识转移给运营团队
3. **经验总结**：记录项目经验教训

## 工具推荐

### 项目管理软件
- **Microsoft Project**：功能全面的项目管理工具
- **Jira**：适合敏捷开发的项目管理
- **Trello**：简单易用的看板工具
- **Asana**：团队协作和任务管理

### 协作工具
- **Slack**：团队即时通讯
- **Microsoft Teams**：集成办公协作
- **Zoom**：视频会议和远程协作
- **Confluence**：知识管理和文档协作

---
*最后更新：2024年3月05日*`,
    summary: '项目管理的全面指南，涵盖项目生命周期、核心管理领域、团队管理、风险管理、敏捷方法、成功因素和最佳实践等内容。',
    tags: ['项目', '管理', '实践', '团队', '规划'],
    folderId: 'projects',
    createdAt: '2024-02-25T11:00:00Z',
    updatedAt: '2024-03-05T14:20:00Z',
    views: 167,
    isFavorite: false,
    author: '刘同学',
    category: '项目管理'
  },
  {
    id: 'doc5',
    title: '个人时间管理心得',
    content: `# 个人时间管理心得

## 前言

时间是最宝贵的资源，每个人每天都只有24小时。如何有效管理时间，提高工作和学习效率，是每个人都需要面对的挑战。经过多年的实践和摸索，我总结了一些个人的时间管理心得，希望能对大家有所帮助。

## 时间管理的重要性

### 为什么需要时间管理
- **提高效率**：合理安排时间，避免浪费
- **减少压力**：有序的安排让生活更从容
- **实现目标**：系统性地推进重要事项
- **平衡生活**：在工作和生活间找到平衡

### 时间管理的误区
- **完美主义**：追求完美的计划而不行动
- **过度规划**：计划过于详细反而束缚自己
- **忽视休息**：认为休息是浪费时间
- **一刀切**：用同样的方法处理所有事情

## 核心原则

### 帕累托法则（80/20法则）
80%的结果来自20%的努力。识别并专注于最重要的20%的活动。

**实践方法：**
- 列出所有任务
- 识别高价值活动
- 优先处理重要任务
- 减少或委托低价值活动

### 艾森豪威尔矩阵
根据重要性和紧急性将任务分为四个象限：

| | 紧急 | 不紧急 |
|---|---|---|
| **重要** | 象限1：立即处理 | 象限2：计划处理 |
| **不重要** | 象限3：委托处理 | 象限4：消除 |

**重点关注象限2**：重要但不紧急的事情，这是提高效率的关键。

### 番茄工作法
将工作时间分割为25分钟的专注时间段，中间休息5分钟。

**具体步骤：**
1. 选择一个任务
2. 设置25分钟计时器
3. 专注工作，避免干扰
4. 休息5分钟
5. 每4个番茄后长休息15-30分钟

## 实用工具和方法

### 时间记录
**目的：**了解时间的实际使用情况

**方法：**
- 使用时间追踪应用（如RescueTime、Toggl）
- 记录一周的时间使用
- 分析时间分配是否合理
- 识别时间浪费的环节

### GTD（Getting Things Done）
**核心思想：**将所有事情从大脑中清空，放入可信赖的系统中

**五个步骤：**
1. **收集**：记录所有想法和任务
2. **处理**：判断是否需要行动
3. **组织**：将任务分类整理
4. **回顾**：定期检查和更新
5. **执行**：根据情境选择行动

### 日程规划

#### 年度规划
- 设定年度目标
- 分解为季度目标
- 制定关键里程碑

#### 月度规划
- 回顾上月完成情况
- 设定本月重点任务
- 安排重要活动和截止日期

#### 周计划
- 每周日制定下周计划
- 安排重要任务到具体时间
- 预留缓冲时间处理突发事件

#### 日计划
- 前一晚或当天早上制定
- 列出3-5个重要任务
- 安排具体的时间块

## 提高专注力的技巧

### 环境管理
- **整洁的工作空间**：减少视觉干扰
- **合适的温度和光线**：创造舒适环境
- **减少噪音**：使用耳机或选择安静场所
- **准备必需品**：避免中途寻找工具

### 数字断舍离
- **关闭通知**：工作时关闭非必要通知
- **使用专注应用**：如Forest、Freedom
- **设置手机静音**：避免被打扰
- **清理桌面**：保持电脑桌面整洁

### 精力管理
- **识别高效时段**：找到自己的黄金时间
- **匹配任务类型**：在合适时间做合适的事
- **定期休息**：避免长时间连续工作
- **保持健康**：充足睡眠、适量运动、健康饮食

## 处理干扰和拖延

### 常见干扰源
- **社交媒体**：无意识地刷手机
- **邮件和消息**：频繁检查通讯工具
- **会议过多**：参加不必要的会议
- **完美主义**：过度纠结细节

### 应对策略
- **设定边界**：明确工作和休息时间
- **批量处理**：集中时间处理同类任务
- **学会说不**：拒绝不重要的请求
- **设置提醒**：使用工具提醒重要任务

### 克服拖延
- **分解任务**：将大任务分解为小步骤
- **设定截止日期**：给自己创造紧迫感
- **寻找动机**：明确完成任务的意义
- **奖励机制**：完成任务后给自己奖励

## 工作与生活平衡

### 设定边界
- **明确工作时间**：避免工作时间无限延长
- **保护个人时间**：为家庭和兴趣留出时间
- **学会断线**：下班后不处理工作邮件
- **定期休假**：给自己充电的时间

### 健康管理
- **规律作息**：保持固定的睡眠时间
- **适量运动**：每周至少3次运动
- **健康饮食**：避免垃圾食品，多吃蔬果
- **压力管理**：学会放松和减压技巧

### 人际关系
- **家庭时间**：每天与家人有质量时间
- **朋友聚会**：定期与朋友见面交流
- **社交活动**：参加有意义的社交活动
- **独处时间**：给自己思考和反省的时间

## 持续改进

### 定期回顾
- **每日回顾**：睡前回顾当天完成情况
- **每周回顾**：周末总结一周得失
- **每月回顾**：月末评估目标达成情况
- **每年回顾**：年底进行全面总结

### 调整优化
- **识别问题**：找出时间管理中的问题
- **尝试新方法**：不断尝试新的工具和技巧
- **保持灵活**：根据情况调整计划
- **持续学习**：阅读相关书籍和文章

## 推荐工具

### 时间管理应用
- **Todoist**：任务管理和项目规划
- **Notion**：全能的笔记和规划工具
- **Google Calendar**：日程安排和提醒
- **Forest**：专注力训练应用

### 效率工具
- **Pomodoro Timer**：番茄工作法计时器
- **RescueTime**：时间使用分析
- **Toggl**：时间追踪工具
- **Evernote**：笔记和资料整理

## 个人实践经验

### 我的一天安排
- **6:00-7:00**：晨练和冥想
- **7:00-8:00**：早餐和新闻阅读
- **8:00-12:00**：高强度工作时间
- **12:00-13:00**：午餐和休息
- **13:00-17:00**：会议和协作时间
- **17:00-18:00**：邮件处理和计划
- **18:00-22:00**：个人时间和家庭时间
- **22:00-23:00**：阅读和反思
- **23:00**：准时睡觉

### 成功经验
1. **坚持早起**：早起给了我更多的个人时间
2. **批量处理**：集中处理邮件和电话
3. **定期断网**：每天有2小时完全断网时间
4. **运动习惯**：每天30分钟运动提高精力
5. **睡眠质量**：保证7-8小时高质量睡眠

### 失败教训
1. **过度规划**：曾经制定过于详细的计划反而执行不了
2. **忽视休息**：连续工作导致效率下降
3. **完美主义**：追求完美反而拖延了进度
4. **缺乏灵活性**：严格按计划执行忽视了变化

## 总结

时间管理不是一蹴而就的技能，需要持续的实践和调整。每个人的情况不同，需要找到适合自己的方法。关键是要开始行动，在实践中不断改进。

记住，时间管理的目标不是让生活变得更忙碌，而是让生活变得更有意义和充实。通过有效的时间管理，我们可以在有限的时间内创造更大的价值，实现工作与生活的平衡。

希望这些心得能对大家有所帮助。时间管理是一个持续的过程，让我们一起在这条路上不断进步！

---
*写于2024年3月1日深夜*`,
    summary: '个人时间管理的深度思考和实践总结，包括核心原则、实用工具、专注力技巧、工作生活平衡和持续改进方法等内容。',
    tags: ['个人', '时间管理', '效率', '生活', '心得'],
    folderId: 'personal',
    createdAt: '2024-03-01T22:00:00Z',
    updatedAt: '2024-03-01T23:30:00Z',
    views: 78,
    isFavorite: true,
    author: '我',
    category: '个人成长'
  },
  {
    id: 'doc6',
    title: 'React开发最佳实践',
    content: `# React开发最佳实践

## 项目结构

### 推荐的文件夹结构
\`\`\`
src/
├── components/          # 可复用组件
│   ├── common/         # 通用组件
│   └── ui/            # UI组件
├── pages/              # 页面组件
├── hooks/              # 自定义Hooks
├── utils/              # 工具函数
├── services/           # API服务
├── store/              # 状态管理
├── styles/             # 样式文件
└── types/              # TypeScript类型定义
\`\`\`

### 组件命名规范
- 使用PascalCase命名组件
- 文件名与组件名保持一致
- 使用描述性的名称

## 组件设计原则

### 单一职责原则
每个组件应该只负责一个功能：

\`\`\`jsx
// ❌ 不好的例子
function UserProfileAndSettings({ user }) {
  return (
    <div>
      <UserProfile user={user} />
      <UserSettings user={user} />
    </div>
  );
}

// ✅ 好的例子
function UserProfile({ user }) {
  return <div>{/* 用户资料 */}</div>;
}

function UserSettings({ user }) {
  return <div>{/* 用户设置 */}</div>;
}
\`\`\`

### 组件组合
优先使用组合而不是继承：

\`\`\`jsx
// ✅ 使用组合
function Dialog({ title, children }) {
  return (
    <div className="dialog">
      <h2>{title}</h2>
      <div className="dialog-content">
        {children}
      </div>
    </div>
  );
}

function ConfirmDialog({ onConfirm, onCancel }) {
  return (
    <Dialog title="确认操作">
      <p>您确定要执行此操作吗？</p>
      <button onClick={onConfirm}>确认</button>
      <button onClick={onCancel}>取消</button>
    </Dialog>
  );
}
\`\`\`

## Hooks最佳实践

### 自定义Hooks
将复杂逻辑提取到自定义Hooks中：

\`\`\`jsx
// useLocalStorage Hook
function useLocalStorage(key, initialValue) {
  const [storedValue, setStoredValue] = useState(() => {
    try {
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch (error) {
      console.error('Error reading localStorage:', error);
      return initialValue;
    }
  });

  const setValue = useCallback((value) => {
    try {
      setStoredValue(value);
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
      console.error('Error setting localStorage:', error);
    }
  }, [key]);

  return [storedValue, setValue];
}

// 使用自定义Hook
function UserPreferences() {
  const [theme, setTheme] = useLocalStorage('theme', 'light');
  
  return (
    <div>
      <button onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}>
        切换主题
      </button>
    </div>
  );
}
\`\`\`

### useEffect优化
正确使用依赖数组：

\`\`\`jsx
// ❌ 缺少依赖
useEffect(() => {
  fetchUserData(userId);
}, []); // 缺少userId依赖

// ✅ 正确的依赖
useEffect(() => {
  fetchUserData(userId);
}, [userId]);

// ✅ 使用useCallback优化
const fetchUserData = useCallback(async (id) => {
  const response = await api.getUser(id);
  setUser(response.data);
}, []);

useEffect(() => {
  fetchUserData(userId);
}, [userId, fetchUserData]);
\`\`\`

## 性能优化

### React.memo
对于纯组件使用React.memo：

\`\`\`jsx
const UserCard = React.memo(function UserCard({ user, onEdit }) {
  return (
    <div className="user-card">
      <h3>{user.name}</h3>
      <p>{user.email}</p>
      <button onClick={() => onEdit(user.id)}>编辑</button>
    </div>
  );
});

// 自定义比较函数
const UserCard = React.memo(function UserCard({ user, onEdit }) {
  // 组件内容
}, (prevProps, nextProps) => {
  return prevProps.user.id === nextProps.user.id &&
         prevProps.user.name === nextProps.user.name;
});
\`\`\`

### useMemo和useCallback
缓存昂贵的计算和函数：

\`\`\`jsx
function ExpensiveComponent({ items, filter }) {
  // 缓存昂贵的计算
  const filteredItems = useMemo(() => {
    return items.filter(item => item.category === filter);
  }, [items, filter]);

  // 缓存事件处理函数
  const handleItemClick = useCallback((itemId) => {
    // 处理点击事件
    console.log('Clicked item:', itemId);
  }, []);

  return (
    <div>
      {filteredItems.map(item => (
        <ItemCard 
          key={item.id} 
          item={item} 
          onClick={handleItemClick}
        />
      ))}
    </div>
  );
}
\`\`\`

### 虚拟化长列表
对于大量数据使用虚拟化：

\`\`\`jsx
import { FixedSizeList as List } from 'react-window';

function VirtualizedList({ items }) {
  const Row = ({ index, style }) => (
    <div style={style}>
      <ItemCard item={items[index]} />
    </div>
  );

  return (
    <List
      height={600}
      itemCount={items.length}
      itemSize={100}
      width="100%"
    >
      {Row}
    </List>
  );
}
\`\`\`

## 状态管理

### 本地状态 vs 全局状态
选择合适的状态管理方式：

\`\`\`jsx
// 本地状态 - 组件内部使用
function Counter() {
  const [count, setCount] = useState(0);
  
  return (
    <div>
      <span>{count}</span>
      <button onClick={() => setCount(count + 1)}>+</button>
    </div>
  );
}

// 全局状态 - 多个组件共享
const UserContext = createContext();

function UserProvider({ children }) {
  const [user, setUser] = useState(null);
  
  return (
    <UserContext.Provider value={{ user, setUser }}>
      {children}
    </UserContext.Provider>
  );
}
\`\`\`

### 状态提升
将状态提升到最近的共同父组件：

\`\`\`jsx
function TodoApp() {
  const [todos, setTodos] = useState([]);
  
  const addTodo = (text) => {
    setTodos([...todos, { id: Date.now(), text, completed: false }]);
  };
  
  const toggleTodo = (id) => {
    setTodos(todos.map(todo => 
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ));
  };
  
  return (
    <div>
      <TodoInput onAdd={addTodo} />
      <TodoList todos={todos} onToggle={toggleTodo} />
    </div>
  );
}
\`\`\`

## 错误处理

### Error Boundary
使用Error Boundary捕获组件错误：

\`\`\`jsx
class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error('Error caught by boundary:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="error-fallback">
          <h2>出现了错误</h2>
          <p>{this.state.error?.message}</p>
          <button onClick={() => this.setState({ hasError: false, error: null })}>
            重试
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}

// 使用Error Boundary
function App() {
  return (
    <ErrorBoundary>
      <Header />
      <MainContent />
      <Footer />
    </ErrorBoundary>
  );
}
\`\`\`

### 异步错误处理
处理异步操作中的错误：

\`\`\`jsx
function useAsyncData(url) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        setError(null);
        const response = await fetch(url);
        
        if (!response.ok) {
          throw new Error(\`HTTP error! status: \${response.status}\`);
        }
        
        const result = await response.json();
        setData(result);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [url]);

  return { data, loading, error };
}
\`\`\`

## 测试

### 组件测试
使用React Testing Library进行测试：

\`\`\`jsx
import { render, screen, fireEvent } from '@testing-library/react';
import Counter from './Counter';

test('renders counter with initial value', () => {
  render(<Counter initialValue={0} />);
  expect(screen.getByText('0')).toBeInTheDocument();
});

test('increments counter when button is clicked', () => {
  render(<Counter initialValue={0} />);
  const button = screen.getByText('+');
  fireEvent.click(button);
  expect(screen.getByText('1')).toBeInTheDocument();
});
\`\`\`

### Hook测试
测试自定义Hooks：

\`\`\`jsx
import { renderHook, act } from '@testing-library/react';
import useCounter from './useCounter';

test('should increment counter', () => {
  const { result } = renderHook(() => useCounter(0));
  
  act(() => {
    result.current.increment();
  });
  
  expect(result.current.count).toBe(1);
});
\`\`\`

## 代码规范

### ESLint配置
使用ESLint保证代码质量：

\`\`\`json
{
  "extends": [
    "react-app",
    "react-app/jest"
  ],
  "rules": {
    "react-hooks/exhaustive-deps": "warn",
    "react/prop-types": "error",
    "no-unused-vars": "error"
  }
}
\`\`\`

### Prettier配置
统一代码格式：

\`\`\`json
{
  "semi": true,
  "trailingComma": "es5",
  "singleQuote": true,
  "printWidth": 80,
  "tabWidth": 2
}
\`\`\`

## 部署优化

### 代码分割
使用React.lazy进行代码分割：

\`\`\`jsx
const LazyComponent = React.lazy(() => import('./LazyComponent'));

function App() {
  return (
    <div>
      <Suspense fallback={<div>Loading...</div>}>
        <LazyComponent />
      </Suspense>
    </div>
  );
}
\`\`\`

### 构建优化
优化Webpack配置：

\`\`\`javascript
// webpack.config.js
module.exports = {
  optimization: {
    splitChunks: {
      chunks: 'all',
      cacheGroups: {
        vendor: {
          test: /[\\\\/]node_modules[\\\\/]/,
          name: 'vendors',
          chunks: 'all',
        },
      },
    },
  },
};
\`\`\`

## 总结

React开发最佳实践包括：

1. **组件设计**：单一职责、组合优于继承
2. **性能优化**：合理使用memo、useMemo、useCallback
3. **状态管理**：选择合适的状态管理方案
4. **错误处理**：使用Error Boundary和异步错误处理
5. **测试**：编写全面的单元测试和集成测试
6. **代码规范**：使用ESLint和Prettier保证代码质量

遵循这些最佳实践可以帮助我们构建更加健壮、可维护和高性能的React应用。

---
*最后更新：2024年3月12日*`,
    summary: 'React开发的全面最佳实践指南，涵盖项目结构、组件设计、Hooks使用、性能优化、状态管理、错误处理、测试和部署等方面。',
    tags: ['React', '前端', '开发', '最佳实践', 'JavaScript'],
    folderId: 'learning',
    createdAt: '2024-03-12T09:00:00Z',
    updatedAt: '2024-03-12T16:30:00Z',
    views: 145,
    isFavorite: false,
    author: '前端开发者',
    category: '技术文档'
  }
];

// 导出数据
export default {
  mockDocuments,
  mockFolders
};