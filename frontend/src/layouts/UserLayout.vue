// 用户端布局（顶部导航 + 内容区）
<template>
  <el-container class="user-layout">
    <el-header class="user-header">
      <div class="header-inner">
        <div class="logo">购物互通</div>
        <el-menu
          mode="horizontal"
          :default-active="activeMenu"
          :router="true"
          class="nav-menu"
        >
          <el-menu-item index="/home">首页</el-menu-item>
          <el-menu-item index="/home/products">商品</el-menu-item>
          <el-menu-item index="/home/cart">购物车</el-menu-item>
          <el-menu-item index="/home/orders">我的订单</el-menu-item>
        </el-menu>
        <div class="user-area">
          <template v-if="auth.isLoggedIn.value">
            <el-dropdown @command="onCommand">
              <span class="user-name">
                {{ auth.user.value?.nickname }}
                <el-icon><ArrowDown /></el-icon>
              </span>
              <template #dropdown>
                <el-dropdown-menu>
                  <el-dropdown-item command="profile">个人中心</el-dropdown-item>
                  <el-dropdown-item command="logout" divided>退出登录</el-dropdown-item>
                </el-dropdown-menu>
              </template>
            </el-dropdown>
          </template>
          <template v-else>
            <el-button text @click="$router.push({ name: 'login' })">登录</el-button>
            <el-button type="primary" @click="$router.push({ name: 'register' })">注册</el-button>
          </template>
        </div>
      </div>
    </el-header>
    <el-main class="user-main">
      <router-view />
    </el-main>
    <el-footer class="user-footer">
      <span>© 2026 购物互通 · 课程设计演示</span>
    </el-footer>
  </el-container>
</template>

<script setup>
import { computed } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { ElMessage } from 'element-plus';
import { ArrowDown } from '@element-plus/icons-vue';
import { useAuthStore } from '@/stores/auth';

const route = useRoute();
const router = useRouter();
const auth = useAuthStore();

const activeMenu = computed(() => route.path);

function onCommand(cmd) {
  if (cmd === 'profile') {
    router.push({ name: 'profile' });
  } else if (cmd === 'logout') {
    auth.logout();
    ElMessage.success('已退出登录');
    router.push({ name: 'login' });
  }
}
</script>

<style lang="scss" scoped>
.user-layout {
  min-height: 100vh;
}

.user-header {
  background: #fff;
  border-bottom: 1px solid #ebeef5;
  padding: 0;
}

.header-inner {
  max-width: 1200px;
  margin: 0 auto;
  display: flex;
  align-items: center;
  height: 60px;
  padding: 0 16px;
}

.logo {
  font-size: 20px;
  font-weight: bold;
  color: #409eff;
  margin-right: 32px;
}

.nav-menu {
  flex: 1;
  border: none;
}

.user-area {
  display: flex;
  align-items: center;
  gap: 8px;
}

.user-name {
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  gap: 4px;
}

.user-main {
  max-width: 1200px;
  margin: 0 auto;
  padding: 24px 16px;
}

.user-footer {
  text-align: center;
  color: #909399;
  font-size: 12px;
}
</style>
