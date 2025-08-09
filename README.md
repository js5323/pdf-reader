# PDF 阅读器

一个基于 Vite + React + TypeScript 构建的现代化 PDF 阅读器应用。

## 功能特性

### 🎯 核心功能
- 📄 **PDF 文件上传和查看** - 支持本地 PDF 文件选择和拖拽上传
- 📖 **智能页面导航** - 上一页/下一页，支持直接页码跳转
- 🔍 **多级缩放控制** - 25%-500% 自由缩放，支持适应宽度/高度/页面
- 📱 **完全响应式设计** - 完美适配桌面、平板、手机各种屏幕

### 🛠️ Chrome风格工具栏
- 🎨 **现代化界面设计** - 参考 Chrome PDF 阅读器的专业工具栏
- 📁 **文件操作** - 打开、下载、打印PDF文件
- 🧭 **直观导航控制** - 页码输入框，总页数显示
- 🔍 **专业缩放工具** - 缩放按钮、百分比显示、适应模式选择
- 👁️ **工具栏切换** - 支持隐藏/显示工具栏，沉浸式阅读
- 📊 **文档信息显示** - 当前文档名称展示

### ⚡ 技术特性
- 🚀 **基于 Vite 构建** - 极速开发和构建体验
- 💻 **TypeScript 支持** - 完整的类型安全保障
- 🎭 **SVG 图标** - 矢量图标，清晰锐利
- 🌐 **多端适配** - 桌面端、移动端完美体验

## 技术栈

- **前端框架**: React 18 + TypeScript
- **构建工具**: Vite
- **PDF 处理**: react-pdf + pdfjs-dist
- **样式**: CSS3

## 开发环境要求

- Node.js >= 20.19.0 或 >= 22.12.0
- npm >= 8.0.0

## 安装和运行

1. 安装依赖：
```bash
npm install
```

2. 启动开发服务器：
```bash
npm run dev
```

3. 构建生产版本：
```bash
npm run build
```

4. 预览生产版本：
```bash
npm run preview
```

## 使用说明

1. 打开应用后，点击"选择 PDF 文件"按钮
2. 选择要阅读的 PDF 文件
3. 使用工具栏中的按钮进行：
   - 页面导航（上一页/下一页）
   - 缩放控制（放大/缩小/重置）
4. PDF 文件会在页面中央显示，支持文本选择和注释

## 项目结构

```
pdf-reader/
├── public/                 # 静态资源
├── src/
│   ├── components/
│   │   ├── PDFReader.tsx  # PDF阅读器组件
│   │   └── PDFReader.css  # 样式文件
│   ├── App.tsx            # 主应用组件
│   ├── App.css           # 应用样式
│   ├── index.css         # 全局样式
│   └── main.tsx          # 应用入口
├── package.json
├── vite.config.ts        # Vite配置
└── README.md
```

## 注意事项

由于当前 Node.js 版本兼容性问题，建议：

1. 升级到 Node.js v20.19.0 或更高版本
2. 或者降级 Vite 版本

如果遇到启动问题，可以尝试：
```bash
# 删除 node_modules 和 package-lock.json
rm -rf node_modules package-lock.json
# 重新安装依赖
npm install
# 清理缓存并启动
npm run dev --force
```

## 许可证

MIT License
