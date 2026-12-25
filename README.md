# dsh-glass-dream

GlassDream 璃梦 — 为 DeepSeek Harness（DSH）打造的液态玻璃主题插件。

项目按版本一步步搭建：从主题与流体背景骨架开始，逐层加入果冻玻璃质感、液态触感、底衬导航、SVG 折射、流体性能治理、主题预设、自定义字体与插件界面集成。纯客户端 UI 插件，宿主半 `lib/index.js` 只保留空的 `apply` 供 DSH 加载。

## 预览

![GlassDream 主界面预览](docs/preview.jpg)

![GlassDream 设置面板预览](docs/settings.png)

## 它是什么

开启后，为 DSH 网页换上一套可自由调节的液态玻璃外观。主题状态、外观设置保存在浏览器本地存储（`localStorage`），不修改宿主持久主题配置。

## 功能

- **渲染模式**：悬浮卡片（mica）/ 兼容模式（compat），可调玻璃模糊、磨砂、界面圆角、背景亮度。
- **流体背景**：可调流体色相与深度；流体画质分三档——自动（约 240 万像素 / 30fps）、省电（约 120 万像素 / 24fps）、高画质（约 400 万像素 / 60fps）；页面隐藏或画布不可见时自动暂停，恢复时补画，卸载时释放帧缓冲、纹理、着色器程序与 WebGL 上下文。
- **果冻玻璃质感**：低模糊、高饱和透射、多层高光、大圆角、细色散环与弹性回弹；浅色为清透奶玻璃，深色为烟蓝深玻璃。
- **液态触感**：
  - 悬停为无边界软圆形柔光（sheen），移出保留 380ms 淡出；
  - 悬停微抬、按压缩放、松开弹簧回弹；
  - 按压时柔光收紧变亮并扩散柔光涟漪；
  - 弹簧使用半隐式子步积分，小步长下保持稳定。
- **输入框与悬停卡片**：
  - 底部输入框悬停不倾斜、不位移；
  - 浅色模式工作区悬停卡片为浅白奶玻璃，标题、路径、时间与状态文字固定对比度。
- **选中底衬导航**：
  - 覆盖侧栏会话 / 页面、顶部标签（`role=tab`）、菜单选中项（`menuitemradio` / `menuitemcheckbox` / `option`）；
  - `liveRect` 每帧重测目标位置与尺寸，`activeCleanup` 单例中断旧动画；
  - 底衬插在目标元素内部 `z-index:-1`，始终位于文字下方，不遮挡文字；
  - 动画前读取目标选中态的计算样式复刻到底衬，静止后恢复原静态选中样式；
  - 底衬动画期间使用 SVG 位移图（`feImage` + `feDisplacementMap`，scale 32）做实时背景折射；
  - 按侧栏 / 标签栏 / 菜单容器分组，避免跨区域乱跳；
  - 尊重 `prefers-reduced-motion`，卸载时清理 observer / rAF / 定时器 / SVG / 样式。
- **设置面板**：在「设置 → GlassDream 璃梦」中调节玻璃模糊、磨砂、流体色相与深度、背景亮度、界面圆角、渲染模式与指针液态反馈；每个数值项都有滑块 + 数字输入框双向同步、范围钳制、单项「恢复默认」按钮与旧键迁移；面板保持简洁，不显示更新记录。
  - **主题预设**：一键切换「晨雾 / 深海 / 极光 / 暖昼」四套参数组合，不改变当前渲染模式。
  - **配置导入 / 导出 / 全部恢复默认**：导出为 `glassdream-settings.json`；导入时逐项校验、范围钳制、未知字段忽略并反馈应用数量；「全部恢复默认」清除所有外观覆盖。
  - **弹层独立材质**：设置菜单 / 下拉列表（`role=menu` / `role=listbox`）单独的不透明度（30%–100%）与模糊半径（0–40px），浅色为奶玻璃、深色为烟蓝玻璃。
  - **自定义字体**：导入 `.ttf / .otf / .woff / .woff2`（单个不超过 24MB，拒绝 `.ttc`），保存到 IndexedDB，逐条加载失败隔离；可切换使用、删除或回到默认字体。字体只保存在本机浏览器，不上传。
- **无障碍 / reduced-motion**：当系统开启 `prefers-reduced-motion: reduce` 时，CSS 呼吸/漂浮/过渡动画统一停用，倾斜、底衬导航、流体动画与指针触感跳过位移类效果，保留静态玻璃外观。
- **工程健壮性**：
  - 宿主类名统一收进 `SEAMS` seam 表（含悬停卡片根节点及其标题/路径/时间/状态/复制提示、侧栏 `sidebarCol`、详情列 `detailsCol`、`newSession` 按钮等），样式与交互只依赖 `data-dsh-*` 稳定属性，宿主升级改哈希或子串类名时只需维护一处映射；
  - 流体画布监听 `webglcontextlost`：阻止默认行为、停止旧循环、替换新 canvas、按退避重试重建 WebGL 上下文；GPU 冷启动/上下文创建失败时同样按 150ms → 300ms → 700ms → … → 10s 退避重试，成功后重置计数并重新接管交互涟漪。
- **插件详情页集成**：在「插件」页进入 `dsh-glass-dream` 详情页后，通过官方 `plugins.detail.section` 扩展槽在「来源信息」下方显示可滚动的「更新过程」列表。

## 一步一步搭起来的过程

版本号从 `0.1.0` 起步，按功能层逐步累积到 `1.2.0`：

- **0.1.0**：项目初始骨架——浏览器端主题注入、流体背景、本地设置存储与基础开关。
- **0.2.0**：完善设置面板——玻璃模糊、磨砂、流体色相 / 深度、背景亮度、界面圆角、渲染模式与指针液态反馈。
- **0.3.0**：主题玻璃质感成型——iOS 果冻玻璃（低模糊高饱和透射、高光带、细色散环、内发光、弹性回弹）；浅色奶玻璃与深色烟蓝玻璃双主题。
- **0.4.0**：流体画布性能治理——约 240 万像素预算、页面隐藏 / 画布离屏暂停、恢复补帧、WebGL 资源与上下文释放。
- **0.5.0**：触感引擎升级——软圆形柔光替代方框描边、悬停微抬、按压回弹、按压柔光涟漪；弹簧改用半隐式子步积分。
- **0.6.0**：底衬导航重写——`liveRect` 每帧追目标 + `activeCleanup` 单例中断，底衬放进目标行内部 `z-index:-1`，位于文字下方。
- **0.7.0**：底衬加入 SVG 位移折射（`feImage` + `feDisplacementMap`，scale 32），只在动画期间启用，不遮挡文字。
- **0.8.0**：选中底衬导航扩展到顶部标签、菜单选中项与列表选项；按侧栏 / 标签栏 / 菜单容器分组，避免跨区域乱跳。
- **0.9.0**：接入官方 `plugins.detail.section` 扩展槽，在插件详情页「来源信息」下方展示更新过程。
- **1.0.0**（2026-12-26）：整理为可发布的完整项目——品牌与文档统一、`.gitignore` 与 `files` 白名单、`dsh` 清单完善；设置界面精简，更新过程只在插件详情页展示。
- **1.1.0**（2026-12-26）：工程健壮性升级——宿主哈希类名统一收进 seam 表并用 `data-*` 属性驱动样式；设置面板新增数字输入双向同步、范围钳制、单项恢复默认与旧键迁移；流体画布加入 WebGL 上下文丢失恢复与 GPU 冷启动退避重试。
- **1.2.0**（2026-12-26）：全功能扩展——配置导入 / 导出 / 全部恢复默认、四套主题预设、弹层独立材质、流体画质三档、IndexedDB 自定义字体导入；reduced-motion 全链路；剩余宿主结构类名迁移至 seam 表；新增 GitHub 界面预览图、冒烟脚本与 CI。

## 文件结构

```text
glass-dream/
├─ package.json          # 插件元信息、exports、files、dsh 清单
├─ cordis.patch.yml      # bundle 补丁层：把 dsh-glass-dream 注册为一行
├─ README.md
├─ LICENSE               # AGPL-3.0-only
├─ docs/                 # README 界面预览图（preview.jpg / settings.png）
├─ scripts/
│  └─ smoke.mjs          # 无依赖冒烟检查（npm run smoke）
├─ .github/workflows/
│  └─ smoke.yml          # GitHub Actions 推送/PR 自动跑冒烟
├─ lib/
│  ├─ client.js          # 浏览器端：主题、设置、动画、流体、预设、字体、详情页更新记录
│  ├─ index.js           # 宿主半空 apply
│  └─ invariant.js       # package invariant companion
└─ .gitignore            # 忽略 .bak-* 等本地备份
```

## 安装

**方式一：插件管理器**

在 DSH「插件」页使用本地安装 / Git 仓库安装功能，选择本目录或仓库地址；安装后启用 `dsh-glass-dream`。

**方式二：手动放在 plugins 目录**

把整个项目目录放到 `~/.dsh/plugins/dsh-glass-dream`，然后在 profile（如 `~/.dsh/profiles/desktop/package.json`）中登记：

1. `dsh.profile.bundles` 追加 `"dsh-glass-dream"`；
2. `dependencies` 追加 `"dsh-glass-dream": "file:~/.dsh/plugins/dsh-glass-dream"`（或 Git 仓库地址）；
3. 在 profile 目录执行 `pnpm install`；
4. 重启 DSH 或刷新网页。

安装后打开 **设置 → GlassDream 璃梦** 调整外观；在 **插件 → dsh-glass-dream 详情页** 查看更新过程。

> `lib/client.js` 的改动需要重新加载插件或刷新网页才会生效。

## 开发自检

```powershell
npm run smoke
```

冒烟脚本检查 `package.json`、关键文件存在性、三个 JS 入口语法、核心功能标记、README 章节与预览图引用，不依赖第三方包；推送或提 PR 时 GitHub Actions 会自动运行同一脚本。

## 许可

AGPL-3.0-only（详见 [LICENSE](LICENSE)）。
