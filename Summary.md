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
- 根据子代理审计修正原型细节：补齐语言切换下的状态文案同步、密码显隐无障碍文案、确认密码实时校验、Google 演示反馈、复选框键盘焦点态与浅色主题文字对比度。
- 为了让原型在纯静态托管环境中直接打开也可用，路由切换为 hash 模式，避免 `/login`、`/register` 深链刷新出现 404。
- 调整 Vite 构建基路径与 favicon 引用为相对资源路径，提升子路径静态部署兼容性。
- 补齐页面级 `<h1>` 语义与动态 `document.title` 更新，让登录/注册页在桌面、移动端和中英切换下都保持一致的标题语义。
