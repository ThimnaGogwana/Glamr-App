<template>
  <div class="max-w-6xl mx-auto mt-10 bg-white rounded-2xl shadow p-8 flex gap-10">
    <!-- Left: Image Upload -->
    <div class="w-1/2 flex flex-col items-center justify-center border-2 border-dashed border-gray-300 rounded-2xl p-6">
      <div v-if="!preview" class="text-center">
        <label for="imageUpload" class="cursor-pointer flex flex-col items-center space-y-3">
          <div class="text-gray-500 text-4xl">↑</div>
          <p class="text-gray-600 font-medium">Choose a file or drag and drop it here</p>
          <p class="text-sm text-gray-400">Use .jpg under 20MB or .mp4 under 200MB</p>
          <input
            id="imageUpload"
            type="file"
            accept="image/*"
            class="hidden"
            @change="handleImageUpload"
          />
        </label>
      </div>

      <div v-else class="relative w-full">
        <img :src="preview" alt="Preview" class="rounded-xl w-full max-h-[500px] object-cover" />
        <button
          @click="removeImage"
          class="absolute top-3 right-3 bg-white rounded-full shadow-md p-2 hover:bg-gray-100"
        >
          ✕
        </button>
      </div>
    </div>

    <!-- Right: Form Fields -->
    <div class="w-1/2 space-y-6">
      <!-- Title -->
      <div>
        <label class="block font-semibold text-gray-700 mb-2">Title</label>
        <input
          v-model="form.title"
          type="text"
          placeholder="Add a title"
          class="w-full border border-gray-300 rounded-lg p-3"
          :disabled="!form.image"
          required
        />
      </div>

      <!-- Description -->
      <div>
        <label class="block font-semibold text-gray-700 mb-2">Description</label>
        <textarea
          v-model="form.description"
          placeholder="Add a detailed description"
          class="w-full border border-gray-300 rounded-lg p-3"
          rows="4"
          :disabled="!form.image"
        ></textarea>
      </div>

      <!-- Tag Products -->
      <div>
        <label class="block font-semibold text-gray-700 mb-2">Tag Products</label>
        <div class="flex flex-wrap gap-3 mb-4">
          <button
            v-for="product in availableTags"
            :key="product"
            @click="toggleTag(product)"
            type="button"
            class="px-4 py-2 border rounded-full"
            :class="selectedTags.includes(product) ? 'bg-red-600 text-white border-red-600' : 'border-gray-300 text-gray-700 hover:bg-gray-100'"
            :disabled="!form.image"
          >
            {{ product }}
          </button>
        </div>

        <!-- Links for selected tags -->
        <div v-for="tag in selectedTags" :key="tag" class="mb-3">
          <label class="block text-sm font-medium text-gray-700 mb-1">Link for {{ tag }}</label>
          <input
            v-model="form.productLinks[tag]"
            type="url"
            :placeholder="`Add link for the ${tag}`"
            class="w-full border border-gray-300 rounded-lg p-2"
          />
        </div>

        <!-- Display tags with links as buttons -->
        <div v-if="Object.keys(form.productLinks).filter(k => form.productLinks[k]).length" class="mt-4">
          <label class="block font-semibold text-gray-700 mb-2">Tagged Products</label>
          <div class="flex flex-wrap gap-2">
            <button
              v-for="(link, tag) in Object.entries(form.productLinks).filter(([k, v]) => v)"
              :key="tag"
              @click="openLink(link)"
              class="px-3 py-1 text-sm rounded-full bg-gray-100 border border-gray-300 hover:bg-gray-200 text-gray-700"
            >
              {{ tag }}
            </button>
          </div>
        </div>
      </div>

      <!-- Buttons -->
      <div class="flex justify-end space-x-3 mt-8">
        <button
          type="button"
          @click="cancel"
          class="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
        >
          Cancel
        </button>
        <button
          type="button"
          @click="submitPost"
          :disabled="isSubmitting || !form.image"
          class="px-5 py-2 bg-red-600 hover:bg-red-700 disabled:bg-red-400 text-white font-semibold rounded-lg"
        >
          {{ isSubmitting ? 'Posting...' : 'Post' }}
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import axios from 'axios'

const emit = defineEmits(['post-created', 'close'])

const form = ref({
  title: '',
  description: '',
  image: null,
  productLinks: {},
})

const preview = ref(null)
const selectedTags = ref([])
const availableTags = ref([])
const isSubmitting = ref(false)
let abortController = null

const handleImageUpload = (e) => {
  const file = e.target.files[0]
  if (file) {
    form.value.image = file
    preview.value = URL.createObjectURL(file)
  }
}

const removeImage = () => {
  form.value.image = null
  preview.value = null
  selectedTags.value = []
  form.value.productLinks = {}
}

const toggleTag = (tag) => {
  if (selectedTags.value.includes(tag)) {
    selectedTags.value = selectedTags.value.filter((t) => t !== tag)
    delete form.value.productLinks[tag]
  } else {
    selectedTags.value.push(tag)
    form.value.productLinks[tag] = ''
  }
}

const submitPost = async () => {
  if (!form.value.image) {
    alert('Please upload an image before publishing.')
    return
  }
  if (isSubmitting.value) return

  isSubmitting.value = true
  abortController = new AbortController()

  try {
    const filteredLinks = Object.fromEntries(Object.entries(form.value.productLinks).filter(([k, v]) => v))
    const formData = new FormData()
    formData.append('title', form.value.title)
    formData.append('description', form.value.description)
    formData.append('image', form.value.image)
    formData.append('productLinks', JSON.stringify(filteredLinks))

    const response = await axios.post('/posts', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
      signal: abortController.signal,
    })

    console.log('Post created:', response.data)
    emit('post-created')
  } catch (error) {
    if (error.name !== 'AbortError') {
      console.error('Error creating post:', error)
    }
  } finally {
    isSubmitting.value = false
    abortController = null
  }
}

const cancel = () => {
  if (abortController) abortController.abort()
  emit('close')
}

const openLink = (link) => {
  if (link) {
    window.open(link, '_blank')
  }
}

onMounted(async () => {
  try {
    const response = await axios.get('/products')
    availableTags.value = response.data
  } catch (error) {
    console.error('Error fetching products:', error)
  }
})
</script>
