<template>
  <div class="min-h-screen bg-gray-100 flex items-start justify-center p-5 gap-5">
    <LeftPanel ref="leftPanel" />
    <RightPanel @follow-up="handleFollowUp" />
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import LeftPanel from './components/LeftPanel.vue'
import RightPanel from './components/RightPanel.vue'

const leftPanel = ref<InstanceType<typeof LeftPanel>>()

function handleFollowUp(instruction: string) {
  leftPanel.value?.handleFollowUp(instruction)
}
</script>
