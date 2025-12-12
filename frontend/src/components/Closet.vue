<template>
  

    <div v-if="!isModal" class="container mx-auto px-4 bg-[#fffdfb] relative pt-[120px] min-h-screen">
      <h1 class="text-2xl font-bold mb-6">My Closet</h1>
      <div class="flex space-x-4 mb-6">
        <button>
              <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24"><rect width="24" height="24" fill="none"/><path fill="none" stroke="#636363" stroke-linecap="round" stroke-miterlimit="10" stroke-width="1" d="M21.25 12H8.895m-4.361 0H2.75m18.5 6.607h-5.748m-4.361 0H2.75m18.5-13.214h-3.105m-4.361 0H2.75m13.214 2.18a2.18 2.18 0 1 0 0-4.36a2.18 2.18 0 0 0 0 4.36Zm-9.25 6.607a2.18 2.18 0 1 0 0-4.36a2.18 2.18 0 0 0 0 4.36Zm6.607 6.608a2.18 2.18 0 1 0 0-4.361a2.18 2.18 0 0 0 0 4.36Z"/></svg>
            </button>
        <button
          @click="setFilter('favourites')"
          :class="currentFilter === 'favourites' ? 'bg-[#c8a375] text-white' : 'bg-gray-200 text-gray-700'"
          class="px-4 py-2 rounded-lg font-medium"
        >
          Favourites
        </button>
        <button
          @click="setFilter('created')"
          :class="currentFilter === 'created' ? 'bg-[#c8a375] text-white' : 'bg-gray-200 text-gray-700'"
          class="px-4 py-2 rounded-lg font-medium"
        >
          Created by you
        </button>
      </div>
      <div v-if="loading" class="text-center">Loading posts...</div>
      <div v-else-if="error" class="text-center text-red-600">{{ error }}</div>
      <div v-else-if="posts.length === 0" class="text-center text-gray-500">No saved posts yet.</div>
      <div v-else>
        <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          <PostCard
            v-for="post in posts"
            :key="post.id"
            :post="post"
            :canDelete="currentFilter === 'created'"
            @click="openModal(post)"
            @update-post="updatePost"
            @open-image-modal="openImageModal"
            @delete-post="deletePost"
          />
        </div>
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

    <PostModal
      :visible="imageModalVisible"
      :post="selectedImagePost"
      @close="imageModalVisible = false"
    />

</template>

<script>
import axios from 'axios';
import PostCard from './PostCard.vue';
import ProductModal from './ProductModal.vue';
import TagDetailView from './TagDetailView.vue';
import PostModal from './PostModal.vue';

export default {
  name: 'Closet',
  props: {
    isModal: {
      type: Boolean,
      default: false
    }
  },
  components: {
    PostCard,
    ProductModal,
    TagDetailView,
    PostModal
  },
  data() {
    return {
      posts: [],
      loading: true,
      error: null,
      currentFilter: 'favourites',
      modalVisible: false,
      selectedPost: null,
      tagModalVisible: false,
      selectedTag: '',
      imageModalVisible: false,
      selectedImagePost: null
    };
  },
  methods: {
    async fetchPosts() {
      this.loading = true;
      this.error = null;
      try {
        const endpoint = this.currentFilter === 'favourites' ? '/posts/saved-posts' : '/posts/my-posts';
        const response = await axios.get(endpoint);
        console.log(`Fetched ${this.currentFilter} posts:`, response.data);
        this.posts = response.data;
      } catch (err) {
        this.error = `Failed to load ${this.currentFilter} posts`;
      } finally {
        this.loading = false;
      }
    },
    setFilter(filter) {
      this.currentFilter = filter;
      this.fetchPosts();
    },
    openModal(post) {
      this.selectedPost = post;
      this.modalVisible = true;
    },
    openImageModal(post) {
      this.selectedImagePost = post;
      this.imageModalVisible = true;
    },
    handleTagClick(tag) {
      if (tag.link) {
        window.open(tag.link, '_blank');
      } else {
        this.selectedTag = tag.name;
        this.tagModalVisible = true;
      }
    },
    updatePost(updatedPost) {
      const index = this.posts.findIndex(p => p.id === updatedPost.id);
      if (index !== -1) {
        this.posts.splice(index, 1, updatedPost);
      }
    },
    deletePost(postId) {
      this.posts = this.posts.filter(p => p.id !== postId);
    }
  },
  mounted() {
    this.fetchPosts();
  }
};
</script>

<style scoped>
.slide-fade-enter-active, .slide-fade-leave-active {
  transition: all 0.3s ease;
}
.slide-fade-enter-from {
  transform: translateX(-100%);
  opacity: 0;
}
.slide-fade-enter-to {
  transform: translateX(0);
  opacity: 1;
}
.slide-fade-leave-to {
  transform: translateX(-100%);
  opacity: 0;
}
/* Removed break-inside-avoid since Masonry handles layout */
</style>
