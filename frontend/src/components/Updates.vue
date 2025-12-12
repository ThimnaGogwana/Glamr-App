<template>
  <div class="relative">
    <transition name="slide-fade">
      <div
        v-if="isModal"
        class="fixed left-20 top-6 bottom-6 w-[600px] bg-white rounded-xl shadow-xl z-50 flex flex-col"
      >
        <div class="flex justify-between items-center p-6 border-b border-gray-200">
          <h1 class="text-2xl font-bold">Updates</h1>
          <button @click="$emit('close')" class="text-2xl font-bold">&times;</button>
        </div>
        <div class="flex-1 overflow-y-auto p-6">
          <div v-if="loading" class="text-center">Loading latest posts...</div>
          <div v-else-if="error" class="text-center text-red-600">{{ error }}</div>
          <div v-else-if="posts.length === 0" class="text-center text-gray-500">No posts found for your search.</div>
          <div v-else>
            <div class="grid grid-cols-1 gap-4">
              <PostCard
                v-for="post in posts"
                :key="post.id"
                :post="post"
                @click="openModal(post)"
                @update-post="updatePost"
                @open-image-modal="openImageModal"
              />
            </div>
          </div>
        </div>
      </div>
    </transition>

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
  </div>
</template>

<script>
import axios from 'axios';
import PostCard from './PostCard.vue';
import ProductModal from './ProductModal.vue';
import TagDetailView from './TagDetailView.vue';
import PostModal from './PostModal.vue';

export default {
  name: 'Updates',
  props: {
    isModal: {
      type: Boolean,
      default: false
    },
    searchQuery: {
      type: String,
      default: ''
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
      modalVisible: false,
      selectedPost: null,
      tagModalVisible: false,
      selectedTag: '',
      imageModalVisible: false,
      selectedImagePost: null
    };
  },
  watch: {
    searchQuery: {
      handler() {
        this.fetchPosts();
      },
      immediate: true
    }
  },
  methods: {
    async fetchPosts() {
      this.loading = true;
      this.error = null;
      try {
        const response = await axios.get('/posts/latest', {
          params: { search: this.searchQuery }
        });
        this.posts = response.data;
      } catch (err) {
        this.error = 'Failed to load latest posts';
      } finally {
        this.loading = false;
      }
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
    }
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
</style>
