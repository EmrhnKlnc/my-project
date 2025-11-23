import { createApp } from "https://unpkg.com/vue@3/dist/vue.esm-browser.js";
import HeaderComponent from "../components/Header.js";
import FooterComponent from "../components/Footer.js";

const LoginComponent = {
  name: "LoginComponent",
  components: {
    "header-component": HeaderComponent,
    "footer-component": FooterComponent
  },
  data() {
    return {
      activeTab: "login" // 'login' veya 'register'
    };
  },
  template: `
    <div>
      <!-- Header -->
      <header-component></header-component>
      <div class="login-page">
        <div class="container">
          <!-- Sekmeler -->
          <div class="tabs-wrapper">
            <div 
              class="tab" 
              :class="{ active: activeTab === 'login' }"
              @click="activeTab = 'login'"
            >
              Üye Girişi
            </div>
            <div 
              class="tab" 
              :class="{ active: activeTab === 'register' }"
              @click="activeTab = 'register'"
            >
              Üye Ol
            </div>
          </div>

          <!-- Giriş Formu -->
          <form 
            v-if="activeTab === 'login'" 
            class="login-form"
          >
            <input type="text" placeholder="Kullanıcı Adı" required />
            <input type="password" placeholder="Şifre" required />
            <button type="submit">Giriş Yap</button>
            <a href="#" class="forgot">Şifremi Unuttum</a>
          </form>

          <!-- Kayıt Formu -->
          <form 
            v-if="activeTab === 'register'" 
            class="login-form"
          >
            <input type="text" placeholder="Ad Soyad" required />
            <input type="email" placeholder="E-posta" required />
            <input type="password" placeholder="Şifre" required />
            <input type="password" placeholder="Şifre (Tekrar)" required />
            <button type="submit" class="auth-btn">Üye Ol</button>
          </form>
        </div>
      </div>
    </div>
    <footer-component></footer-component>
  `
};

// Vue uygulamasını başlat
createApp(LoginComponent).mount("#app");
