<template>
  <div class="bg-[#fffdfb] min-h-screen">
    <Header v-if="!isAuthPage" />
    <Closet v-if="showCloset" :isModal="true" @close="showCloset = false" />
    <router-view />
  </div>
</template>

<script>
import { computed, ref, provide } from 'vue';
import { useRoute } from 'vue-router';
import Header from './components/Header.vue';
import Closet from './components/Closet.vue';

export default {
  components: {
    Header,
    Closet
  },
  setup() {
    const route = useRoute();
    const isAuthPage = computed(() => ['/', '/login', '/signup', '/forgot-password', '/about', '/contact'].includes(route.path));
    const showCreatePost = ref(false);
    const showCloset = ref(false);
    const isLoggedIn = ref(!!localStorage.getItem('token'));
    const searchQuery = ref('');
    provide('showCreatePost', showCreatePost);
    provide('showCloset', showCloset);
    provide('isLoggedIn', isLoggedIn);
    provide('searchQuery', searchQuery);
    return { isAuthPage, showCloset };
  }
}
</script>

<style>
/* global styles if needed */
</style>
