# luci-theme-gugugaga

面向 OpenWrt 25.12 / main（x86）的 LuCI 主题。视觉语言参考 macOS Tahoe 的 Liquid Glass：**玻璃只用于导航与控件层，内容层保持不透明**。

项目总结与提纲见 `PROJECT.md`，后续开发与交接见 `HANDOFF.md`。

## 预览

直接用浏览器打开 `preview/index.html`（控制台）或 `preview/login.html`（登录页）。可测试深浅外观与移动端抽屉。

## 结构

```
Makefile
root/etc/uci-defaults/30_luci-theme-gugugaga
ucode/template/themes/gugugaga/{header,footer,sysauth}.ut
ucode/template/admin_status/index.ut
htdocs/luci-static/gugugaga/{cascade.css,gugugaga.js,logo.svg,wallpaper.svg}
htdocs/luci-static/resources/menu-gugugaga.js
preview/index.html
```

- `menu-gugugaga.js` 使用 `ui.menu.load()` 生成左侧侧栏，保留 LuCI 原生菜单数据。
- `admin_status/index.ut` 覆盖状态首页外壳，注入概览 Hero；实时数据仍由 `status/index` 视图渲染。
- `gugugaga.js` 负责外观切换、侧栏抽屉与滚动边缘。保存/应用仍使用 LuCI 页面底部原生按钮。

## 编译

```sh
git clone https://github.com/openwrt/openwrt.git
cd openwrt
./scripts/feeds update -a && ./scripts/feeds install -a
cp -r /path/to/luci-theme-gugugaga feeds/luci/themes/
mkdir -p package/feeds/luci
ln -sfn ../../../feeds/luci/themes/luci-theme-gugugaga package/feeds/luci/luci-theme-gugugaga
./scripts/feeds install -a
echo 'CONFIG_PACKAGE_luci-theme-gugugaga=y' >> .config
make defconfig
make package/feeds/luci/luci-theme-gugugaga/compile -j$(nproc) V=s
```

注意：Makefile 使用 `include ../../luci.mk`，必须放在 `feeds/luci/themes/` 下；不能塞进 `package/` 直接编译。

25.12 / main 产出 `.apk`（x86 路径通常为 `bin/packages/x86_64/base/`）。

## 安装与切换

```sh
apk add --allow-untrusted luci-theme-gugugaga-*.apk
uci set luci.main.mediaurlbase=/luci-static/gugugaga
uci commit luci
/etc/init.d/uhttpd restart
```

也可在 LuCI 的「系统 → 系统 → 语言和界面」中选择 `Gugugaga`。

## 设计约定

- 同心圆角：窗口 22 / 面板 16 / 卡片 12 / 控件 8 / 胶囊 999。
- 语义色 token：`--gg-accent`、`--gg-success`、`--gg-warning`、`--gg-danger`。
- 玻璃材质：壁纸渐变提供可折射内容，玻璃层带内高光与双层描边，避免纯色背景下「假玻璃」；文字统一使用黑白灰，强调色只用于控件。
- 深浅模式：`data-appearance` 支持 `auto` / `light` / `dark`，持久化到 `localStorage`。
- 浏览器不支持 `backdrop-filter` 时自动回退实色；无需手动降级开关。
- 回退：不支持 `backdrop-filter` 的浏览器自动使用实色面板。

## 兼容范围

仅 OpenWrt 25.12 / main，依赖 `luci-base`。不提供 24.10 / Lua 模板兼容层。
