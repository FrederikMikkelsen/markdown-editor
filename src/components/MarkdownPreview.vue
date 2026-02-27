<script setup lang="ts">
import { computed, ref, watch, nextTick } from 'vue'
import mermaid from 'mermaid'
import { renderMarkdown } from '../composables/useMarkdown'

const props = defineProps<{ source: string; fullWidth?: boolean }>()

const previewRef = ref<HTMLElement | null>(null)
const html = computed(() => renderMarkdown(props.source))

mermaid.initialize({
  startOnLoad: false,
  theme: 'default',
  securityLevel: 'loose',
})

let renderCounter = 0

watch(html, async () => {
  await nextTick()
  if (!previewRef.value) return

  const mermaidBlocks = previewRef.value.querySelectorAll<HTMLElement>('pre.mermaid')
  if (mermaidBlocks.length === 0) return

  renderCounter++
  const currentRender = renderCounter

  for (const block of mermaidBlocks) {
    const source = block.textContent ?? ''
    const id = `mermaid-${currentRender}-${Array.from(mermaidBlocks).indexOf(block)}`
    try {
      const { svg } = await mermaid.render(id, source)
      block.innerHTML = svg
    } catch {
      block.innerHTML = `<pre class="mermaid-error">Diagram syntax error</pre>`
    }
  }
})
</script>

<template>
  <div class="preview-pane" :class="{ 'preview-pane--full': fullWidth }">
    <div ref="previewRef" class="preview-content" v-html="html" />
  </div>
</template>

<style scoped>
.preview-pane {
  flex: 1;
  overflow-y: auto;
  min-width: 0;
}

.preview-pane--full {
  width: 100%;
}

.preview-content {
  padding: 1.25rem;
}
</style>
