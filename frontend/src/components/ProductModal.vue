<template>
  <div v-if="visible" class="modal-overlay" @click="close">
    <div class="modal-content" @click.stop>
      <button class="close-btn" @click="close">&times;</button>
      <div class="post-details">
        <img :src="product.image" :alt="product.caption" class="post-image" />
        <div class="post-info">
          <p class="username">@{{ product.username }}</p>
          <p class="caption">{{ product.caption }}</p>
          <div class="tags">
            <span v-for="tag in product.tags" :key="tag" class="tag" @click="handleTagClick(tag)">{{ tag }}</span>
          </div>
          <p class="likes">❤️ {{ product.likes }}</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'ProductModal',
  props: {
    visible: {
      type: Boolean,
      default: false
    },
    product: {
      type: Object,
      default: () => ({})
    }
  },
  methods: {
    close() {
      this.$emit('close');
    },
    handleTagClick(tag) {
      this.$emit('tag-click', tag);
    }
  }
};
</script>

<style scoped>
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1000;
}

.modal-content {
  background: white;
  border-radius: 8px;
  padding: 20px;
  max-width: 500px;
  width: 90%;
  position: relative;
}

.close-btn {
  position: absolute;
  top: 10px;
  right: 10px;
  background: none;
  border: none;
  font-size: 24px;
  cursor: pointer;
}

.post-image {
  width: 100%;
  height: auto;
  border-radius: 8px;
}

.post-info {
  margin-top: 20px;
}

.username {
  font-weight: bold;
  margin-bottom: 10px;
}

.caption {
  margin-bottom: 10px;
}

.tags {
  margin-bottom: 10px;
}

.tag {
  display: inline-block;
  background: #f3f3f3;
  border-radius: 20px;
  padding: 5px 12px;
  font-size: 12px;
  margin-right: 5px;
  cursor: pointer;
}

.tag:hover {
  background: #e0e0e0;
}

.likes {
  font-size: 14px;
  color: #555;
}
</style>
