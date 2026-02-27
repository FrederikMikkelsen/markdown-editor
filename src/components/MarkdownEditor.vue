<script setup lang="ts">
const content = defineModel<string>({ required: true })
</script>

<template>
  <div class="editor-pane">
    <textarea
      v-model="content"
      class="editor-textarea"
      placeholder="Write your markdown here..."
      spellcheck="false"
    />
  </div>
</template>

<style scoped>
.editor-pane {
  flex: 1;
  display: flex;
  min-width: 0;
  border-right: 1px solid var(--border-color);
}

.editor-textarea {
  width: 100%;
  height: 100%;
  padding: 1.25rem;
  border: none;
  outline: none;
  resize: none;
  font-family: 'SFMono-Regular', 'Consolas', 'Liberation Mono', 'Menlo', monospace;
  font-size: 0.9rem;
  line-height: 1.6;
  background: var(--editor-bg);
  color: var(--editor-text);
  tab-size: 2;
}

.editor-textarea::placeholder {
  color: var(--text-muted);
}
</style>
