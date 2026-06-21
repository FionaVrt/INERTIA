<script setup>
import NavBar from './components/NavBar.vue'
import Hero from './components/Hero.vue'
import TrustBar from './components/TrustBar.vue'
import Philosophy from './components/Philosophy.vue'
import ProductGrid from './components/ProductGrid.vue'
import Ritual from './components/Ritual.vue'
import Press from './components/Press.vue'
import Manifesto from './components/Manifesto.vue'
import Newsletter from './components/Newsletter.vue'
import Footer from './components/Footer.vue'
import { useCart } from './composables/useCart'

const { addItem, totalCount } = useCart()

function handleAddToCart(productName) {
  addItem(productName)
}
</script>

<template>
  <div class="app">
    <NavBar :cart-count="totalCount" />

    <main>
      <Hero />
      <TrustBar />
      <Philosophy />
      <ProductGrid @add-to-cart="handleAddToCart" />
      <Ritual />
      <Press />
      <Manifesto />
      <Newsletter />
    </main>

    <Footer />
  </div>
</template>

<style scoped>
.app{
  width: 100%;
}
</style>