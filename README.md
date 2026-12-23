<p align="center">
  <img width="128" height="128" alt="v2s app icon" src="Assets.xcassets/AppIcon.appiconset/AppIcon-256.png" />
</p>

<h1 align="center">v2s</h1>

<p align="center">
  <strong>Hear one language, read another.</strong><br />
  A Mac app that adds live bilingual subtitles to calls, videos, streams and conversations.
</p>

<p align="center">
  <a href="https://apps.apple.com/app/id6845206237?mt=12"><img src="docs/assets/mac-app-store-badge-en.svg" alt="Download on the Mac App Store" width="188"></a>
</p>

<p align="center">
  <a href="#install">Other ways to install</a>
  &nbsp;·&nbsp;
  <a href="https://franklioxygen.github.io/v2s/">Website</a>
  &nbsp;·&nbsp;
  <a href="README.zh-CN.md">中文</a>
</p>

<p align="center">
  <img width="900" alt="A video call with the v2s subtitle bar above it, showing an English translation and the original Japanese" src="docs/images/subtitles.en.webp" />
</p>

In a meeting that isn't in your language? Watching a stream that has no subtitles? v2s listens to the app, shows the translation at the top of your screen and keeps the original words right below it. You never have to leave the window you are using.

v2s is free and open source. There is no account to create, and your audio never goes to a v2s server, because there isn't one.

## What You Can Do

### Caption one app, or your microphone

Pick a browser, a video player or a meeting app, and v2s listens to that app only, not to everything your Mac plays. Use the microphone for people in the same room. You can also run several sources at once, each with its own languages.

<p align="center">
  <img width="360" alt="The v2s menu, with a source, two languages, a mode and subtitle settings" src="docs/images/menu.en.webp" />
</p>

### Keep the whole conversation

Missed something? Open the transcript, switch between the original and the translation, and copy what you need. **Summarize** gives you the short version of a long call.

<p align="center">
  <img width="600" alt="The transcript window with the translated text of a meeting" src="docs/images/transcript.en.webp" />
</p>

### Make it easy to read

Change the text size, colors, outline, background, width and position until the subtitles suit your screen.

<p align="center">
  <img width="600" alt="The subtitle settings for color, size, width and opacity" src="docs/images/settings.en.webp" />
</p>

### And more

| Setting | Good for |
| --- | --- |
| **Attach to Source** | Keeping the subtitles with the app you are listening to |
| **Invisible in Recording** | Sharing or recording your screen without the subtitles |
| **Glossary** | Getting names and technical terms translated the way you want |
| **Display** | Showing only the translation, or only the original |

Clicks go through the subtitle bar to the window behind it, except on its own small buttons.

## Install

You need macOS 15 or newer, on a Mac with Apple silicon or an Intel processor.

Choose one of these. All of them install the same free app.

- **Mac App Store:** [get v2s](https://apps.apple.com/app/id6845206237?mt=12). This is the easiest way, and the App Store keeps it up to date. It is not available in mainland China.
- **Homebrew:** run the command below.
- **Direct download:** get the `.app.zip` file from the [latest release](https://github.com/franklioxygen/v2s/releases/latest), unzip it and move `v2s.app` to Applications.

```bash
brew install --cask franklioxygen/v2s/v2s
```

The Homebrew and direct versions are notarized by Apple and have a built-in updater. New versions can reach them before the App Store.

<details>
<summary>More about Homebrew</summary>

If `v2s.app` is already in your Applications folder, add `--adopt` so that Homebrew takes over that copy instead of refusing to overwrite it:

```bash
brew install --cask --adopt franklioxygen/v2s/v2s
```

To update through Homebrew instead of inside the app:

```bash
brew upgrade --cask --greedy v2s
```

</details>

## Get Started

1. **Open v2s.** Its icon appears in the menu bar at the top of your screen. Click it.
2. **Choose a source:** the app you want to understand, or your microphone.
3. **Choose two languages:** the one being spoken and the one you want to read. If your Mac needs a language download, v2s starts it or shows you where to get it in System Settings.
4. **Click Start.** The first time, macOS asks you to allow speech recognition, and the microphone or audio from other apps.

### Which mode should I use?

| Mode | Good for | What to expect |
| --- | --- | --- |
| **Balanced** | Most calls and videos | Readable sentences without much delay |
| **Follow** | Live meetings and streams | The fastest subtitles, in shorter pieces |
| **Reading** | Lectures and courses | Fuller sentences that appear a little later |

## Languages

v2s offers the languages that Apple's speech recognition and translation support on your Mac, so the list depends on your Mac and grows with macOS. On macOS 26 or newer, v2s uses Apple's newer speech recognition where your Mac and language support it.

The app itself is available in English, Simplified Chinese, Spanish, German, Japanese, French, Korean, Arabic, Portuguese and Russian.

## Privacy

- **Nothing is collected.** No account, no analytics, no ads and no tracking.
- **Translation happens on your Mac.**
- **Speech recognition happens on your Mac whenever it can.** Some languages have no on-device model on some Macs, most often Intel ones. For those, macOS sends the audio to Apple's servers, which needs an internet connection. v2s tells you when this is the case.
- **Transcripts are not saved.** They stay in memory until you clear them or quit v2s.

Read the full [privacy policy](https://franklioxygen.github.io/v2s/privacy.html).

## Feedback

Found a bug or missing something? [Open an issue](https://github.com/franklioxygen/v2s/issues).

## Build from Source

You need Xcode 26 or newer.

```bash
git clone https://github.com/franklioxygen/v2s.git
cd v2s
open v2s.xcodeproj
```

Or build it in the terminal:

```bash
xcodebuild -project v2s.xcodeproj -scheme v2s -configuration Debug build
```

To build for an Intel Mac:

```bash
swift build -c release --arch x86_64
```

v2s finds speech with the [Silero VAD](THIRD_PARTY_NOTICES.md) model, which runs on Apple's Core ML. You can reproduce the converted model with [this script](scripts/convert_silero_vad_coreml.py).

## License

MIT

Apple, the Apple logo, Mac, and macOS are trademarks of Apple Inc., registered in the U.S. and other countries and regions. App Store is a service mark of Apple Inc.
