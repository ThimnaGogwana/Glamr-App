<template>
  <div class="relative">
   <!-- Dropdown -->
    <div
      v-if="open"
      class="absolute right-0 mt-3 w-72 bg-white rounded-2xl shadow-lg border border-gray-100 z-50 p-4"
    >
      <!-- Currently In -->
      <p class="text-gray-500 text-sm mb-2">Currently in</p>

      <!-- User Info -->
      <div class="flex items-center space-x-3 mb-4">
        <div
          class="w-10 h-10 flex items-center justify-center rounded-full bg-gray-200 text-gray-700 font-semibold"
        >
          {{ userInitial }}
        </div>
        <div>
          <p class="font-medium text-gray-900">{{ user.username }}</p>
          <p class="text-sm text-gray-500">{{ user.email }}</p>
        </div>
      </div>

      <!-- Divider -->
      <div class="border-t my-3"></div>

      <!-- Account Section -->
      <p class="text-gray-500 text-sm mb-2">Your accounts</p>

      <div v-for="account in accounts" :key="account.email" class="flex items-center space-x-3 mb-2">
        <div class="w-8 h-8 flex items-center justify-center rounded-full bg-gray-200 text-gray-700 font-semibold text-xs">
          {{ account.name.charAt(0).toUpperCase() }}
        </div>
        <div>
          <p class="font-medium text-gray-900 text-sm">{{ account.name }}</p>
          <p class="text-xs text-gray-500">{{ account.email }}</p>
        </div>
      </div>

      <button
        @click="addAccount"
        class="text-left w-full text-sm text-gray-700 hover:text-[#c8a375] py-1"
      >
        Add Glamr account
      </button>

      <button
        @click="logout"
        class="text-left w-full text-sm text-gray-700 hover:text-[#c8a375] py-1"
      >
        Log out
      </button>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, watch } from "vue";
import { useRouter } from "vue-router";
import axios from "axios";

const props = defineProps({
  isOpen: {
    type: Boolean,
    required: true
  }
});

const emit = defineEmits(['close']);

const router = useRouter();
const open = ref(false);
const user = ref({
  name: "",
  username: "",
  email: "",
});

const accounts = ref([]);

const userInitial = computed(() => user.value.name ? user.value.name.charAt(0).toUpperCase() : "");

watch(() => props.isOpen, (newVal) => {
  open.value = newVal;
});

const fetchUser = async () => {
  try {
    const token = localStorage.getItem('token');
    if (token) {
      axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
    } else {
      delete axios.defaults.headers.common['Authorization'];
    }
    const response = await axios.get('/auth/me');
    user.value = response.data;
  } catch (error) {
    console.error('Failed to fetch user data:', error);
  }
};

const logout = () => {
  localStorage.removeItem('token');
  delete axios.defaults.headers.common['Authorization'];
  router.push('/');
};

const addAccount = () => {
  const isExisting = confirm('Is this an existing Glamr account? Click OK for existing, Cancel for new.');
  if (isExisting) {
    router.push('/add-account');
  } else {
    router.push('/signup');
  }
};

onMounted(() => {
  fetchUser();
  const storedAccounts = localStorage.getItem('glamrAccounts');
  if (storedAccounts) {
    accounts.value = JSON.parse(storedAccounts);
  }
});

window.addEventListener("click", (e) => {
  if (e.target.closest('.profile-icon')) return;
  const menu = document.querySelector(".relative");
  if (menu && !menu.contains(e.target)) {
    open.value = false;
    emit('close');
  }
});
</script>
