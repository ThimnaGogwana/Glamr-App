<template>
  <footer class="footer">
    <div class="footer-content">
      <div class="brand">
        <h2>Glamr</h2>
        <p>Where style meets simplicity.</p>
      </div>

      <div class="links">
        <div>
          <h3>Explore</h3>
          <ul>
            <li><a href="#">Home</a></li>
            <li><a href="#">About</a></li>
            <li><a href="#">Services</a></li>
            <li><a href="#">Contact</a></li>
          </ul>
        </div>

        <div>
          <h3>Follow Us</h3>
          <ul class="socials">
            <div class="social-links">
                                    <a href="#" class="social-link"><i class="fab fa-instagram"></i></a>
                                    <a href="#" class="social-link"><i class="fab fa-pinterest"></i></a>
                                    <a href="#" class="social-link"><i class="fab fa-twitter"></i></a>
                                    <a href="#" class="social-link"><i class="fab fa-youtube"></i></a>
                                </div>
          </ul>
        </div>

        <div>
          <h3>Support</h3>
          <ul>
            <li><a href="#">FAQ</a></li>
            <li><a href="#">Terms</a></li>
            <li><a href="#">Privacy</a></li>
          </ul>
        </div>
      </div>
    </div>

    <div class="footer-bottom">
      <p>© 2025 Glamr. Designed with 💖 by the Glamr Team.</p>
    </div>
  </footer>
</template>

<style scoped>
.footer {
  background-color: #fff6ea;
  color: #3a3a3a;
  padding: 50px 20px 20px;
  font-family: 'Poppins', sans-serif;
}

.footer-content {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  max-width: 1000px;
  margin: 0 auto;
  border-bottom: 1px solid #e3d7c9;
  padding-bottom: 30px;
}

.brand {
  flex: 1 1 200px;
}

.brand h2 {
  font-size: 28px;
  color: #ca8375;
  margin-bottom: 8px;
}

.brand p {
  font-size: 14px;
  color: #555;
}

.links {
  display: flex;
  flex: 2 1 400px;
  justify-content: space-between;
  flex-wrap: wrap;
}

.links h3 {
  font-size: 16px;
  margin-bottom: 10px;
  color: #ca8375;
}

.links ul {
  list-style: none;
  padding: 0;
}

.links li {
  margin-bottom: 6px;
}

.links a {
  text-decoration: none;
  color: #333;
  transition: color 0.3s ease;
}

.links a:hover {
  color: #ca8375;
}

.footer-bottom {
  text-align: center;
  padding-top: 15px;
  font-size: 13px;
  color: #777;
}

@media (max-width: 700px) {
  .footer-content {
    flex-direction: column;
    align-items: center;
    text-align: center;
  }

  .links {
    flex-direction: column;
    align-items: center;
    gap: 20px;
  }
}
</style>
