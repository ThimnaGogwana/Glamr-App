<template>
  <div class="container mx-auto px-4 bg-[#fffdfb] relative pt-[120px] min-h-screen">
   <div v-if="loading" class="text-center">Loading posts...</div>
    <div v-else-if="error" class="text-center text-red-600">{{ error }}</div>
    <div v-else>
      <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-4">
        <PostCard
          v-for="post in filteredPosts"
          :key="post.id"
          :post="post"
          @click="openModal(post)"
          @update-post="updatePost"
          @open-image-modal="openImageModal"
        />
      </div>
    </div>

    <ProductModal
      :visible="modalVisible"
      :product="selectedPost"
      @close="modalVisible = false"
      @tag-click="handleTagClick"
    />
    <TagDetailView
      :visible="tagModalVisible"
      :tag="selectedTag"
      @close="tagModalVisible = false"
    />

    <!-- Floating CreatePost Modal -->
    <div v-if="showCreatePost" class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <CreatePost @post-created="handlePostCreated" @close="closeCreatePost" />
    </div>

    <PostModal
      :visible="imageModalVisible"
      :post="selectedImagePost"
      @close="imageModalVisible = false"
    />
  </div>
</template>

<script>
import { ref, onMounted, watch, inject, computed } from 'vue';
import axios from 'axios';
import PostCard from '../components/PostCard.vue';
import CreatePost from '../components/CreatePost.vue';
import ProductModal from '../components/ProductModal.vue';
import TagDetailView from '../components/TagDetailView.vue';
import PostModal from '../components/PostModal.vue';

export default {
  name: 'Home',
  components: {
    PostCard,
    CreatePost,
    ProductModal,
    TagDetailView,
    PostModal
  },
  setup() {
    const showCreatePost = inject('showCreatePost');
    const searchQuery = inject('searchQuery');

    const posts = ref([]);
    const loading = ref(true);
    const error = ref(null);
    const modalVisible = ref(false);
    const selectedPost = ref(null);
    const tagModalVisible = ref(false);
    const selectedTag = ref('');
    const imageModalVisible = ref(false);
    const selectedImagePost = ref(null);

    const fetchPosts = async () => {
      loading.value = true;
      try {
        const response = await axios.get('/posts');
        console.log('Fetched posts:', response.data);
        posts.value = response.data;
      } catch (err) {
        error.value = 'Failed to load posts';
      } finally {
        loading.value = false;
      }
    };

    const filteredPosts = computed(() => {
      if (!searchQuery.value) return posts.value;
      const queryWords = searchQuery.value.toLowerCase().split(/\s+/).filter(word => word.length > 0);
      return posts.value.filter(post => {
        const tagMatch = post.tags && post.tags.some(tag =>
          queryWords.some(word => tag.toLowerCase().includes(word))
        );
        const descMatch = post.description && queryWords.some(word => post.description.toLowerCase().includes(word));
        return tagMatch || descMatch;
      });
    });

    const openModal = (post) => {
      selectedPost.value = post;
      modalVisible.value = true;
    };

    const openImageModal = (post) => {
      selectedImagePost.value = post;
      imageModalVisible.value = true;
    };

    const handleTagClick = (tag) => {
      if (tag.link) {
        window.open(tag.link, '_blank');
      } else {
        selectedTag.value = tag.name;
        tagModalVisible.value = true;
      }
    };

    const updatePost = (updatedPost) => {
      const index = posts.value.findIndex(p => p.id === updatedPost.id);
      if (index !== -1) {
        posts.value.splice(index, 1, updatedPost);
      }
    };

    const handlePostCreated = () => {
      fetchPosts();
      closeCreatePost();
    };

    const closeCreatePost = () => {
      if (typeof showCreatePost === 'object' && 'value' in showCreatePost) {
        showCreatePost.value = false;
      } else {
        showCreatePost = false;
      }
    };

    onMounted(fetchPosts);

    return {
      showCreatePost,
      filteredPosts,
      loading,
      error,
      modalVisible,
      selectedPost,
      tagModalVisible,
      selectedTag,
      imageModalVisible,
      selectedImagePost,
      openModal,
      openImageModal,
      handleTagClick,
      updatePost,
      handlePostCreated,
      closeCreatePost
    };
  }
};
</script>

<style scoped>
/* Removed break-inside-avoid since Masonry handles layout */
</style>
