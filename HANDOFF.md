# gugugaga 交接文档

## 交接状态

代码与静态预览已完成；**未完成 SDK 实编译与真机验证**。接手人需先完成第 1、2 项验证，再继续功能迭代。

## 1. 快速开始

### 编译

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

注意：Makefile 使用 `include ../../luci.mk`，必须放在 `feeds/luci/themes/` 下。直接放 `package/` 会找不到 `luci.mk`。

也可直接使用 GitHub Actions：`.github/workflows/build.yml` 会用 main snapshot x86 SDK 编译并上传 `.apk`，推送 `v*` 标签会自动发 Release。

25.12 / main 输出 `.apk`，x86 常见路径：`bin/packages/x86_64/base/`。

### 安装与切换

```sh
apk add --allow-untrusted luci-theme-gugugaga-*.apk
uci set luci.main.mediaurlbase=/luci-static/gugugaga
uci commit luci
/etc/init.d/uhttpd restart
```

也可在 LuCI「系统 → 系统 → 语言和界面」选择 `Gugugaga`。

## 2. 文件职责

| 文件 | 职责 |
| --- | --- |
| `Makefile` | 包定义，依赖 `luci-base`，安装后清理 UCI 主题项 |
| `root/etc/uci-defaults/30_luci-theme-gugugaga` | 注册 `luci.themes.Gugugaga`，首次安装设为默认 |
| `ucode/template/themes/gugugaga/header.ut` | HTML 壳层、侧栏骨架、CSS/JS 引入、外观初始化 |
| `ucode/template/themes/gugugaga/footer.ut` | 闭合结构、加载菜单模块 |
| `ucode/template/themes/gugugaga/sysauth.ut` | 登录页 |
| `ucode/template/admin_status/index.ut` | 状态首页 Hero 覆盖 |
| `htdocs/luci-static/gugugaga/cascade.css` | 全部视觉：token、玻璃、CBI 覆盖、响应式 |
| `htdocs/luci-static/gugugaga/gugugaga.js` | 外观切换、抽屉、滚动边缘 |
| `htdocs/luci-static/gugugaga/wallpaper.svg` | 玻璃折射用壁纸 |
| `htdocs/luci-static/gugugaga/logo.svg` | 品牌标识 |
| `htdocs/luci-static/resources/menu-gugugaga.js` | 依 LuCI 原生菜单树生成侧栏 |
| `preview/` | 静态成品预览，非运行时资源 |

## 3. 常见修改点

- **改颜色**：只改 `cascade.css` 顶部 token。文字用 `--gg-text*`，强调色用 `--gg-accent*`，玻璃用 `--gg-surface*`。
- **改菜单字号/选中态**：搜索 `.gg-nav-item`、`.gg-nav-group-title`、`--gg-nav-*`。
- **改圆角**：`--gg-r-window/panel/card/control/pill`。
- **改玻璃强度**：`--gg-blur`、`--gg-surface`、`--gg-glass-*`。
- **改登录页**：`ucode/template/themes/gugugaga/sysauth.ut` 与 `.gg-auth*` 样式。
- **改状态首页**：`ucode/template/admin_status/index.ut` 与 `.gg-hero*` 样式。
- **改菜单逻辑**：`menu-gugugaga.js`，依赖 `ui.menu.load()`、`L.env.dispatchpath`、`L.url()`。

## 4. 验收清单

编译前：

- [ ] `css` 花括号配对
- [ ] ucode 模板 `if/endif`、`for/endfor` 配对
- [ ] 预览无控制台报错

真机：

- [ ] 主题可在「语言和界面」中选中
- [ ] 登录页可提交，深浅模式正常
- [ ] 状态首页 Hero 显示，实时数据卡片正常
- [ ] 网络/无线/系统页表单、表格、按钮无错位
- [ ] 保存/应用按钮位置与行为正常
- [ ] 移动端抽屉可开合，滚动边缘正常
- [ ] 无 JS 报错

## 5. 下一步优先级

1. SDK 编译与主分支构建验证。
2. 状态首页模板覆盖优先级确认。
3. 壁纸压缩：PNG → WebP/JPEG，目标 < 300 KB。
4. i18n 审计与长文本布局检查。
5. 可访问性：键盘、焦点、对比度、reduced-motion。
6. CI 自动出包与发布材料。

## 6. 不要重复踩的坑

- 用户说“字体颜色”时，只改 `color`，不要改壁纸或强调色。
- 不要加顶部保存快捷栏、页面标题顶栏或性能模式开关，均已评审移除。
- 子菜单不要竖线导轨；选中态不要白色卡片或彩色高亮。
- 强调色用于控件，不用于正文；正文浅黑深白。
- Liquid Glass 是克制折射 + 细亮边，不是彩色毛玻璃。
