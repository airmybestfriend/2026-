// Axios 封装：基础配置 + 拦截器（token 注入、错误码处理）
import axios from 'axios';
import { ElMessage } from 'element-plus';
import router from '@/router';

const http = axios.create({
  baseURL: '/api/v1',
  timeout: 15000,
});

// 请求拦截器：自动注入 JWT
http.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// 响应拦截器：统一处理业务码
http.interceptors.response.use(
  (response) => {
    const { data } = response;
    if (data && data.code !== undefined) {
      if (data.code === 0) {
        return data.data;
      }
      // 业务异常
      ElMessage.error(data.message || '请求失败');
      return Promise.reject(data);
    }
    return data;
  },
  (error) => {
    const status = error.response?.status;
    const message = error.response?.data?.message || error.message;
    if (status === 401) {
      // 未登录或登录已过期
      localStorage.removeItem('token');
      ElMessage.error('登录已过期，请重新登录');
      router.push({ name: 'login' });
    } else {
      ElMessage.error(message || '网络异常');
    }
    return Promise.reject(error);
  }
);

export default http;
