export default {
  name: 'ProductListComponent',
  data() {
    return {
      products: [
        { id: 1, image: 'https://static.ticimax.cloud/cdn-cgi/image/width=380,quality=99/43569/uploads/sayfatasarim/sayfa1/title-511724b2-5.jpg' },
        { id: 2, image: 'https://static.ticimax.cloud/cdn-cgi/image/width=380,quality=99/43569/uploads/sayfatasarim/sayfa1/title-da309b05-3.jpg' },
        { id: 3, image: 'https://static.ticimax.cloud/cdn-cgi/image/width=380,quality=99/43569/uploads/sayfatasarim/sayfa1/title-ecd9c814-8.jpg' },
        { id: 4, image: 'https://static.ticimax.cloud/cdn-cgi/image/width=380,quality=99/43569/uploads/sayfatasarim/sayfa1/title-4f6c4db9-2.jpg' },
        { id: 5, image: 'https://static.ticimax.cloud/cdn-cgi/image/width=380,quality=99/43569/uploads/sayfatasarim/sayfa1/title-c0ddad1c-6.jpg' },
        { id: 6, image: 'https://static.ticimax.cloud/cdn-cgi/image/width=380,quality=99/43569/uploads/sayfatasarim/sayfa1/title-ef66b886-5.jpg' }
      ]
    };
  },
  methods: {
    goToToproduct() {
      // Banner veya son resme tıklayınca ToProducts.html sayfasına yönlendir
      window.location.href = 'ToProducts.html';
    }
  },
  template: `
    <section class="product-list">
      <!-- Banner -->
      <div class="products-grid banner">
        <img
          src="https://static.ticimax.cloud/cdn-cgi/image/width=1180,quality=99/43569/uploads/sayfatasarim/sayfa1/title-8926968a-2.jpg"
          alt="Koleksiyon"
          style="cursor:pointer; width:100%;"
          @click="goToToproduct"
        />
      </div>

      <!-- Ürünler -->
      <ul class="product-grid">
        <li 
          v-for="(product, index) in products" 
          :key="product.id" 
          class="product-card"
        >
          <img 
            :src="product.image"
            style="cursor:pointer; width:100%;"
            @click="index === products.length - 1 ? goToToproduct() : null"
          />
        </li>
      </ul>
    </section>
  `
};
