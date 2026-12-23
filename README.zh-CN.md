<p align="center">
  <img width="128" height="128" alt="v2s 应用图标" src="Assets.xcassets/AppIcon.appiconset/AppIcon-256.png" />
</p>

<h1 align="center">v2s</h1>

<p align="center">
  <strong>听外语，看母语。</strong><br />
  一款 Mac App，给通话、视频、直播和面对面交谈加上实时双语字幕。
</p>

<p align="center">
  <a href="https://apps.apple.com/app/id6845206237?mt=12"><img src="docs/assets/mac-app-store-badge-zh-CN.svg" alt="Mac App Store 下载" width="169"></a>
</p>

<p align="center">
  <a href="#安装">其他安装方式</a>
  &nbsp;·&nbsp;
  <a href="https://franklioxygen.github.io/v2s/">官网</a>
  &nbsp;·&nbsp;
  <a href="README.md">English</a>
</p>

<p align="center">
  <img width="900" alt="视频通话上方的 v2s 字幕栏，同时显示中文译文和英文原文" src="docs/images/subtitles.zh-CN.webp" />
</p>

开会时对方说的不是你的母语？看的直播没有字幕？v2s 会听取那个 App 的声音，把译文显示在屏幕顶部，原文就在下面一行。你不用离开正在用的窗口。

v2s 免费、开源。不需要注册账号，你的声音也不会传到 v2s 的服务器，因为根本没有这样的服务器。

## 能做什么

### 给某个 App 或麦克风加字幕

选择浏览器、视频播放器或会议软件，v2s 就只听这一个 App，不会听 Mac 上的其他声音。和身边的人交谈时可以用麦克风。你也可以同时开启多个来源，每个来源单独设置语言。

<p align="center">
  <img width="360" alt="v2s 菜单，可以选择来源、两种语言、模式和字幕样式" src="docs/images/menu.zh-CN.webp" />
</p>

### 保留整段对话

有一句没跟上？打开字幕记录，在原文和译文之间切换，复制需要的内容。会议太长时，打开「摘要」就能快速看到重点。

<p align="center">
  <img width="600" alt="字幕记录窗口，显示一场会议的译文" src="docs/images/transcript.zh-CN.webp" />
</p>

### 调到看着舒服

字号、颜色、描边、背景、宽度和位置都能改，调到适合你的屏幕为止。

<p align="center">
  <img width="600" alt="字幕设置，可以调整颜色、字号、宽度和透明度" src="docs/images/settings.zh-CN.webp" />
</p>

### 还有这些

| 设置 | 适合什么时候用 |
| --- | --- |
| **附着到源应用** | 让字幕跟着你正在听的 App |
| **录屏中隐藏** | 共享屏幕或录屏时，不让别人看到字幕 |
| **术语表** | 让人名和专业术语按你想要的方式翻译 |
| **显示** | 只看译文，或只看原文 |

除了字幕栏自己的小按钮，点击会直接落到后面的窗口上。

## 安装

需要 macOS 15 或更高版本，Apple 芯片和 Intel 的 Mac 都可以用。

下面的方式任选一种，装的都是同一个免费 App。

- **Mac App Store**：[获取 v2s](https://apps.apple.com/app/id6845206237?mt=12)。这是最简单的方式，由 App Store 负责更新。中国大陆区暂未上架，请用下面两种方式。
- **Homebrew**：运行下面的命令。
- **直接下载**：从[最新版本](https://github.com/franklioxygen/v2s/releases/latest)页面下载 `.app.zip`，解压后把 `v2s.app` 移到「应用程序」文件夹。

```bash
brew install --cask franklioxygen/v2s/v2s
```

Homebrew 版和直接下载版都经过 Apple 公证，并自带更新功能。新版本可能比 App Store 更早到。

<details>
<summary>Homebrew 的更多用法</summary>

如果「应用程序」里已经有 `v2s.app`，请加上 `--adopt`，让 Homebrew 接管这个副本，而不是因为无法覆盖而报错：

```bash
brew install --cask --adopt franklioxygen/v2s/v2s
```

如果想用 Homebrew 更新，而不是在 App 里更新：

```bash
brew upgrade --cask --greedy v2s
```

</details>

## 开始使用

1. **打开 v2s**。图标会出现在屏幕顶部的菜单栏里，点一下它。
2. **选择来源**：你想听懂的那个 App，或者麦克风。
3. **选择两种语言**：对方说的语言，和你想看的语言。如果 Mac 需要下载语言包，v2s 会自动开始下载，或告诉你在「系统设置」的哪里下载。
4. **点击「开始」**。第一次使用时，macOS 会请你允许语音识别，以及使用麦克风或其他 App 的音频。

### 该选哪种模式？

| 模式 | 适合 | 效果 |
| --- | --- | --- |
| **平衡** | 大多数通话和视频 | 句子好读，延迟也不大 |
| **跟随** | 会议和直播 | 字幕出得最快，但句子更短 |
| **阅读** | 讲座和课程 | 句子更完整，但出现得稍晚 |

## 支持的语言

v2s 提供 Apple 语音识别和翻译在你的 Mac 上支持的语言，所以具体有哪些取决于你的 Mac，也会随 macOS 更新而增加。在 macOS 26 或更高版本上，只要你的 Mac 和所选语言支持，v2s 就会使用 Apple 新一代的语音识别。

App 界面有英语、简体中文、西班牙语、德语、日语、法语、韩语、阿拉伯语、葡萄牙语和俄语。

## 隐私

- **不收集任何数据**。没有账号、统计分析、广告或追踪。
- **翻译在你的 Mac 上完成。**
- **语音识别尽量在你的 Mac 上完成**。有些语言在部分 Mac 上没有本地模型，Intel Mac 尤其常见。这时 macOS 会把声音发给 Apple 的服务器识别，需要联网，v2s 会提示你。
- **字幕记录不会存到硬盘**。它只保留在内存里，清空或退出 v2s 后就没有了。

完整内容请看[隐私政策](https://franklioxygen.github.io/v2s/privacy.html#zh)。

## 反馈

遇到问题，或者想要新功能？欢迎[提交 issue](https://github.com/franklioxygen/v2s/issues)。

## 从源码构建

需要 Xcode 26 或更高版本。

```bash
git clone https://github.com/franklioxygen/v2s.git
cd v2s
open v2s.xcodeproj
```

也可以在终端里构建：

```bash
xcodebuild -project v2s.xcodeproj -scheme v2s -configuration Debug build
```

为 Intel Mac 构建：

```bash
swift build -c release --arch x86_64
```

v2s 用 [Silero VAD](THIRD_PARTY_NOTICES.md) 模型判断有没有人在说话，模型由 Apple 的 Core ML 运行。转换后的模型可以用[这个脚本](scripts/convert_silero_vad_coreml.py)重新生成。

## 许可证

MIT

Apple、Apple 标志、Mac 和 macOS 是 Apple Inc. 在美国及其他国家和地区注册的商标。App Store 是 Apple Inc. 的服务标记。
