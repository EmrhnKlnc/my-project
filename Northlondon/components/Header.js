export default {
    name: 'HeaderComponent',
    data() {
        return {
            // Menü durumunu tutmak için yeni veri özelliği
            isMenuOpen: false
        };
    },
    methods: {
        // isMenuOpen değerini değiştiren metot
        toggleMenu() {
            this.isMenuOpen = !this.isMenuOpen;
        }
    },
    template: `
    <header class="header">
      <div class="header-left">
        <div class="menu" @click="toggleMenu">
          <i class="fa-solid fa-bars menu-icon"></i>
          <span class="menu-text">Menü</span>
        </div>
        <nav class="nav-links">
          <a href="#">ÇOK SATANLAR</a>
          <a href="#">ÜST GİYİM</a>
          <a href="#">ALT GİYİM</a>
        </nav>
      </div>

      <div class="header-center">
        <img src="https://static.ticimax.cloud/cdn-cgi/image/width=-,quality=99/43569/uploads/images/logonorth.png"
             alt="North London Logo" class="logo">
      </div>

      <div class="header-right">
        <div class="icon-group">
          <a href="#" class="icon-item">
            <i class="fa-solid fa-magnifying-glass"></i>
            <span>Arama</span>
          </a>
          <a href="Login.html" class="icon-item">
            <i class="fa-regular fa-user"></i>
            <span>Üye Girişi / Üye Ol</span>
          </a>
          <a href="favorilerim.html" class="icon-item">
            <i class="fa-regular fa-heart"></i>
            <span>Favorilerim</span>
          </a>
          <a href="sepet.html" class="icon-item">
            <i class="fa-solid fa-bag-shopping"></i>
            <span>Sepetim</span>
            <div class="badge">0</div>
          </a>
        </div>
      </div>

      <transition name="slide-fade">
        <div class="side-menu" v-if="isMenuOpen">
          <div class="side-menu-header">
            <button @click="toggleMenu" class="close-btn">&times;</button> 
          </div>

          <div class="side-menu-content">
            <img src="https://static.ticimax.cloud/cdn-cgi/image/width=-,quality=99/43569/uploads/images/logonorth.png"
                 alt="North London Logo" class="side-menu-logo">

            <ul class="side-menu-links">
              <li><a href="#">Yeni Gelenler</a></li>
              <li><a href="#" class="highlight">Çok Satanlar</a></li>
              <li><a href="#">Üst Giyim</a></li>
              <li><a href="#">Alt Giyim</a></li>
            </ul>

            <div class="side-menu-category">
              <span class="category-toggle">+ İndirim</span>
            </div>
          </div>
        </div>
      </transition>
      <div class="menu-overlay" v-if="isMenuOpen" @click="toggleMenu"></div>
    </header>
    `
}