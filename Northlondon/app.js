// app.js
import HeaderComponent from '../components/Header.js';
import FooterComponent from '../components/Footer.js';
import ProductListComponent from '../components/ProductList.js';


export default {
  name: "App",
  components: {
    'header-component': HeaderComponent,
    'footer-component': FooterComponent,
    'product-list-component': ProductListComponent
  },
  template: `
    <div>
      <header-component></header-component>
      <main>
        <product-list-component></product-list-component>
      </main>
      <footer-component></footer-component>
    </div>
  `
};
