<script setup lang="ts">
import { ref } from 'vue'
import MarkdownEditor from './components/MarkdownEditor.vue'
import MarkdownPreview from './components/MarkdownPreview.vue'

const previewOnly = ref(false)

const content = ref(`# Welcome to Markdown Editor

A simple **markdown editor** with a live preview.

## Features

- Real-time preview
- Standard markdown formatting
- Mermaid diagram support

## Example Table

| Feature       | Supported |
| ------------- | --------- |
| Bold          | Yes       |
| Italic        | Yes       |
| Code blocks   | Yes       |
| Mermaid       | Yes       |

## Code Example

\`\`\`js
function greet(name) {
  return \`Hello, \${name}!\`
}
\`\`\`

## Mermaid Diagram

\`\`\`mermaid
flowchart TD
    A[Open Editor] --> B[Write Markdown]
    B --> C{Has Diagrams?}
    C -->|Yes| D[Render Mermaid]
    C -->|No| E[Render HTML]
    D --> F[Live Preview]
    E --> F
\`\`\`

> Try editing the markdown on the left to see the preview update in real time!
`)
</script>

<template>
  <div class="app-layout">
    <header class="app-header">
      <h1>Markdown Editor</h1>
      <button
        class="view-toggle"
        @click="previewOnly = !previewOnly"
      >
        {{ previewOnly ? 'Split View' : 'Preview Only' }}
      </button>
    </header>
    <main class="app-main">
      <MarkdownEditor
        v-if="!previewOnly"
        v-model="content"
      />
      <MarkdownPreview
        :source="content"
        :full-width="previewOnly"
      />
    </main>
  </div>
</template>

<style scoped>
.app-layout {
  display: flex;
  flex-direction: column;
  height: 100vh;
}

.app-header {
  display: flex;
  align-items: center;
  padding: 0 1.25rem;
  height: 3rem;
  background: var(--header-bg);
  border-bottom: 1px solid var(--border-color);
  flex-shrink: 0;
  gap: 1rem;
}

.app-header h1 {
  font-size: 1rem;
  font-weight: 600;
  margin: 0;
  color: var(--text-primary);
}

.view-toggle {
  margin-left: auto;
  padding: 0.3rem 0.75rem;
  font-size: 0.8rem;
  font-weight: 500;
  border: 1px solid var(--border-color);
  border-radius: 5px;
  background: var(--bg);
  color: var(--text-secondary);
  cursor: pointer;
  transition: background 0.15s, color 0.15s;
}

.view-toggle:hover {
  background: var(--code-bg);
  color: var(--text-primary);
}

.app-main {
  display: flex;
  flex: 1;
  min-height: 0;
}

@media (max-width: 640px) {
  .app-main {
    flex-direction: column;
  }
}
</style>
