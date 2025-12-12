 import { createRouter, createWebHistory } from 'vue-router';
import Home from '../views/Home.vue';
import Products from '../views/Products.vue';
import Login from '../views/Login.vue';
import Signup from '../views/Signup.vue';
import ForgotPassword from '../views/ForgotPassword.vue';
import CreatePost from '../components/CreatePost.vue';
import LandingPage from '../views/LandingPage.vue';
import About from '../views/About.vue';
import Closet from '../components/Closet.vue';
import ContactForm from '../views/ContactForm.vue';
import Challenges from '../views/Challenges.vue';
import Trends from '../views/Trends.vue';

const routes = [
  { path: '/', name: 'LandingPage', component: LandingPage },
  { path: '/about', name: 'About', component: About },
  { path: '/home', name: 'Home', component: Home },
  { path: '/products', name: 'Products', component: Products },
  { path: '/login', name: 'Login', component: Login },
  { path: '/signup', name: 'Signup', component: Signup },
  { path: '/forgot-password', name: 'ForgotPassword', component: ForgotPassword },
  { path: '/create-post', name: 'CreatePost', component: CreatePost },
  { path: '/closet', name: 'Closet', component: Closet },
  { path: '/contact', name: 'ContactForm', component: ContactForm },
  { path: '/challenges', name: 'Challenges', component: Challenges },
  { path: '/trends', name: 'Trends', component: Trends }
];

const router = createRouter({
  history: createWebHistory(),
  routes
});

export default router;
