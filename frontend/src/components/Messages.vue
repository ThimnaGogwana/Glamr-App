<template>
  <div class="relative">
    <transition name="slide-fade">
      <div
        v-if="isModal"
        class="fixed left-20 top-6 bottom-6 w-[600px] bg-white rounded-xl shadow-xl z-50 flex flex-col"
      >
        <div class="flex justify-between items-center p-6 border-b border-gray-200">
          <h1 class="text-2xl font-bold">Messages</h1>
          <button @click="$emit('close')" class="text-2xl font-bold">&times;</button>
        </div>
        <div class="flex-1 overflow-y-auto p-6">
          <div class="mb-6">
            <button
              @click="showNewMessage = true"
              class="w-full bg-[#c8a375] text-white py-3 px-4 rounded-lg font-medium hover:bg-[#b89467] transition"
            >
              New Message
            </button>
          </div>
          <div class="mb-6">
            <button
              @click="inviteFriends"
              class="w-full bg-gray-200 text-gray-700 py-3 px-4 rounded-lg font-medium hover:bg-gray-300 transition"
            >
              Invite Friends
            </button>
          </div>

          <!-- New Message Modal -->
          <div v-if="showNewMessage" class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-60">
            <div class="bg-white rounded-xl p-6 w-[400px]">
              <h2 class="text-xl font-bold mb-4">New Message</h2>
              <input
                v-model="searchFriend"
                type="text"
                placeholder="Search for friends..."
                class="w-full border border-gray-300 px-4 py-2 rounded-lg mb-4"
              />
              <div v-if="searchFriend" class="mb-4">
                <p class="text-sm text-gray-600">Searching for: {{ searchFriend }}</p>
                <!-- Placeholder for search results -->
                <div class="text-center text-gray-500">No friends found.</div>
              </div>
              <div class="flex space-x-2">
                <button
                  @click="showNewMessage = false"
                  class="flex-1 bg-gray-200 text-gray-700 py-2 px-4 rounded-lg"
                >
                  Cancel
                </button>
                <button
                  @click="sendMessage"
                  class="flex-1 bg-[#c8a375] text-white py-2 px-4 rounded-lg"
                >
                  Send
                </button>
              </div>
            </div>
          </div>

          <!-- Placeholder for messages list -->
          <div class="text-center text-gray-500">No messages yet.</div>
        </div>
      </div>
    </transition>
  </div>
</template>

<script>
import { ref } from 'vue';

export default {
  name: 'Messages',
  props: {
    isModal: {
      type: Boolean,
      default: false
    }
  },
  setup() {
    const showNewMessage = ref(false);
    const searchFriend = ref('');

    const inviteFriends = () => {
      // Placeholder for invite functionality
      alert('Invite friends functionality coming soon!');
    };

    const sendMessage = () => {
      // Placeholder for send message functionality
      alert(`Sending message to: ${searchFriend.value}`);
      showNewMessage.value = false;
      searchFriend.value = '';
    };

    return {
      showNewMessage,
      searchFriend,
      inviteFriends,
      sendMessage
    };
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
