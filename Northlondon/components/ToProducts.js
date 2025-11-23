import { createApp } from "https://unpkg.com/vue@3/dist/vue.esm-browser.js";
import HeaderComponent from "./components/Header.js";
import FooterComponent from "./components/Footer.js";

const ToProductsComponent = {
  name: "ToPruductsComponent",
  components: {
    "header-component": HeaderComponent,
    "footer-component": FooterComponent
  },
  data() {
    return {
      products: [
        { id: 1, title: 'Gri Yarım Fermuar Oversize Sweatshirt', image: 'https://static.ticimax.cloud/cdn-cgi/image/width=205,quality=85/43569/uploads/urunresimleri/buyuk/gri-yarim-fermuar-oversize-sweatshirt--94f-b9.jpg', price: '₺' },
        { id: 2, title: 'Siyah Yarım Fermuar Oversize Sweatshirt', image: 'https://static.ticimax.cloud/cdn-cgi/image/width=165,quality=85/43569/uploads/urunresimleri/buyuk/siyah-yarim-fermuar-oversize-sweatshir--4959-.jpg', price: '₺' },
        { id: 3, title: 'Siyah Polar Oversize Sweatshirt', image: 'https://static.ticimax.cloud/cdn-cgi/image/width=165,quality=85/43569/uploads/urunresimleri/buyuk/siyah-yarim-fermuar-oversize-sweatshir-9c5-4a.jpg', price: '₺' },
        { id: 4, title: 'Antrasit Polo Yaka Polar Oversize Sweatshirt', image: 'https://static.ticimax.cloud/cdn-cgi/image/width=165,quality=85/43569/uploads/urunresimleri/buyuk/antrasit-polo-yaka-polar-oversize-swea-dc037b.jpg', price: '₺' },
        { id: 5, title: 'Kapüşonlu İndigo Oversize Sweatshirt', image: 'https://static.ticimax.cloud/cdn-cgi/image/width=165,quality=85/43569/uploads/urunresimleri/buyuk/kapusonlu-indigo-oversize-sweatshirt-w-9-d9ed.jpg', price: '₺' },
        { id: 6, title: 'Kapüşonlu Siyah Oversize Sweatshirt', image: 'https://static.ticimax.cloud/cdn-cgi/image/width=165,quality=85/43569/uploads/urunresimleri/buyuk/kapusonlu-siyah-oversize-sweatshirt-ww-f960-f.jpg', price: '₺' },
        { id: 7, title: 'Kapüşonlu Kahverengi Oversize Sweatshirt', image: 'https://static.ticimax.cloud/cdn-cgi/image/width=165,quality=85/43569/uploads/urunresimleri/buyuk/kapusonlu-kahverengi-oversize-sweatshi-be86-9.jpg', price: '₺' },
        { id: 8, title: 'North London Kapişonlu Üç İplik Gri Oversize Sweatshirt', image: 'https://static.ticimax.cloud/cdn-cgi/image/width=165,quality=85/43569/uploads/urunresimleri/buyuk/kapusonlu-gri-oversize-sweatshirt-www.-1dc501.jpg', price: '₺' },
        { id: 9, title: 'Yeşil Yarım Fermuar Oversize Sweatshirt', image: 'https://static.ticimax.cloud/cdn-cgi/image/width=205,quality=85/43569/uploads/urunresimleri/buyuk/yesil-yarim-fermuar-oversize-sweatshir-4583d1.jpg', price: '₺' },
        { id: 10, title: 'Erkek 333 Baskılı Kapüşonlu Siyah Oversize Sweatshirt', image: 'https://static.ticimax.cloud/cdn-cgi/image/width=205,quality=85/43569/uploads/urunresimleri/buyuk/erkek-333-baskili-kapusonlu-siyah-over-1b553-.jpg', price: '₺' },
        { id: 11, title: 'Erkek Nakış Baskılı Bisiklet Yaka Yeşil Oversize Sweatshirt', image: 'https://static.ticimax.cloud/cdn-cgi/image/width=205,quality=85/43569/uploads/urunresimleri/buyuk/erkek-nakis-baskili-bisiklet-yaka-yesi-e-b275.jpg', price: '₺' },
        { id: 12, title: 'Erkek Nakış Baskılı Bordo Oversize Sweatshirt', image: 'https://static.ticimax.cloud/cdn-cgi/image/width=205,quality=85/43569/uploads/urunresimleri/buyuk/erkek-nakis-baskili-bisiklet-yaka-bord-7e-fae.jpg', price: '₺' },
        { id: 13, title: 'North London Erkek Renk Bloklu Üç İplik Gri Oversize Sweatshirt', image: 'https://static.ticimax.cloud/cdn-cgi/image/width=205,quality=85/43569/uploads/urunresimleri/buyuk/north-london-erkek-renk-bloklu-uc-ipli-c-838c.jpg', price: '₺' },
        { id: 14, title: 'North London Erkek Önü Düğmeli Fermuarlı Gri Oversize Sweatshirt', image: 'https://static.ticimax.cloud/cdn-cgi/image/width=205,quality=85/43569/uploads/urunresimleri/buyuk/north-london-erkek-renk-bloklu-uc-ipli-387e86.jpg', price: '₺' },
        { id: 15, title: 'Erkek 333 Baskılı Kapüşonlu Gri Oversize Sweatshirt', image: 'https://static.ticimax.cloud/cdn-cgi/image/width=205,quality=85/43569/uploads/urunresimleri/buyuk/erkek-333-baskili-kapusonlu-gri-oversi--e8bda.jpg', price: '₺' },
        { id: 16, title: 'Siyah Kuzu Peluş Sweatshirt', image: 'https://static.ticimax.cloud/cdn-cgi/image/width=205,quality=85/43569/uploads/urunresimleri/buyuk/siyah-kuzu-pelus-sweatshirt-www.northl-aed-4f.jpg', price: '₺' },
        { id: 17, title: 'Kahverengi Kuzu Peluş Sweatshirt', image: 'https://static.ticimax.cloud/cdn-cgi/image/width=205,quality=85/43569/uploads/urunresimleri/buyuk/kahverengi-kuzu-pelus-sweatshirt-www.n-4bdf-8.jpg', price: '₺' }
      ]
    };
  },
  methods: {
    goToDetail(product) {
      alert(product.title + " sayfasına yönlendirilecek!");
    }
  },
  template: `
    <header-component></header-component>

    <section class="to-products">
      <h1 style="text-align:center; margin-top:20px;">Ürünler</h1>

      <div class="products-list">
        <div 
          v-for="product in products" 
          :key="product.id" 
          class="product-card">

          <img :src="product.image" :alt="product.title" />

          <div class="product-info">
            <span>{{ product.title }}</span>
            <button @click="goToDetail(product)">
              {{ product.price }}
            </button>
          </div>

        </div>
      </div>
    </section>

    <footer-component></footer-component>
  `
};

createApp(ToProducts).mount("#app");

