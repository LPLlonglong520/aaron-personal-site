# 刘佩龙 · 个人网站（v2.0 · 沉浸式模块版）

> **一句话定位**：一个人，跑完 AI 应用的全生命周期。
> 给求职场景下的 HR / 面试官看——30 秒抓住定位，3 分钟看完证据。

纯静态、零依赖、零构建、零外部请求。每个模块有**专属的信息设计**，不做统一列表模板。
线上链接：<https://lpllonglong520.github.io/aaron-personal-site/>

---

## 一、目录结构

```
aaron-personal-site/
├── index.html                    # 页面骨架（10 个章节）
├── styles.css                    # 设计系统 / 明暗主题 / 3D 环 / 响应式 / 打印
├── app.js                        # 渲染 + 全部交互（含通用 3D 环引擎）
├── content/
│   ├── site-data.js              # ★ 全部文案、项目、时间线、工具、NOW、更新日志
│   └── honors.js                 # ★ 荣誉 3D 卡清单（图片 / 年份 / 徽记 / 授奖主体）
├── assets/honors/
│   ├── *.webp                    # 16 张荣誉原件（2.43 MB）
│   ├── thumb/*.webp              # 缩略图（349 KB）
│   └── manifest.json             # 图片清单源数据
├── .impeccable.md                # 设计上下文
└── README.md
```

**长期更新只改 `content/site-data.js` 一个文件**；表现层与内容层完全分离。

---

## 二、每个模块怎么展示（设计说明）

| 章节 | 专属展示形式 |
|---|---|
| 00 首屏 | 巨型姓名 + 主张锚点 + **3D 环形链路机**（7 张阶段卡绕环自动旋转、拖拽、点击联动链路控制台） |
| 01 定位 | **四象限定位图**（技术↔业务 × 个人↔组织，落点「全周期 FDE」）+ 旋转印章式超级个体徽章 + 金句 |
| 02 全周期链路 | **深色控制台**：电流沿链路流动、发光工位、STATION READOUT 读数面板，点选任一工位看证据 |
| 03 代表项目 | **3D Coverflow 展台**：三张产品卡透视轮播（左右键 / 圆点 / 点击），下方联动「职责·能力·指标·关键证据」剖面 |
| 04 效率跃迁 | **刻度尺对比**：刻度背景 + 前后条 + 游标，滚动入场动画，大倍数徽章（-83% / 120× / -70%） |
| 05 经历与教育 | **纵向轨道 + 发光列车**，随滚动沿轨道前进，站点进入视口点亮 |
| 06 荣誉殿堂 | **深色反转区 + 3D 环形卡牌墙**（沿用你认可的「光环荣誉殿堂」语言）：星尘背景、呼吸光晕、拖拽旋转、左右导航、年份时间轴切换、点击弹金色详情卡看原件 |
| 07 工具与方法 | **四轴雷达图**（按条目数客观计算）+ 工具矩阵筛选 + 核心能力四宫格 |
| 08 持续更新 | NOW 三列状态卡 + **终端式 CHANGELOG**（闪烁光标） |
| 09 联系 | 大号邮箱 + 一键复制 |

全局：星尘 canvas、呼吸光晕、细网格、章节轨、滚动进度、明暗双主题（记忆偏好）、`prefers-reduced-motion`、打印样式、响应式（1440/900/820/560/390）、键盘可访问。

---

## 三、本地预览与单文件

- 双击 `index.html` 即可（`file://` 直接可开）。
- 可选：`python -m http.server 8080` → <http://localhost:8080>。
- 离线单文件（CSS/JS/图片全内嵌）由 `python D:/WorkBuddy项目/_tmp/_mk_single.py` 生成到 `_导出/`，可拷贝或作附件。

---

## 四、怎么长期更新

| 想改什么 | 改哪里 |
|---|---|
| 定位、副标题、联系方式、版本 | `site-data.js` → `meta` |
| 首屏 5 个关键数字 | `heroStats` |
| 定位金句、四象限落点、超级个体数字 | `positioning` / `index.html` 的 `.matrix` |
| 全周期七步链路（首屏 3D 环 + 控制台共用） | `lifecycle` |
| 项目、职责、指标、关键证据（展台 + 剖面） | `projects` |
| 效率跃迁前后值 | `impact` |
| 工作经历 / 教育 | `timeline` |
| 荣誉文字摘要 | `honorsSummary` |
| 雷达轴、工具栈、核心能力 | `stack` / `coreAbilities` |
| NOW 与更新日志 | `now.items` / `now.changelog`（每次追加一条，同步 `meta.updated` / `meta.version`） |

### 新增一张荣誉图片

1. ffmpeg 生成两版（中性命名）：
   ```bash
   ffmpeg -y -i 原图.jpg -vf "scale='min(1400,iw)':-2" -c:v libwebp -quality 82 assets/honors/2027-xxx.webp
   ffmpeg -y -i 原图.jpg -vf "scale='min(420,iw)':-2"  -c:v libwebp -quality 72 assets/honors/thumb/2027-xxx.webp
   ```
2. 在 `content/honors.js` 追加一项（字段：`year / id / title / category / src / thumb / em / org / source`）。
3. 年份时间轴自动读取年份；`em` 是卡面徽记单字，`org` 是授奖主体，`source` 是来源说明。

---

## 五、隐私边界

- **原始素材未上传**：简历 docx/pdf、超级个体申请材料 docx、年度汇报 pptx、原始荣誉大图仍在 `D:\个人资料\AH荣誉+IP数字员工`；仓库只放成品页必需的压缩展示图与内容数据。
- **脱敏规则**：不写入工号、他人姓名、HRBP、绩效、内部域名 / 内网链接、客户名、合同号。含「第 35 批入选名单 + 内部邮箱 + 他人姓名工号」的超级个体公示原图**未收录**，改为文字数字徽章。
- 网站内联系方式与业绩数据均为简历中已用于求职场景的口径。
- 零外部字体 / 脚本 / 图片请求，打开页面不会向第三方泄露访问。
- **部署现状**：仓库为 public（GitHub 免费计划下私有仓库不提供 Pages），成品页公网可达，链接不对外发布；原始素材仍仅本地。

---

## 六、部署到 GitHub Pages

```bash
cd D:/WorkBuddy项目/个人网站
git init -b main
git add . && git commit -m "personal site v2.0"
git remote add origin https://github.com/LPLlonglong520/aaron-personal-site.git
git push -u origin main
```
Pages 来源：`main` 分支 `/` 根目录。推送后约 1–2 分钟生效。

---

## 七、验证记录（2026-12-26）

系统 Chrome + Playwright 实测（1440 / 390 视口）：0 个 JS 错误、桌面端 0 处布局溢出；
10 个章节轨、7 张首屏 3D 阶段卡、7 个链路工位、3 张展台卡、3 组刻度尺、5 条时间线、
3 个年份的荣誉 3D 卡、雷达图、4 组工具栈、4 项核心能力全部渲染；
主题切换、链路选中、展台切换、荣誉年份切换、详情弹窗与左右键 / Esc、工具筛选逐项通过。
移动端 3D 舞台侧卡超出视口属设计性溢出，已由 `body { overflow-x: hidden }` 收敛，无横向滚动。
