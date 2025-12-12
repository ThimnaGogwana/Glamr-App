<template>
  <div v-if="visible" class="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50" @click="closeModal">
    <div class="relative max-w-4xl max-h-full p-4" @click.stop>
      <img
        :src="post.imageUrl"
        alt="Post Image"
        class="max-w-full max-h-full object-contain rounded-lg"
      />
      <button
        @click="closeModal"
        class="absolute top-4 right-4 bg-white text-black rounded-full p-2 shadow-md hover:bg-gray-200"
      >
        ✕
      </button>
    </div>
  </div>
</template>

<script setup>
const emit = defineEmits(['close'])

const props = defineProps({
  visible: {
    type: Boolean,
    default: false
  },
  post: {
    type: Object,
    default: () => ({})
  }
})

const closeModal = () => {
  emit('close')
}
</script>

<style scoped>
/* Additional styles if needed */
</style>
