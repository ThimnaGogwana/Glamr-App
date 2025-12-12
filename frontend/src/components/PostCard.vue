<template>
  <div
    class="max-w-xl mx-auto bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow relative"
  >
    <!-- Post Image -->
    <div class="relative">
      <img
        :src="post.imageUrl"
        alt="Post Image"
        class="w-full h-auto rounded-2xl object-cover"
      />

      <!-- Save Button -->
      <button
        @click.stop="toggleSave"
        class="absolute top-3 right-3 text-white text-sm font-semibold px-4 py-2 rounded-full shadow-md transition"
        :class="saved ? 'bg-green-600 hover:bg-green-700' : 'bg-red-600 hover:bg-red-700'"
      >
        {{ saved ? 'Saved' : 'Save' }}
      </button>

      <!-- Floating Buttons -->
      <div class="absolute bottom-3 right-3 flex flex-col space-y-2">
        <button @click.stop="emit('open-image-modal', post)" class="bg-white/90 hover:bg-white p-2 rounded-full shadow-md transition">
          <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="#000000" viewBox="0 0 256 256"><path d="M216,48V96a8,8,0,0,1-16,0V67.31l-50.34,50.35a8,8,0,0,1-11.32-11.32L188.69,56H160a8,8,0,0,1,0-16h48A8,8,0,0,1,216,48ZM106.34,138.34,56,188.69V160a8,8,0,0,0-16,0v48a8,8,0,0,0,8,8H96a8,8,0,0,0,0-16H67.31l50.35-50.34a8,8,0,0,0-11.32-11.32Z"></path></svg>
        </button>
        <button v-if="canDelete" @click.stop="deletePost" class="bg-red-500 hover:bg-red-600 text-white p-2 rounded-full shadow-md transition">
          <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="currentColor" viewBox="0 0 16 16">
            <path d="M5.5 5.5A.5.5 0 0 1 6 6v6a.5.5 0 0 1-1 0V6a.5.5 0 0 1 .5-.5zm2.5 0a.5.5 0 0 1 .5.5v6a.5.5 0 0 1-1 0V6a.5.5 0 0 1 .5-.5zm3 .5a.5.5 0 0 0-1 0v6a.5.5 0 0 0 1 0V6z"/>
            <path fill-rule="evenodd" d="M14.5 3a1 1 0 0 1-1 1H13v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V4h-.5a1 1 0 0 1-1-1V2a1 1 0 0 1 1-1h9a1 1 0 0 1 1 1v1zM4.118 4L4 4.059V13a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1V4.059L11.882 4H4.118zM2.5 3V2h11v1h-11z"/>
          </svg>
        </button>

    </div>

    </div>

    <!-- 🏷️ Tagged Products Section -->
    <div v-if="post.tags && post.tags.length" class="flex space-x-2 mt-2 px-4">
      <button
        v-for="tag in post.tags"
        :key="tag"
        @click.stop="openTagLink(post.productLinks[tag])"
        class="bg-[#f0e6c4] hover:bg-white text-xs font-semibold px-3 py-1 rounded-full shadow-md transition"
      >
        #{{ tag }}
      </button>
    </div>

    <!-- Post Details -->
    <div class="p-4 space-y-3">
      <!-- Description -->
      <p v-if="post.description" class="text-gray-800 text-sm leading-relaxed">
        {{ post.description }}
      </p>

      <!-- User Info -->
      <div class="flex items-center justify-between pt-3 border-t border-gray-100">
        <div class="flex items-center space-x-3">
          <div
            class="w-10 h-10 flex items-center justify-center rounded-full bg-gray-200 text-gray-700 font-semibold"
          >
            {{ userInitial }}
          </div>
          <div>
            <p class="text-sm font-semibold text-gray-800">{{ post.user.name }}</p>
            <p class="text-xs text-gray-500">{{ post.timeAgo }}</p>
          </div>
        </div>

        <!-- Likes -->
        <div class="flex items-center space-x-1 text-gray-600">
          <button @click.stop="toggleLike" :class="{'text-red-600': liked, 'text-gray-600': !liked}" aria-label="Like button">
            ❤️
          </button>
          <span class="text-sm">{{ likes }}</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed, ref, watch } from 'vue'
import axios from 'axios'

const emit = defineEmits(['update-post', 'open-image-modal', 'delete-post'])

const props = defineProps({
  post: {
    type: Object,
    default: () => ({
      id: 1,
      imageUrl: 'https://via.placeholder.com/600x800',
      description: 'This is a cute outfit inspiration.',
      tags: ['Top', 'Jean'],
      productLinks: { 'Top': 'https://example.com/top', 'Jean': 'https://example.com/jean' },
      user: { name: 'GlamourSH' },
      timeAgo: '2h ago',
      likes: 697,
      liked: false,
      saved: false,
    }),
  },
  canDelete: {
    type: Boolean,
    default: false,
  },
})

console.log('PostCard post:', props.post);
//
const likes = ref(props.post.likes)
const liked = ref(props.post.liked)
const saved = ref(props.post.saved)

// Watch for prop changes to update reactive state
watch(() => props.post.likes, (newLikes) => {
  likes.value = newLikes
})
watch(() => props.post.liked, (newLiked) => {
  liked.value = newLiked
})
watch(() => props.post.saved, (newSaved) => {
  saved.value = newSaved
})

// Compute first letter for avatar
const userInitial = computed(() =>
  props.post.user.name ? props.post.user.name.charAt(0).toUpperCase() : ''
)

// Open tag link
const openTagLink = (link) => {
  if (link) {
    window.open(link, '_blank')
  }
}

// Toggle like/unlike
const toggleLike = async () => {
  try {
    if (liked.value) {
      // Unlike
      const response = await axios.delete(`/posts/${props.post.id}/like`)
      likes.value = response.data.likes
      liked.value = false
    } else {
      // Like
      const response = await axios.post(`/posts/${props.post.id}/like`)
      likes.value = response.data.likes
      liked.value = true
    }
    // Emit event to update post in parent
    emit('update-post', { ...props.post, likes: likes.value, liked: liked.value })
  } catch (error) {
    console.error('Error toggling like:', error)
  }
}

// Toggle save/unsave
const toggleSave = async () => {
  try {
    if (saved.value) {
      // Unsave
      await axios.delete(`/posts/${props.post.id}/save`)
      saved.value = false
    } else {
      // Save
      await axios.post(`/posts/${props.post.id}/save`)
      saved.value = true
    }
    // Emit event to update post in parent
    emit('update-post', { ...props.post, saved: saved.value })
  } catch (error) {
    console.error('Error toggling save:', error)
  }
}

// Delete post
const deletePost = async () => {
  if (confirm('Are you sure you want to delete this post?')) {
    try {
      await axios.delete(`/posts/${props.post.id}`)
      emit('delete-post', props.post.id)
    } catch (error) {
      console.error('Error deleting post:', error)
    }
  }
}
</script>

<style scoped>
img {
  transition: transform 0.3s ease;
}
img:hover {
  transform: scale(1.02);
}
</style>
