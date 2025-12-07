 CV Assistant - AI 驱动的智能简历助手

使用 LangChain 和 OpenAI 构建的智能简历生成和优化工具。通过 AI 持续优化你的简历，让每次更新都更专业。

## ✨ 核心功能

- 🤖 **AI 智能生成**：基于 LangChain Agent，自动将工作内容转化为专业的项目经历
- 📊 **STAR 法则优化**：自动使用 Situation-Task-Action-Result 方法优化简历描述
- 💡 **亮点提取**：AI 自动提取工作亮点，并提供量化数据
- 🎯 **难点分析**：识别核心技术难点和解决方案
- 💬 **优化建议**：提供具体可落地的简历改进方向
- 💾 **本地存储**：自动保存到 localStorage，数据不丢失
- 📥 **导入导出**：支持 JSON 格式导入导出
- 🎨 **实时预览**：Markdown 渲染，美观的简历预览

## 🚀 快速开始

### 1. 安装依赖

```bash
npm install
```

### 2. 配置环境变量

复制 `.env.example` 为 `.env.local`：

```bash
cp .env.example .env.local
```

然后编辑 `.env.local` 文件，添加你的 OpenAI API Key：

```env
OPENAI_API_KEY=sk-your-api-key-here
```

### 3. 启动开发服务器

```bash
npm run dev
```

打开浏览器访问 [http://localhost:3000](http://localhost:3000)

## 📖 使用指南

### 基础使用

1. **输入工作内容**：在左侧输入框中描述你的工作经历
   - 例如："负责用户中心模块的开发，使用 React + TypeScript 重构了整个前端架构，页面加载速度提升了 40%"

2. **AI 自动生成**：停止输入后，AI 会自动分析并生成：
   - 项目名称（使用 STAR 方法）
   - 项目描述
   - 技术亮点（2-5 个，含量化数据）
   - 技术难点分析
   - 优化建议

3. **实时预览**：右侧实时显示 Markdown 格式的简历预览

4. **数据管理**：
   - 自动保存到浏览器本地存储
   - 可导出为 JSON 文件备份
   - 支持清空所有数据重新开始

### 高级功能

#### Agent 能力

LangChain Agent 提供了多种智能分析能力：

- **generate_project**: 生成完整的项目经历
- **extract_highlights**: 提取工作亮点
- **analyze_challenge**: 分析技术难点
- **provide_suggestion**: 提供优化建议

## 🏗️ 技术架构

### 技术栈

- **前端框架**: Next.js 16 (App Router)
- **UI 框架**: React 19 + TypeScript
- **样式**: Tailwind CSS 4
- **AI 能力**: LangChain + OpenAI GPT-3.5
- **Markdown 渲染**: react-markdown
- **数据验证**: Zod

### 项目结构

```
cv-assistant/
├── app/
│   ├── api/agent/          # AI Agent API 路由
│   ├── page.tsx            # 主页面
│   └── layout.tsx          # 布局组件
├── components/
│   └── CVPreview.tsx       # 简历预览组件
├── lib/
│   ├── cv.ts              # CV 数据结构和格式化
│   └── storage.ts         # 本地存储功能
└── .env.example           # 环境变量示例
```

### 核心模块

#### 1. CV 数据结构 (`lib/cv.ts`)

定义了完整的简历数据结构：
- PersonalInfo: 个人信息
- Education: 教育背景
- Skill: 技能
- ProjectExperience: 项目经历
- WorkExperience: 工作经历

#### 2. LangChain Agent (`app/api/agent/route.ts`)

使用 LangChain 的结构化输出解析器：
- 自动验证 AI 输出格式
- 支持多种 prompt 模板
- 错误处理和重试机制

#### 3. 本地存储 (`lib/storage.ts`)

提供完整的数据持久化功能：
- loadCV(): 加载简历数据
- saveCV(): 保存简历数据
- clearCV(): 清空数据
- exportCVAsJSON(): 导出为 JSON
- importCVFromJSON(): 从 JSON 导入

## 🎨 界面特性

- **响应式设计**: 适配桌面和移动端
- **实时保存提示**: 显示保存状态
- **优雅的加载动画**: AI 生成时的视觉反馈
- **丰富的 Markdown 样式**: 亮点、难点、建议使用不同颜色高亮
- **项目管理**: 可查看和删除已生成的项目

## 🔧 开发相关

### 构建生产版本

```bash
npm run build
npm run start
```

### 代码检查

```bash
npm run lint
```

## 📝 注意事项

1. **API Key 安全**：不要将 `.env.local` 文件提交到 Git
2. **API 成本**：每次生成都会调用 OpenAI API，请注意成本控制
3. **数据备份**：建议定期导出 JSON 文件备份
4. **浏览器兼容性**：需要支持 localStorage 的现代浏览器

## 🚧 未来计划

- [ ] 支持更多简历模块（工作经历、教育背景、技能等）
- [ ] 添加简历模板系统
- [ ] 支持导出为 PDF 格式
- [ ] 多语言简历生成（中英文切换）
- [ ] 简历评分和优化建议
- [ ] 协作编辑功能

## 📄 License

MIT

## 🤝 贡献

欢迎提交 Issue 和 Pull Request！
