<template>
  <section class="section">
    <div class="container">
      <h2 class="section-title">Our Vision & Values</h2>
      <div class="section-content">
        <div class="card">
          <div class="card-icon">
            <i class="fas fa-palette"></i>
          </div>
          <h3 class="card-title">Our Vision</h3>
          <p class="card-text">To provide fashion enthusiasts and designers a platform to showcase their styles and creations as legitimate art forms, elevating personal expression to new heights.</p>
          <a href="#" class="card-link">Learn More <i class="fas fa-arrow-right"></i></a>
        </div>

        <div class="card">
          <div class="card-icon">
            <i class="fas fa-handshake"></i>
          </div>
          <h3 class="card-title">Creative Community</h3>
          <p class="card-text">Foster a global community where designers and fashion lovers connect, collaborate, and inspire one another through shared passion for style innovation.</p>
          <a href="#" class="card-link">Join Community <i class="fas fa-arrow-right"></i></a>
        </div>

        <div class="card">
          <div class="card-icon">
            <i class="fas fa-store"></i>
          </div>
          <h3 class="card-title">Marketplace</h3>
          <p class="card-text">To offer a marketplace that connects designers and users to buy, sell, and exchange unique fashion pieces in a seamless, curated environment.</p>
          <a href="#" class="card-link">Explore Marketplace <i class="fas fa-arrow-right"></i></a>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
// No script needed for this component
</script>

<style scoped>
/* Add styles for values section */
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
  margin-left: 50px;
}

.card {
  background: white;
  padding: 40px 30px;
  border-radius: 10px;
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
  text-align: center;
  transition: transform 0.3s ease;
}

.card:hover {
  transform: translateY(-5px);
}

.card-icon {
  font-size: 48px;
  color: #c37263;
  margin-bottom: 20px;
}

.card-title {
  font-family: 'Playfair Display', serif;
  font-size: 24px;
  color: #8a5a3a;
  margin-bottom: 15px;
}

.card-text {
  color: #666;
  line-height: 1.6;
  margin-bottom: 20px;
}

.card-link {
  color: #c37263;
  text-decoration: none;
  font-weight: 500;
  transition: color 0.3s ease;
}

.card-link:hover {
  color: #b26250;
}

@media (max-width: 768px) {
  .section-content {
    grid-template-columns: 1fr;
  }
}
</style>
