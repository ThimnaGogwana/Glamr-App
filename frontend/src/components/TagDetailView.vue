<template>
  <transition name="fade">
    <div v-if="visible" class="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50" @click.self="close">
      <div class="bg-white rounded-lg max-w-md w-full p-6 relative">
        <button @click="close" class="absolute top-4 right-4 text-gray-600 hover:text-gray-900">
          <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
        <h2 class="text-xl font-bold mb-4">Tag: {{ tag }}</h2>
        <img src="https://via.placeholder.com/300x200?text=Tag+Image" alt="Tag Image" class="w-full object-cover rounded mb-4" />
        <div class="mb-4">
          <a href="https://example.com" target="_blank" class="text-blue-600 underline">Source Link</a>
        </div>
        <button @click="addToCart" class="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600">Add to Cart</button>
      </div>
    </div>
  </transition>
</template>

<script>
export default {
  name: 'TagDetailView',
  props: {
    visible: {
      type: Boolean,
      required: true
    },
    tag: {
      type: String,
      required: true
    }
  },
  methods: {
    close() {
      this.$emit('close');
    },
    addToCart() {
      alert('Added to cart!');
    }
  }
}
</script>

<style scoped>
.fade-enter-active, .fade-leave-active {
  transition: opacity 0.3s ease;
}
.fade-enter-from, .fade-leave-to {
  opacity: 0;
}
</style>
