<template>
  <div class="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow">
    <!-- Challenge Image -->
    <div class="relative h-48 bg-gradient-to-r from-[#c8a375] to-[#f0e6c4]">
      <div class="absolute inset-0 flex items-center justify-center">
        <div class="text-white text-center">
          <div class="text-4xl mb-2">{{ getThemeIcon(challenge.theme) }}</div>
          <h3 class="text-xl font-bold">{{ challenge.title }}</h3>
        </div>
      </div>
      <div v-if="isPast" class="absolute top-3 right-3 bg-green-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
        Completed
      </div>
      <div v-else class="absolute top-3 right-3 bg-red-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
        Active
      </div>
    </div>

    <!-- Challenge Details -->
    <div class="p-6">
      <p class="text-gray-600 mb-4">{{ challenge.description }}</p>

      <div class="flex justify-between items-center mb-4">
        <div class="text-sm text-gray-500">
          <span class="font-semibold">{{ challenge.submissions }}</span> submissions
        </div>
        <div v-if="!isPast" class="text-sm text-gray-500">
          Ends: {{ formatDate(challenge.endDate) }}
        </div>
        <div v-else class="text-sm text-gray-500">
          Winner: {{ challenge.winner }}
        </div>
      </div>

      <!-- Action Buttons -->
      <div class="flex space-x-2">
        <button
          v-if="!isPast"
          @click="$emit('submit-outfit', challenge)"
          class="flex-1 bg-[#c8a375] text-white py-2 px-4 rounded-full hover:bg-[#b89467] transition font-semibold"
        >
          Submit Outfit
        </button>
        <button
          @click="$emit('view-submissions', challenge)"
          class="flex-1 border border-[#c8a375] text-[#c8a375] py-2 px-4 rounded-full hover:bg-[#f0e6c4] transition font-semibold"
        >
          View Submissions
        </button>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'ChallengeCard',
  props: {
    challenge: {
      type: Object,
      required: true
    },
    isPast: {
      type: Boolean,
      default: false
    }
  },
  emits: ['submit-outfit', 'view-submissions'],
  methods: {
    getThemeIcon(theme) {
      const icons = {
        summer: '☀️',
        office: '💼',
        casual: '👕',
        winter: '❄️',
        party: '🎉'
      };
      return icons[theme] || '🎨';
    },
    formatDate(dateString) {
      const date = new Date(dateString);
      return date.toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric'
      });
    }
  }
};
</script>
