<template>
  <section id="tool" class="tool-wrap">
    <div class="container">
      <div class="tool-card">
        <p class="eyebrow">Browser demo</p>
        <h2>Drop it. Flip it. Hear it.</h2>
        <p class="lede">Bring a sound, or try one of ours. Hear what happens when time runs the other way.</p>
        <div class="sample-row">
          <button
            v-for="sample in samples"
            :key="sample.id"
            type="button"
            :class="{ active: clip && clip.id === sample.id }"
            @click="loadSample(sample)"
          >
            {{ sample.label }}
          </button>
        </div>
        <label class="dropzone">
          <input type="file" accept="audio/*" @change="onFile" />
          <strong>{{ clip ? clip.name : 'Choose a local audio file' }}</strong>
          <span>Only the file name stays on this page. The audio itself is not read.</span>
        </label>
        <div class="action-row">
          <button class="btn-ghost" type="button" @click="useVoiceDemo">Record your voice</button>
        </div>
        <div v-if="clip" class="stage">
          <div class="wave" aria-hidden="true">
            <span v-for="(bar, index) in visibleBars" :key="index" :style="{ height: bar + '%' }"></span>
          </div>
          <div class="range-grid">
            <label class="field">Start (seconds)
              <input v-model="start" type="number" min="0" />
            </label>
            <label class="field">End (seconds)
              <input v-model="end" type="number" min="0" />
            </label>
          </div>
          <div class="action-row">
            <button class="btn-ghost" type="button" @click="play('original')">Play original</button>
            <button class="btn" type="button" @click="play('reverse')">Play reversed</button>
            <button class="btn-ghost" type="button" @click="fakeDownload">Download WAV</button>
          </div>
          <p class="status">{{ status }}</p>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
/**
 * 学习要点:
 * 1. ref 保存当前示例、方向和起止秒数
 * 2. computed 在倒放时把波形数组反过来，页面会自己更新
 * 3. 文件框只取 name，不读取内容，也不请求麦克风
 */
import { computed, ref } from 'vue';
import { samples } from '../data/mockData';

const clip = ref(null);
const direction = ref('original');
const start = ref('0');
const end = ref('0');
const status = ref('Audio stays in the page for this demo.');

const visibleBars = computed(() => {
  if (!clip.value) return [];
  return direction.value === 'reverse' ? [...clip.value.bars].reverse() : clip.value.bars;
});

function barsFromName(name) {
  let seed = 0;
  for (const char of name) seed += char.charCodeAt(0);
  return Array.from({ length: 42 }, (_, index) => 18 + ((seed * (index + 3)) % 72));
}

function loadClip(next) {
  clip.value = { ...next, bars: barsFromName(next.name) };
  direction.value = 'original';
  start.value = '0';
  end.value = String(next.seconds);
  status.value = next.name + ' is ready. Switch direction to see the bars flip.';
}

function loadSample(sample) {
  loadClip({ id: sample.id, name: sample.label + ' sample', seconds: sample.seconds });
}

function onFile(event) {
  const file = event.target.files && event.target.files[0];
  event.target.value = '';
  if (!file) return;
  loadClip({ id: 'file', name: file.name, seconds: 8 });
}

function useVoiceDemo() {
  loadClip({ id: 'voice-demo', name: 'Voice note (demo)', seconds: 8 });
  status.value = 'Microphone permission is not requested. This is a labeled stand-in.';
}

function play(nextDirection) {
  direction.value = nextDirection;
  const label = nextDirection === 'reverse' ? 'reversed' : 'original';
  status.value = 'Showing the ' + label + ' view from ' + start.value + 's to ' + end.value + 's. No sound is generated.';
}

function fakeDownload() {
  status.value = 'Study page: no WAV file is created.';
}
</script>
