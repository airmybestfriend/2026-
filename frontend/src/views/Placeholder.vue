<template>
  <div class="placeholder-view">
    <el-card>
      <h2>{{ title }}</h2>
      <p>该页面将在后续任务中实现，敬请期待。</p>
    </el-card>
  </div>
</template>

<script setup>
import { computed } from 'vue';
import { useRoute } from 'vue-router';

const route = useRoute();
const title = computed(() => route.meta?.title || '占位页面');
</script>

<style lang="scss" scoped>
.placeholder-view {
  padding: 16px 0;
}
h2 {
  margin: 0 0 12px;
}
</style>
