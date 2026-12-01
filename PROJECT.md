# gugugaga 项目总结与提纲

## 1. 项目定位

- 名称：`luci-theme-gugugaga`
- 目标平台：OpenWrt 25.12 / main，x86
- 依赖：`luci-base`
- 产物：`.apk`
- 定位：LuCI 原生 CBI 渲染之上的完整视觉重做，参考 macOS Tahoe Liquid Glass 的克制折射、同心圆角与层级语义。
- 不做：24.10 / Lua 模板兼容、SPA 重写、低端设备降级开关。

## 2. 范围

已实现：

| 模块 | 状态 | 说明 |
| --- | --- | --- |
| 包骨架 | 完成 | `Makefile`、`uci-defaults`、目录结构 |
| 全局壳层 | 完成 | 左侧玻璃侧栏、内容区、页脚；桌面无顶栏 |
| 导航 | 完成 | 基于 `ui.menu.load()` 原生菜单树，分组展开与高亮 |
| 登录页 | 完成 | 独立 `sysauth.ut`，双栏玻璃登录界面 |
| 状态首页 | 完成 | 覆盖 `admin_status/index.ut`，注入概览 Hero |
| 设计系统 | 完成 | 语义 token、同心圆角、玻璃材质、深浅模式、CBI 组件覆盖 |
| 交互 | 完成 | 外观切换、移动端抽屉、滚动边缘、外观持久化 |
| 预览 | 完成 | `preview/index.html`、`preview/login.html` |
| CI | 已配置 | `.github/workflows/build.yml`，main snapshot SDK 编译 |
| 验证 | 部分 | 静态检查 + Playwright 三套渲染复核；CI 尚未在 GitHub 实跑 |

## 3. 架构与运行流

```text
LuCI 请求
  -> ucode/template/themes/gugugaga/header.ut
       - 设置 <html>、<head>、CSS/JS
       - 输出左侧侧栏骨架、内容容器
  -> LuCI 原生视图 / CBI 渲染页面内容
  -> ucode/template/themes/gugugaga/footer.ut
       - 闭合结构
       - 加载 L.require('menu-gugugaga')
  -> htdocs/luci-static/resources/menu-gugugaga.js
       - ui.menu.load() 获取菜单树
       - 渲染侧栏分组与当前项
  -> htdocs/luci-static/gugugaga/cascade.css
       - 负责全部视觉层
  -> htdocs/luci-static/gugugaga/gugugaga.js
       - 外观、抽屉、滚动边缘
```

登录页走 `sysauth.ut`，状态首页走 `admin_status/index.ut` 覆盖。

## 4. 设计规则

- **玻璃只用于功能层**：侧栏、顶栏残件、登录视觉区、选中态。内容卡片保持实色，保证可读性。
- **同心圆角**：窗口 22 / 面板 16 / 卡片 12 / 控件 8 / 胶囊 999。
- **文字**：浅色纯黑、深色纯白；次级文字 `#3a3a3c` / `#e5e5ea`。强调色只用于控件，不用于正文。
- **壁纸**：`wallpaper.svg` 提供可折射内容；深色模式加 `.72` 黑遮罩。
- **材质**：`backdrop-filter: saturate(160%) blur(22px)`，内高光 + 双层描边；不支持时自动回退实色。
- **无顶栏、无快捷保存条、无性能模式开关**：均为评审后移除的冗余设计。

## 5. 关键决策记录

1. 菜单采用左侧悬浮玻璃侧栏，不采用顶部导航。
2. 顶栏只保留移动端菜单按钮与系统指示器；桌面端隐藏。
3. 保存/应用只使用 LuCI 页面底部原生按钮。
4. 用户要求“字体不要蓝色”时，只改文字颜色，不改壁纸和强调色。
5. 选中态从彩色高亮改为低透明玻璃胶囊，不出现白卡。
6. 子菜单不用竖线导轨，只用缩进。
7. 不提供性能模式；x86 目标无需降级。

## 6. 已知风险

- 未用 OpenWrt SDK 实编译，ucode 模板语法需在真实构建中确认。
- `ucode/template/admin_status/index.ut` 的覆盖优先级需在 main 分支验证；若不生效，状态页视觉仍由 CSS 接管。
- 壁纸已改为 SVG，体积约 2 KB；若需更真实折射，可再换回压缩 WebP。
- i18n 未系统审计；部分字符串使用 LuCI `_()`，预览为静态中文。
- 可访问性未做键盘与屏幕阅读器完整审计。
- CI 工作流已添加，但尚未在 GitHub 实跑；需确认 SDK 下载地址与 feeds 路径未过期。

## 7. 下一阶段目标

优先级从高到低：

1. **SDK 实编译**：用 25.12/main x86 SDK 编译，确认 `.apk` 可生成。
2. **真机/虚拟机验证**：安装后检查登录、状态首页、网络页、系统页、深浅模式、移动端。
3. **模板覆盖验证**：确认状态首页覆盖是否生效；必要时改为 CSS-only 或提供菜单模块注入方案。
4. **资源优化**：壁纸已是 SVG；如需更真实折射，评估压缩 WebP（< 300 KB）。
5. **i18n 审计**：补齐 `_()` 包装，检查中英文长度对布局的影响。
6. **可访问性**：键盘导航、焦点环、对比度、reduced-motion。
7. **CI 实跑**：在 GitHub 触发 workflow，确认 main SDK 出包与 `v*` 标签 Release 上传。
8. **发布**：版本号、changelog、截图、仓库说明。

验收标准：真机可安装切换、所有核心页面无错位、深浅模式可读、移动抽屉可用、无 JS 报错、包小于 2 MB。
