<template>
  <div class="container mx-auto px-4 bg-[#fffdfb] relative pt-[120px] min-h-screen">
    <div class="mb-8">
      <h1 class="text-3xl font-bold text-gray-800 mb-4">Fashion Trends</h1>
      <p class="text-gray-600 mb-6">Discover the latest trending outfit combinations and popular styles!</p>

      <!-- Trending Combinations -->
      <div class="mb-8">
        <h2 class="text-2xl font-semibold text-gray-800 mb-4">Trending Combinations</h2>
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <TrendCard
            v-for="trend in trendingCombinations"
            :key="trend.id"
            :trend="trend"
            type="combination"
          />
        </div>
      </div>

      <!-- Popular Styles -->
      <div class="mb-8">
        <h2 class="text-2xl font-semibold text-gray-800 mb-4">Popular Styles</h2>
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <TrendCard
            v-for="trend in popularStyles"
            :key="trend.id"
            :trend="trend"
            type="style"
          />
        </div>
      </div>

      <!-- Top Tagged Items -->
      <div>
        <h2 class="text-2xl font-semibold text-gray-800 mb-4">Top Tagged Items</h2>
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <TrendCard
            v-for="trend in topTaggedItems"
            :key="trend.id"
            :trend="trend"
            type="item"
          />
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { ref, onMounted } from 'vue';
import TrendCard from '../components/TrendCard.vue';
import denimImage from '@/asserts/images/denim.jpg';
import blackLeatherImage from '@/asserts/images/black and leather.jpg';
import minimalistChicImage from '@/asserts/images/Minimalistic Chic.jpg';
import vintageDenimImage from '@/asserts/images/Vintage Denim.jpg';

export default {
  name: 'Trends',
  components: {
    TrendCard
  },
  setup() {
    const trendingCombinations = ref([]);
    const popularStyles = ref([]);
    const topTaggedItems = ref([]);

    const fetchTrends = async () => {
      try {

        trendingCombinations.value = [
          {
            id: 1,
            title: 'Denim & White',
            description: 'Classic denim jeans paired with crisp white tops',
            popularity: 95,
            imageUrl: denimImage,
            tags: ['Denim', 'White Top']
          },
          {
            id: 2,
            title: 'Black & Leather',
            description: 'Edgy black outfits with leather accents',
            popularity: 87,
            imageUrl: blackLeatherImage,
            tags: ['Black', 'Leather']
          }
        ];
        popularStyles.value = [
          {
            id: 3,
            title: 'Minimalist Chic',
            description: 'Clean lines and neutral colors',
            popularity: 92,
            imageUrl: minimalistChicImage,
            tags: ['Minimalist', 'Chic']
          }
        ];
        topTaggedItems.value = [
          {
            id: 4,
            title: 'Vintage Denim Jacket',
            description: 'Most tagged vintage denim jacket this week',
            popularity: 78,
            imageUrl: vintageDenimImage,
            tags: ['Vintage', 'Denim']
          }
        ];
      } catch (error) {
        console.error('Error fetching trends:', error);
      }
    };

    onMounted(fetchTrends);

    return {
      trendingCombinations,
      popularStyles,
      topTaggedItems
    };
  }
};
</script>
