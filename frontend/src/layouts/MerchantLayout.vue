// 商家端布局
<template>
  <el-container class="merchant-layout">
    <el-aside width="220px" class="merchant-aside">
      <div class="aside-logo">商家中心</div>
      <el-menu :default-active="route.path" :router="true">
        <el-menu-item index="/merchant/products">
          <el-icon><Goods /></el-icon>
          <span>商品管理</span>
        </el-menu-item>
        <el-menu-item index="/merchant/orders">
          <el-icon><Tickets /></el-icon>
          <span>订单管理</span>
        </el-menu-item>
      </el-menu>
    </el-aside>
    <el-container>
      <el-header class="merchant-header">
        <span>{{ route.meta?.title || '' }}</span>
        <el-dropdown @command="onCommand">
          <span class="user-name">
            {{ auth.user.value?.nickname }}
            <el-icon><ArrowDown /></el-icon>
          </span>
          <template #dropdown>
            <el-dropdown-menu>
              <el-dropdown-item command="logout" divided>退出登录</el-dropdown-item>
            </el-dropdown-menu>
          </template>
        </el-dropdown>
      </el-header>
      <el-main>
        <router-view />
      </el-main>
    </el-container>
  </el-container>
</template>

<script setup>
import { useRoute, useRouter } from 'vue-router';
import { ElMessage } from 'element-plus';
import { Goods, Tickets, ArrowDown } from '@element-plus/icons-vue';
import { useAuthStore } from '@/stores/auth';

const route = useRoute();
const router = useRouter();
const auth = useAuthStore();

function onCommand(cmd) {
  if (cmd === 'logout') {
    auth.logout();
    ElMessage.success('已退出登录');
    router.push({ name: 'login' });
  }
}
</script>

<style lang="scss" scoped>
.merchant-layout {
  min-height: 100vh;
}
.merchant-aside {
  background: #001529;
  color: #fff;
}
.aside-logo {
  height: 60px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 18px;
  font-weight: bold;
  color: #fff;
  border-bottom: 1px solid #1f2d3d;
}
:deep(.el-menu) {
  background: transparent;
  border: none;
}
:deep(.el-menu-item) {
  color: rgba(255, 255, 255, 0.85);
}
:deep(.el-menu-item.is-active) {
  background: #1890ff;
  color: #fff;
}
.merchant-header {
  background: #fff;
  display: flex;
  align-items: center;
  justify-content: space-between;
  border-bottom: 1px solid #ebeef5;
}
.user-name {
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  gap: 4px;
}
.el-main {
  background: #f0f2f5;
  padding: 24px;
}
</style>
