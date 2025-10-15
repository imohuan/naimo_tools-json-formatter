# JSON 格式化工具

一个功能强大的 JSON 格式化、验证、压缩工具，专为 Naimo Tools 开发。

## ✨ 功能特性

### 核心功能

- **📋 JSON 格式化** - 美化 JSON 数据，支持多种缩进选项
- **🔥 JSON 压缩** - 移除所有空格和换行，减少文件体积
- **✅ JSON 验证** - 检查 JSON 语法，显示详细的错误信息
- **📊 数据统计** - 实时显示字符数、键数量等统计信息
- **📋 剪贴板集成** - 自动检测剪贴板中的 JSON 数据，一键复制结果

### 高级特性

- **🎨 美观界面** - 现代化渐变色设计，双面板编辑器布局
- **⌨️ 键盘快捷键** - 提升操作效率
  - `Ctrl+F` - 格式化 JSON
  - `Ctrl+M` - 压缩 JSON
  - `Ctrl+Shift+V` - 验证 JSON
  - `Ctrl+L` - 清空内容
- **🔄 实时反馈** - 状态栏实时显示操作结果
- **🎯 错误定位** - 精确显示 JSON 语法错误位置
- **📏 缩进选项** - 支持 2 空格、4 空格、Tab 三种缩进方式

## 🚀 快速开始

### 安装依赖

```bash
pnpm install
pnpm run add-electron-types
```

### 开发模式

```bash
pnpm run dev
```

### 构建插件

```bash
pnpm run build
```

构建产物会输出到 `dist/` 目录。

### 部署插件

将 `dist/` 目录复制到 Naimo Tools 的 `plugins/json-formatter` 目录，然后重启 Naimo Tools。

## 📖 使用说明

### 基本使用

1. **打开工具** - 在 Naimo Tools 搜索框中输入 `json` 或 `格式化`
2. **输入数据** - 在左侧输入框粘贴或输入 JSON 数据
3. **选择操作**：
   - 点击 **✨ 格式化** 按钮美化 JSON
   - 点击 **🔥 压缩** 按钮压缩 JSON
   - 点击 **✅ 验证** 按钮检查 JSON 格式
4. **复制结果** - 点击 **📋 复制** 按钮将结果复制到剪贴板

### 缩进设置

在工具栏选择缩进方式：
- **2 空格** - 更紧凑的格式
- **4 空格** - 更易读的格式（默认）
- **Tab** - 使用 Tab 字符缩进

### 键盘快捷键

| 快捷键 | 功能 |
|--------|------|
| `Ctrl+F` | 格式化 JSON |
| `Ctrl+M` | 压缩 JSON |
| `Ctrl+Shift+V` | 验证 JSON |
| `Ctrl+L` | 清空内容 |

## 📊 示例

### 格式化前

```json
{"name":"张三","age":25,"city":"北京","hobbies":["读书","旅游"]}
```

### 格式化后（4 空格）

```json
{
    "name": "张三",
    "age": 25,
    "city": "北京",
    "hobbies": [
        "读书",
        "旅游"
    ]
}
```

### 压缩后

```json
{"name":"张三","age":25,"city":"北京","hobbies":["读书","旅游"]}
```

## 🛠️ 技术栈

- **TypeScript** - 类型安全的 JavaScript
- **Vite** - 快速的构建工具
- **Tailwind CSS** - 实用优先的 CSS 框架
- **Electron** - 跨平台桌面应用框架
- **Naimo Tools API** - 插件集成接口

## 📁 项目结构

```
json-formatter/
├── manifest.json          # 插件配置
├── index.html            # HTML 模板
├── package.json          # 项目配置
├── src/
│   ├── main.ts          # 主逻辑（前端）
│   ├── preload.ts       # Preload 脚本
│   └── style.css        # 样式文件
├── dist/                # 构建产物
└── README.md           # 项目文档
```

## 🎯 功能清单

- [x] JSON 格式化（美化）
- [x] JSON 压缩（最小化）
- [x] JSON 验证
- [x] 语法错误提示
- [x] 实时字符统计
- [x] 剪贴板自动检测
- [x] 一键复制结果
- [x] 键盘快捷键
- [x] 多种缩进选项
- [x] 错误位置定位
- [x] 数据类型识别
- [x] 键值统计分析

## 🔧 开发指南

### 添加新功能

1. 在 `src/main.ts` 中添加功能函数
2. 在 `index.html` 中添加对应的 UI 元素
3. 在 `src/style.css` 中添加样式
4. 更新 `manifest.json` 中的搜索关键词（如需要）

### 调试技巧

- 开发模式支持热重载，修改代码后自动刷新
- 使用 `naimo.log.info()` 记录日志
- 检查浏览器控制台查看错误信息

## 📝 更新日志

### v1.0.0 (2024)

- 🎉 初始版本发布
- ✨ 实现 JSON 格式化功能
- ✨ 实现 JSON 压缩功能
- ✨ 实现 JSON 验证功能
- ✨ 添加键盘快捷键支持
- 🎨 美化用户界面
- 📋 集成剪贴板功能

## 📄 许可证

MIT License

## 🙏 致谢

感谢 Naimo Tools 提供的优秀插件开发平台。

---

**开发者**: Naimo Tools  
**分类**: 效率办公  
**版本**: 1.0.0
