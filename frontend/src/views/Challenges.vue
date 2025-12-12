<template>
  <div class="container mx-auto px-4 bg-[#fffdfb] relative pt-[120px] min-h-screen">
    <div class="mb-8">
      <h1 class="text-3xl font-bold text-gray-800 mb-4">Outfit Challenges</h1>
      <p class="text-gray-600 mb-6">Join fashion challenges, submit your best outfits, and vote for your favorites!</p>

      <!-- Active Challenges -->
      <div class="mb-8">
        <h2 class="text-2xl font-semibold text-gray-800 mb-4">Active Challenges</h2>
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <ChallengeCard
            v-for="challenge in activeChallenges"
            :key="challenge.id"
            :challenge="challenge"
            @submit-outfit="handleSubmitOutfit"
            @vote="handleVote"
          />
        </div>
      </div>

      <!-- Past Challenges -->
      <div>
        <h2 class="text-2xl font-semibold text-gray-800 mb-4">Past Challenges</h2>
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <ChallengeCard
            v-for="challenge in pastChallenges"
            :key="challenge.id"
            :challenge="challenge"
            :is-past="true"
            @vote="handleVote"
          />
        </div>
      </div>
    </div>

    <!-- Submit Outfit Modal -->
    <div v-if="showSubmitModal" class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div class="bg-white rounded-lg p-6 max-w-md w-full mx-4">
        <h3 class="text-xl font-bold mb-4">Submit Your Outfit</h3>
        <p class="mb-4">Share your outfit for the "{{ selectedChallenge?.title }}" challenge!</p>
        <button @click="goToCreatePost" class="bg-[#c8a375] text-white px-6 py-2 rounded-full hover:bg-[#b89467] transition">
          Create Post
        </button>
        <button @click="closeSubmitModal" class="ml-4 px-6 py-2 rounded-full border border-gray-300 hover:bg-gray-100 transition">
          Cancel
        </button>
      </div>
    </div>
  </div>
</template>

<script>
import { ref, onMounted } from 'vue';
import { useRouter } from 'vue-router';
import ChallengeCard from '../components/ChallengeCard.vue';

export default {
  name: 'Challenges',
  components: {
    ChallengeCard
  },
  setup() {
    const router = useRouter();
    const activeChallenges = ref([]);
    const pastChallenges = ref([]);
    const showSubmitModal = ref(false);
    const selectedChallenge = ref(null);

    const fetchChallenges = async () => {
      try {
        // Mock data for now - replace with actual API call
        activeChallenges.value = [
          {
            id: 1,
            title: 'Summer Vibes',
            description: 'Create the perfect summer outfit using light fabrics and bright colors.',
            endDate: '2024-08-15',
            submissions: 24,
            theme: 'summer'
          },
          {
            id: 2,
            title: 'Office Chic',
            description: 'Professional yet stylish outfits for the workplace.',
            endDate: '2024-08-20',
            submissions: 18,
            theme: 'office'
          }
        ];
        pastChallenges.value = [
          {
            id: 3,
            title: 'Casual Friday',
            description: 'Show off your best casual Friday looks.',
            endDate: '2024-07-31',
            submissions: 45,
            winner: 'Fashionista123',
            theme: 'casual'
          }
        ];
      } catch (error) {
        console.error('Error fetching challenges:', error);
      }
    };

    const handleSubmitOutfit = (challenge) => {
      selectedChallenge.value = challenge;
      showSubmitModal.value = true;
    };

    const handleVote = (submission) => {
      // Handle voting logic
      console.log('Voting for submission:', submission);
    };

    const goToCreatePost = () => {
      router.push('/create-post');
      closeSubmitModal();
    };

    const closeSubmitModal = () => {
      showSubmitModal.value = false;
      selectedChallenge.value = null;
    };

    onMounted(fetchChallenges);

    return {
      activeChallenges,
      pastChallenges,
      showSubmitModal,
      selectedChallenge,
      handleSubmitOutfit,
      handleVote,
      goToCreatePost,
      closeSubmitModal
    };
  }
};
</script>
