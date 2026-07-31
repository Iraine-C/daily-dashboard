# 生活工作台 · Personal Dashboard

清新薄荷绿主题的手机端 PWA 个人工作台。集成 6 大分类模块，**支持 PWA 安装到主屏**、**接入真实数据接口**（华尔街见闻财经要闻/快讯 + 抖音/快手/B站/微博/知乎/36氪全网热榜），所有数据通过 localStorage 持久化。

## 🌐 公网访问

> 📱 **手机扫码/直接访问：[https://webview.e2b.bj3.sandbox.cloudstudio.club/?x-cs-sandbox-id=fec5719169084cfebca2dc231eb16c5f&x-cs-sandbox-port=8000](https://webview.e2b.bj3.sandbox.cloudstudio.club/?x-cs-sandbox-id=fec5719169084cfebca2dc231eb16c5f&x-cs-sandbox-port=8000)**

- 📲 iOS Safari 打开后点击「分享 → 添加到主屏」即可像 App 一样全屏使用
- 🖥️ Chrome/Edge 浏览器地址栏右侧会出现「安装」按钮，一键安装为桌面 PWA

## ✨ 核心特性

### 📱 PWA 化
- ✅ **manifest.webmanifest** + iOS apple-touch-icon + Android mobile-web-app-capable
- ✅ **Service Worker** (`sw.js`)：API 走 network-first（失败降级到本地数据），静态资源 cache-first
- ✅ **Standalone 单文件版** (`index-standalone.html`)：所有图标/manifest 内联为 data URL，可直接分享单文件
- ✅ 真实数据：财经要闻 24h 热门 + 7x24 快讯 + 6 大平台全网热榜

### 📊 6 大分类模块
| 模块 | 核心功能 |
| --- | --- |
| 📰 **每日新闻** | 📊 财经要闻 (华尔街见闻) + ⚡ 7x24 快讯 + 🔥 爆款视频 (抖音/快手/B站/微博/知乎/36氪) + ❤️ 我的收藏 |
| 📈 **股市复盘** | 大盘/板块/个股/情绪/感悟/次日 6 段式记录 + 按日回看 |
| 💪 **每日锻炼** | 产后康复 + 金刚功 + 长寿功+揽气 三项打卡 + 时长/感受/连续天数 |
| 🍼 **早教计划** | 自动计算宝宝日龄（默认 2026-03-12 出生） + 5 项蒙氏任务 + 反应记录 |
| 📚 **英语学习** | 雅思听力 5 篇轮播 + 多邻国打卡 + 英文绘本记录 + 学习时长统计 |
| 💬 **亲子口语** | 8 大生活场景 × 5-10 句中英对照 + 收藏夹 |

## 🌐 真实数据源

| 用途 | 接口 | 说明 |
| --- | --- | --- |
| 财经要闻（24h 热门） | `https://api-one.wallstcn.com/apiv1/content/articles/hot?period=day` | 华尔街见闻，无 key |
| 7x24 财经快讯 | `https://api-one.wallstcn.com/apiv1/content/lives?channel=global-channel&limit=20` | 实时滚动 |
| 6 大平台热榜 | `https://uapis.cn/api/v1/misc/hotboard?type={platform}&limit=15` | 抖音/快手/B站/微博/知乎/36氪 免注册 |

> 所有 API 已验证支持 CORS（动态回显 origin），浏览器可直接调用。
> 失败时自动降级到本地预置数据 + 重试按钮。

## 📁 文件清单

```
/workspace/
  ├── index.html              # 主版本（多文件 PWA：依赖 manifest.webmanifest + sw.js）
  ├── index-standalone.html   # 单文件版（图标/manifest 内联，可独立分享）
  ├── manifest.webmanifest    # PWA 清单
  ├── sw.js                   # Service Worker 离线缓存
  ├── icon-192.png            # PWA 图标
  ├── icon-512.png            # PWA 图标
  ├── apple-touch-icon.png    # iOS 图标
  └── README.md
```

## 🚀 本地运行

```bash
# 方式 1：Python 静态服务
python3 -m http.server 8000 --directory /workspace
# 浏览器访问 http://127.0.0.1:8000/

# 方式 2：直接打开（Service Worker 不可用，但功能完整）
open /workspace/index.html
```

## ⚙️ 自定义配置

### 修改宝宝出生日
编辑 `index.html` 中：
```js
const BABY_BIRTH = '2026-03-12';  // 改为实际出生日
```

### 替换/扩展新闻源
编辑 `index.html` 中 `loadNews()` 函数，添加新 API 即可。

### 替换雅思听力素材
编辑 `index.html` 中 `IELTS_LIST` 数组：
```js
{ title, dur, diff, scene, script }
```

### 重置数据
浏览器控制台：
```js
localStorage.clear(); location.reload();
```

## 🛠️ 技术栈
- 纯原生 HTML / CSS / JavaScript，零依赖
- CSS 变量定义主题，Flexbox / Grid 布局
- 媒体查询 + JS 实现手机 / 桌面双布局
- localStorage 持久化
- Service Worker 离线缓存
- 真实 REST API 拉取（fetch + AbortController 超时控制）

## 📱 浏览器兼容
- ✅ iOS Safari 12+
- ✅ Android Chrome 70+
- ✅ Desktop Chrome / Edge / Safari / Firefox
