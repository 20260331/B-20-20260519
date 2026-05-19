# AI Interaction Test Module

一个基于 Next.js 13+ 的 AI 交互测试模块，采用黑色主题设计，左侧菜单栏 + 右侧交互区域布局。

## 技术栈

- **框架**: Next.js 14 (App Router)
- **语言**: TypeScript
- **UI组件**: Ant Design + @lobehub/ui
- **状态管理**: Zustand
- **图标**: Lucide React
- **国际化**: react-i18next
- **样式**: styled-components

## How to Run

```bash
docker compose up
```

## Services

- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:8000
- **Database**: MySQL on port 3306

## Verification

1. 打开浏览器访问 http://localhost:3000
2. 验证深色主题是否正确显示（黑色背景，白色/灰色字体）
3. 点击左侧菜单项，验证交互效果
4. 在对话页面输入消息并发送，验证聊天功能

## 项目结构

```
├── frontend/           # Next.js 前端
│   ├── src/
│   │   ├── app/        # App Router 页面
│   │   ├── components/ # React 组件
│   │   ├── store/      # Zustand 状态管理
│   │   └── i18n/       # 国际化配置
│   └── Dockerfile
├── backend/            # Express 后端
│   ├── src/
│   │   ├── index.ts    # 服务入口
│   │   └── routes/     # API 路由
│   └── Dockerfile
├── database/           # 数据库
│   └── init.sql        # 初始化脚本
└── docker-compose.yml  # Docker 编排
```

## 功能特性

- ✅ 深色主题 UI（黑色背景，白色/灰色字体）
- ✅ 左侧菜单栏导航
- ✅ 右侧 AI 对话交互区域
- ✅ 中英文国际化支持
- ✅ Docker 一键启动
