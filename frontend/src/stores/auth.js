// Pinia 鉴权状态
import { defineStore } from 'pinia';
import { ref, computed } from 'vue';
import http from '@/utils/request';

export const useAuthStore = defineStore('auth', () => {
  const token = ref(localStorage.getItem('token') || '');
  const user = ref(JSON.parse(localStorage.getItem('user') || 'null'));

  const isLoggedIn = computed(() => !!token.value);
  const role = computed(() => user.value?.role || '');

  async function login(payload) {
    const data = await http.post('/auth/login', payload);
    token.value = data.token;
    user.value = data.user;
    localStorage.setItem('token', data.token);
    localStorage.setItem('user', JSON.stringify(data.user));
    return data;
  }

  async function register(payload) {
    const data = await http.post('/auth/register', payload);
    token.value = data.token;
    user.value = data.user;
    localStorage.setItem('token', data.token);
    localStorage.setItem('user', JSON.stringify(data.user));
    return data;
  }

  async function fetchProfile() {
    const data = await http.get('/auth/me');
    user.value = data;
    localStorage.setItem('user', JSON.stringify(data));
    return data;
  }

  function logout() {
    token.value = '';
    user.value = null;
    localStorage.removeItem('token');
    localStorage.removeItem('user');
  }

  return { token, user, isLoggedIn, role, login, register, fetchProfile, logout };
});
