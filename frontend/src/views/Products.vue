<template>
  <div class="container mx-auto p-4">
    <h1 class="text-3xl font-bold mb-4">Products</h1>
    <div v-if="loading">Loading...</div>
    <div v-else-if="error">{{ error }}</div>
    <div v-else class="grid grid-cols-1 md:grid-cols-3 gap-4">
      <div v-for="product in products" :key="product.id" class="border p-4 rounded">
        <h2 class="text-xl font-bold">{{ product.name }}</h2>
        <p>{{ product.description }}</p>
        <p class="font-bold">${{ product.price }}</p>
      </div>
    </div>
  </div>
</template>

<script>
import axios from 'axios';

export default {
  name: 'Products',
  data() {
    return {
      products: [],
      loading: true,
      error: null
    };
  },
  async mounted() {
    try {
      const response = await axios.get('/api/products');
      this.products = response.data;
    } catch (err) {
      this.error = 'Failed to load products';
    } finally {
      this.loading = false;
    }
  }
}
</script>
