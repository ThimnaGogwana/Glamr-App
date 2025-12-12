<template>
  <section class="section story-section">
    <div class="container">
      <h1 class="section-title">Our Story</h1>
      <div class="story-content">
        <div class="story-image">
          <img src="https://images.unsplash.com/photo-1469334031218-e382a71b716b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80" alt="Fashion Design Studio">
        </div>
        <div class="story-text">
          <h2>Where Fashion Meets Art</h2>
          <p>Giam was founded on the principle that fashion is more than just clothing—it's a form of personal expression and artistry. We believe everyone has a unique style narrative waiting to be told.</p>
          <p>Our platform bridges the gap between fashion enthusiasts and visionary designers, creating a space where creativity flourishes and style is celebrated as the ultimate art form.</p>
          <p>Curate your digital ideas, showcase your finest assemblies, and transform fragmented parts into a curated feed of the world's most stylish individuals.</p>
          <button class="btn btn-primary" @click="explore">Read More</button>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
// No script needed for this component
</script>

<style scoped>
/* Add styles for story section */
.story-section {
  padding: 80px 0;
  background-color: #fffdfb;
}
 .section {
  padding: 80px 0;
  background-color: #fffdfb;
}

.section-title {
  font-family: 'Playfair Display', serif;
  font-size: 36px;
  color: #8a5a3a;
  text-align: center;
  margin-bottom: 60px;
}

.section-content {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 40px;
}
.story-content {
  display: flex;
  align-items: center;
  gap: 40px;
  margin-top: 40px;
}

.story-image {
  flex: 1;
  margin-left: 30px;
}

.story-image img {
  width: 100%;
  border-radius: 10px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
}

.story-text {
  flex: 1;
}

.story-text h2 {
  font-family: 'Playfair Display', serif;
  font-size: 32px;
  color: #8a5a3a;
  margin-bottom: 20px;
}

.story-text p {
  font-size: 16px;
  color: #666;
  margin-bottom: 15px;
  line-height: 1.6;
}
 .btn {
  padding: 14px 32px;
  border-radius: 4px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.3s ease;
  border: none;
  font-size: 16px;
}

.btn-primary {
  background-color: #c37263;
  color: white;
}

.btn-primary:hover {
  background-color: #b26250;
}
@media (max-width: 768px) {
  .story-content {
    flex-direction: column;
    text-align: center;
  }
}
</style>
