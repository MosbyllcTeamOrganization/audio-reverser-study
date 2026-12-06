# Audio Reverser Study: Vue 3 Architecture & Derived Playback State Guide

[![Vue 3](https://img.shields.io/badge/Vue-3.5.13-42b883.svg?style=flat-square&logo=vuedotjs)](https://vuejs.org/)
[![Vite](https://img.shields.io/badge/Vite-6.1.0-646cff.svg?style=flat-square&logo=vite)](https://vitejs.dev/)
[![Original Project](https://img.shields.io/badge/Original%20Website-audio--reverser.com-purple.svg?style=flat-square)](https://www.audio-reverser.com)
[![Zero Backend](https://img.shields.io/badge/Backend-None%20(Pure%20Static)-green.svg?style=flat-square)](#)
[![No Credentials](https://img.shields.io/badge/Security-Zero%20Env%20Secrets-brightgreen.svg?style=flat-square)](#)

---

## Original Platform Overview: What is Audio Reverser?

The original product [**audio-reverser.com**](https://www.audio-reverser.com) is a browser audio tool for hearing a familiar sound in the opposite direction.

### The Core Problem Solved
People want to reverse a short file, a voice note, or a sung phrase without installing an editor. The useful comparison is simple: keep the original, play the reverse, and optionally keep only one moment.

### Original Platform Features
On [audio-reverser.com](https://www.audio-reverser.com), the homepage is built around:

1. **Local file input** for audio the browser can decode.
2. **A short voice recording** as an alternative to a file.
3. **Original and reversed playback**, with an optional start and end.
4. **A WAV download** of the reversed selection.
5. **A reverse singing challenge** on a separate page. This study repository stops at the homepage.

---

## Educational Edition Scope & Pedagogical Goals

This repository (`audio-reverser-study`) is an isolated Vue 3 reconstruction of that homepage. It keeps the visible shell and a local stand-in for the controls.

> **Important Student Notice**
> Nothing in this project reads audio bytes, asks for a microphone, uploads a file, or calls a server. Choosing a file stores only its name in component state. There is **no backend, no account, and no `.env` file**.

### Key Learning Outcomes
- Split a homepage into single-file components and assemble them from `App.vue`.
- Use `ref` for the current clip, direction, and time range.
- Use `computed` so the waveform flips when the direction changes.
- Render repeated sections from plain data with `v-for`.

---

## Architectural Visualizations

### 1. Component Hierarchy
```mermaid
graph TD
    App["App.vue"] --> Header["SiteHeader.vue"]
    App --> Hero["HeroSection.vue"]
    App --> Tool["AudioTool.vue"]
    App --> Info["InfoSections.vue"]
    App --> Faq["FaqSection.vue"]
    App --> Cta["CtaBand.vue"]
    App --> Footer["SiteFooter.vue"]
    Data["mockData.js"] --> Header
    Data --> Hero
    Data --> Tool
    Data --> Info
    Data --> Faq
```

### 2. Direction State
```mermaid
stateDiagram-v2
    [*] --> Empty
    Empty --> Ready: Choose a sample, a file name, or the voice stand-in
    Ready --> Original: Play original
    Ready --> Reversed: Play reversed
    Original --> Reversed: Switch direction
    Reversed --> Original: Switch direction
```

---

## In-Depth Concept: `computed` as a Derived View

The bars are not edited by hand when the student presses "Play reversed". The component stores one array and a direction, then derives the visible array.

```javascript
const visibleBars = computed(() => {
  if (!clip.value) return [];
  return direction.value === "reverse"
    ? [...clip.value.bars].reverse()
    : clip.value.bars;
});
```

Vue re-renders the `v-for` when `direction` changes. The source clip stays intact, which matches the product idea that reverse playback does not replace the original.

The file input is deliberately shallow:

```javascript
function onFile(event) {
  const file = event.target.files && event.target.files[0];
  event.target.value = "";
  if (!file) return;
  loadClip({ id: "file", name: file.name, seconds: 8 });
}
```

`file.name` is the only value kept. The function does not call `file.arrayBuffer()`, `FileReader`, or `fetch`.

---

## Source Code Directory Breakdown

```text
audio-reverser-study/
├── index.html
├── package.json
├── vite.config.js          # Dev server on port 3005
├── README.md
└── src/
    ├── main.js
    ├── App.vue
    ├── style.css
    ├── data/mockData.js    # Homepage copy, steps, and FAQ
    └── components/
        ├── SiteHeader.vue
        ├── HeroSection.vue
        ├── AudioTool.vue   # Samples, file name, fake waveform
        ├── InfoSections.vue
        ├── FaqSection.vue
        ├── CtaBand.vue
        └── SiteFooter.vue
```

---

## Component Implementation Details

### 1. `AudioTool.vue`
- Sample buttons call `loadSample()` and mark the active chip with `:class`.
- `barsFromName()` builds a repeatable bar chart from the label, so the picture is stable for the same name and is not real peak data.
- Start and end inputs use `v-model`. They only change the status sentence.
- "Download WAV" sets a status message. It does not create a file.

### 2. `FaqSection.vue`
- `openIndex` is a `ref`.
- Clicking the open item sets it back to `null`.
- `v-show` hides the answer without destroying the element.

### 3. `InfoSections.vue`
- One component renders both numbered steps and ordinary cards.
- The `kind` field in `mockData.js` chooses the grid class.

---

## Getting Started

### Prerequisites
- Node.js 18 or newer
- npm

### Installation & Local Development
```bash
cd audio-reverser-study
npm install
npm run dev
```

Open `http://localhost:3005`.

### Production Build
```bash
npm run build
npm run preview
```

---

## Recommended Exercises for Students

1. Add a fourth sample to `samples` in `mockData.js` and confirm the waveform changes with the name.
2. Disable "Play reversed" until both start and end are valid numbers and end is greater than start.
3. Replace the status sentence with a small result panel component that receives `clip` and `direction` as props.
