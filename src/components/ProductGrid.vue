<script setup>
import ProductCard from './ProductCard.vue'

import emulsionImg from '../assets/images/produit-emulsion.png'
import huileImg from '../assets/images/produit-huile.png'
import baumeImg from '../assets/images/produit-baume.png'

const emit = defineEmits(['add-to-cart'])

const products = [
  {
    image: emulsionImg,
    category: 'Soin visage quotidien',
    name: "L'Émulsion Anti-Mouvement",
    description: "Une texture fondante qui scelle l'immobilité cellulaire. Application recommandée : allongé.",
    price: 48
  },
  {
    image: huileImg,
    category: 'Sérum corps',
    name: "L'Huile Inaction Totale",
    description: "Concentré en actifs sédentaires, pour une peau qui ne va nulle part. À utiliser sans se lever.",
    price: 62,
    imageZoom: true
  },
  {
    image: baumeImg,
    category: 'Soin lèvres et mains',
    name: 'Le Baume Procrastination',
    description: "Formule à absorption lente, conçue pour les gestes qu'on reportera. Demain fonctionne aussi.",
    price: 34
  }
]

function handleAddToCart(productName) {
  emit('add-to-cart', productName)
}
</script>

<template>
  <section class="products" id="rituels">
    <div class="products__head">
      <p class="eyebrow">La collection</p>
      <h2>Les Rituels</h2>
    </div>

    <div class="products__grid">
      <ProductCard
  v-for="product in products"
  :key="product.name"
  :image="product.image"
  :category="product.category"
  :name="product.name"
  :description="product.description"
  :price="product.price"
  :image-zoom="product.imageZoom"
  @add-to-cart="handleAddToCart"
/>
    </div>

    <div class="products__more">
      <a href="#" class="link-arrow">Voir tous les rituels (plus tard)</a>
    </div>
  </section>
</template>

<style scoped>
.eyebrow{
  font-family: var(--sans);
  font-size: 0.72rem;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  color: var(--ink-soft);
  margin-bottom: 1.2rem;
}

.products{
  background: var(--cream-deep);
  padding: 7rem 2.4rem;
}

.products__head{
  max-width: var(--container);
  margin: 0 auto 3.6rem;
}

.products__head h2{
  font-size: clamp(2.2rem, 4vw, 3rem);
}

.products__grid{
  max-width: var(--container);
  margin: 0 auto;
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 2.4rem;
}

.products__more{
  text-align: center;
  margin-top: 3.6rem;
}

.link-arrow{
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 0.92rem;
  border-bottom: 1px solid transparent;
  transition: border-color var(--t-lazy) var(--ease-slow),
              gap var(--t-lazy) var(--ease-slow);
}

.link-arrow::after{
  content: '→';
  transition: transform var(--t-lazy) var(--ease-slow);
}

.link-arrow:hover{
  border-color: var(--ink);
  gap: 0.9rem;
}

.link-arrow:hover::after{
  transform: translateX(2px);
}

@media (max-width: 980px){
  .products__grid{
    grid-template-columns: 1fr;
  }
}
</style>