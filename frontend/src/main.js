import { createApp } from 'vue';
import App from './App.vue';
import router from './router';
import axios from 'axios';
import './index.css';  // Import Tailwind CSS or global styles
import '@fortawesome/fontawesome-free/css/all.min.css';
import '@fortawesome/fontawesome-free/js/all.min.js';

// Configure axios
axios.defaults.baseURL = 'http://localhost:5000/api';
const token = localStorage.getItem('token');
if (token) {
  axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
}

const app = createApp(App);
app.use(router);
app.mount('#app');
