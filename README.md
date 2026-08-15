# DeepSeek Harness Desktop Codex 风格展示版

这是基于 [anywhere-labs/deepseek-harness-desktop](https://github.com/anywhere-labs/deepseek-harness-desktop) 修改的桌面端展示版本。当前版本主要参考 Codex 桌面端的页面结构、侧边栏、设置页和对话体验，对 DeepSeek Harness Desktop 做了中文化和界面增强。

> 说明：本仓库当前重点是展示页面、交互入口和扩展接口预留。部分入口已经可以点击或发出事件，但具体业务能力尚待后续实现，例如拉取请求、站点、已安排任务、插件市场、真实额度查询和更完整的账号计费页。

## 展示截图

### 主页与额度展示

![DeepSeek Harness Desktop 主页](assets/codex-inspired-home.png)

### Codex 风格设置页

![DeepSeek Harness Desktop 设置页](assets/codex-inspired-settings.png)

## 本版本修改内容

### 1. DeepSeek 品牌图标

- 将桌面端图标替换为 DeepSeek 蓝色鲸鱼图标。
- 同步更新桌面构建图标、资源图标和 Web public 资源。
- 更新 packaging 相关测试校验，确保构建产物里的图标哈希匹配。

相关文件：

- `apps/desktop/build/icon.png`
- `apps/desktop/resources/icon.png`
- `apps/web/public/deepseek-whale.png`
- `apps/desktop/tests/packaging-config.spec.ts`

### 2. 主页侧边栏改造

参考 Codex 桌面端主页，对 DeepSeek Harness Desktop 左侧栏做了展示层改造：

- 保留原有「新会话」入口。
- 新增主页导航入口：
  - 拉取请求
  - 站点
  - 已安排
  - 插件
- 每个入口预留 `data-extension-id` 和事件分发，方便后续接入真实页面或插件系统。
- 左下角设置按钮上方新增「额度使用情况」展示块。
- 额度块当前使用占位数据，后续可接入 DeepSeek API 余额、花费和 Token 使用统计。
- 折叠侧边栏时，额度展示自动变为鲸鱼图标入口。

相关文件：

- `packages/client/ui-sidebar/src/client/SidebarRoot.tsx`
- `packages/client/ui-sidebar/src/client/SidebarRoot.module.css`
- `packages/client/ui-sidebar/src/client/contract/slots.ts`
- `packages/client/ui-settings-general/src/client/SidebarUsageQuota.tsx`
- `packages/client/ui-settings-general/src/client/usage-contract.ts`

### 3. 额度使用情况接口预留

新增 DeepSeek 使用情况数据契约，结构参考 DeepSeek API 常见余额和 Token 使用字段：

- `estimatedCostUsd`：预估美元花费
- `balance.balance_infos`：余额信息
- `prompt_tokens`：输入 Token
- `completion_tokens`：输出 Token
- `total_tokens`：总 Token
- `prompt_cache_hit_tokens` / `prompt_cache_miss_tokens`：缓存命中统计

当前实现使用 placeholder 数据，真实 API 调用可后续通过 `DeepSeekUsageAdapter` 接入。

相关文件：

- `packages/client/ui-settings-general/src/client/usage-contract.ts`
- `packages/client/ui-settings-general/src/client/SidebarUsageQuota.tsx`
- `packages/client/ui-settings-general/src/client/DeepSeekUsageCard.tsx`

### 4. Codex 风格设置页

设置页左侧导航参考 Codex 设置页面，按分组展示：

- 个人
- 集成
- 编码
- 已归档
- 扩展

内置设置入口包括：

- 常规
- 导入
- 个人资料
- 外观
- 语音
- 配置
- 个性化
- 宠物
- 键盘快捷键
- 使用情况和计费
- 账户
- 插件
- 浏览器
- 电脑操控
- 钩子
- 连接
- Git
- 环境
- Worktrees
- 已归档的聊天

其中已有真实设置页的入口继续使用原实现；尚未实现的页面会展示功能壳，包含摘要、状态标签和操作按钮，为后续实现预留接口。

相关文件：

- `packages/client/ui-settings-general/src/client/SettingsRoot.tsx`
- `packages/client/ui-settings-general/src/client/SettingsRoot.module.css`
- `packages/client/ui-settings-general/src/client/settings-navigation.ts`
- `packages/client/ui-settings-general/src/client/SettingsPlaceholderSection.tsx`
- `packages/client/ui-settings-general/src/client/locales.ts`

### 5. 对话主页顶部与右侧面板入口

参考 Codex 主页，在对话顶部增加三个展示按钮：

- 切换置顶摘要
- 切换底部面板显示
- 显示或隐藏侧边栏

右侧面板界面预留了文件、侧边聊天、浏览器和终端等入口。当前主要完成展示和事件接口，具体业务能力待后续接入。

相关文件：

- `packages/client/ui-conversation/src/client/skeleton/HomeHeaderUtilities.tsx`
- `packages/client/ui-conversation/src/client/skeleton/HomeHeaderUtilities.module.css`
- `packages/client/ui-conversation/src/client/skeleton/DetailsPanel.tsx`
- `packages/client/ui-conversation/src/client/skeleton/DetailsPanel.module.css`

### 6. 中文思考展示

安装并合入了来自 `FlySword6/deepseek-harness-zh-reasoning` 的中文展示改造：

- 将 reasoning 标题本地化。
- 中文环境下显示为「思考」。
- 保留英文环境下的 `Think`。

相关文件：

- `packages/client/ui-conversation/src/client/chat/ReasoningRow.tsx`
- `packages/client/ui-conversation/src/client/chat/reasoning-display-translation.ts`
- `packages/client/ui-conversation/src/client/locales.ts`

## 扩展接口说明

当前版本为了后续开发预留了多个稳定入口：

| 区域 | 预留入口 | 当前状态 |
| --- | --- | --- |
| 主页导航 | `dsh/sidebar-home-nav` | 点击后分发入口 id |
| 额度展示 | `dsh/sidebar-usage/open` | 点击后分发 usage source |
| 额度数据 | `DeepSeekUsageAdapter` | 当前为 placeholder |
| 设置页 | `settings.section` | 已支持真实 section 与占位 section 混排 |
| 右侧面板 | header utility buttons | 当前为展示壳 |

后续可以在这些入口上继续接入真实功能，不需要重写主要布局。

## 安装与本地启动

### 环境要求

- Node.js `^22.19.0` 或 `>=24.0.0`
- pnpm `11.7.0`
- Windows、macOS 或 Linux 桌面环境

建议使用 Corepack 管理 pnpm：

```bash
corepack enable
corepack prepare pnpm@11.7.0 --activate
```

### 克隆仓库

```bash
git clone https://github.com/FlySword6/deepseek-harness-codex-ui.git
cd deepseek-harness-codex-ui
```

### 安装依赖

```bash
pnpm install
```

### 启动桌面端

```bash
pnpm run dev:desktop
```

桌面端会启动 Electron 应用，并在本机自动拉起 DeepSeek Harness Web 服务。

### 仅构建检查

```bash
pnpm exec tsc -b tsconfig.client.json
pnpm run build
```

### 打包桌面目录版

```bash
pnpm run package:desktop
```

## 本次验证

当前修改已在本地完成以下验证：

```bash
pnpm exec vitest run packages/client/ui-sidebar/tests/apply.client.spec.tsx packages/client/ui-sidebar/tests/sidebar-root.client.spec.tsx packages/client/ui-sidebar/tests/sidebar-snapshot.client.spec.tsx packages/client/ui-settings-general/tests/apply.client.spec.ts packages/client/ui-settings-general/tests/settings-root.client.spec.tsx packages/client/ui-settings-general/tests/shell.client.spec.ts
pnpm exec tsc -b tsconfig.client.json
pnpm run build
```

验证结果：

- 定向测试：45 passed
- TypeScript client build：通过
- 全量 build：通过

## 当前限制

- 拉取请求、站点、已安排、插件等主页入口当前为展示和事件壳。
- 额度使用情况当前为占位数据，尚未接入真实 DeepSeek API。
- 设置页中部分页面为占位壳，后续需要补充真实数据读写逻辑。
- 右侧面板入口当前展示结构已完成，文件、浏览器、终端等具体能力待接入。
- 本项目是社区改造展示版，不代表 DeepSeek 官方产品。

## 项目来源与许可

本项目基于：

- [anywhere-labs/deepseek-harness-desktop](https://github.com/anywhere-labs/deepseek-harness-desktop)
- [deepseek-ai/deepseek-harness](https://github.com/deepseek-ai/deepseek-harness)

许可协议沿用原项目的 [MIT License](LICENSE)。
