# MailPilot 项目摘要

## 项目简介
- 项目类型：邮件助手认证原型
- 技术栈：React + Vite + TypeScript + React Router
- 目标：实现一个浅色未来感的登录 / 注册界面，支持中英整页切换，强调简洁、大气与有趣味的首次使用体验。

## 代码架构
- `src/App.tsx`：应用入口路由，负责 `/login`、`/register` 跳转与全局语言状态。
- `src/content/messages.ts`：中英文案中心，统一管理品牌文案、表单文案和校验文案。
- `src/components/auth/AuthShell.tsx`：认证页共享外壳，负责品牌展示区、语言切换与双栏布局。
- `src/components/ui/*`：表单输入、密码显隐、复选框、状态提示、第三方按钮等基础 UI。
- `src/pages/LoginPage.tsx`：登录页表单状态、登录校验与演示反馈。
- `src/pages/RegisterPage.tsx`：注册页表单状态、注册校验与演示反馈。
- `src/utils/validation.ts`：登录 / 注册前端校验逻辑。
- `src/index.css`：浅色未来感主题、布局、玻璃质感、动画与响应式样式。

## 更新记录
- 初始化 React + Vite(TypeScript) 项目结构，并重建为邮件助手认证原型基础架构。
- 新增共享认证布局、登录页、注册页、中英语言切换、前端表单校验与浅色未来感视觉系统。
