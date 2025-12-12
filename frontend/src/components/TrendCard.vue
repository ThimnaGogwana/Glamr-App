<template>
  <div class="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow">
    <!-- Trend Image -->
    <div class="relative h-48">
      <img :src="trend.imageUrl" :alt="trend.title" class="w-full h-full object-cover" />
      <div class="absolute top-3 right-3 bg-[#c8a375] text-white px-3 py-1 rounded-full text-sm font-semibold">
        {{ trend.popularity }}% Popular
      </div>
    </div>

    <!-- Trend Details -->
    <div class="p-6">
      <h3 class="text-xl font-bold text-gray-800 mb-2">{{ trend.title }}</h3>
      <p class="text-gray-600 mb-4">{{ trend.description }}</p>

      <!-- Tags -->
      <div class="flex flex-wrap gap-2 mb-4">
        <span
          v-for="tag in trend.tags"
          :key="tag"
          class="bg-[#f0e6c4] text-[#c8a375] px-3 py-1 rounded-full text-sm font-medium"
        >
          {{ tag }}
        </span>
      </div>

      <!-- Action Button -->
      <button
        @click="$emit('view-trend', trend)"
        class="w-full bg-[#c8a375] text-white py-2 px-4 rounded-full hover:bg-[#b89467] transition font-semibold"
      >
        View Details
      </button>
    </div>
  </div>
</template>

<script>
export default {
  name: 'TrendCard',
  props: {
    trend: {
      type: Object,
      required: true
    },
    type: {
      type: String,
      required: true,
      validator: (value) => ['combination', 'style', 'item'].includes(value)
    }
  },
  emits: ['view-trend']
};
</script>
