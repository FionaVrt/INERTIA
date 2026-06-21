<script setup>
import { ref, onMounted, onUnmounted } from 'vue'

// On reçoit le nombre d'articles dans le panier depuis le parent (App.vue)
defineProps({
  cartCount: {
    type: Number,
    default: 0
  }
})

const isScrolled = ref(false)

function handleScroll() {
  isScrolled.value = window.scrollY > 40
}

onMounted(() => {
  window.addEventListener('scroll', handleScroll, { passive: true })
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
})
</script>

<template>
  <header class="nav" :class="{ 'is-scrolled': isScrolled }">
    <div class="nav__inner">
      <a href="#hero" class="nav__logo">INERTIA</a>

      <nav class="nav__links">
        <a href="#rituels">Rituels</a>
        <a href="#philosophie">Philosophie</a>
        <a href="#manifeste">Le Manifeste</a>
        <a href="#stockists">Stockists</a>
      </nav>

      <button class="nav__cart" aria-label="Panier">
        <span>Panier</span>
        <span class="nav__cart-count">({{ cartCount }})</span>
      </button>
    </div>
  </header>
</template>

<style scoped>
.nav{
  position: fixed;
  top: 0; left: 0; right: 0;
  z-index: 100;
  padding: 1.6rem 0;
  transition: background var(--t-lazy) var(--ease-slow),
              padding var(--t-lazy) var(--ease-slow),
              backdrop-filter var(--t-lazy);
}

.nav.is-scrolled{
  background: rgba(247, 244, 238, 0.92);
  backdrop-filter: blur(8px);
  padding: 1.1rem 0;
  box-shadow: 0 1px 0 var(--line);
}

.nav__inner{
  max-width: var(--container);
  margin: 0 auto;
  padding: 0 2.4rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.nav__logo{
  font-family: var(--serif);
  font-size: 1.3rem;
  letter-spacing: 0.06em;
}

.nav__links{
  display: flex;
  gap: 2.4rem;
  font-size: 0.86rem;
}

.nav__links a{
  position: relative;
  padding-bottom: 0.4rem;
}

.nav__links a::after{
  content: '';
  position: absolute;
  left: 0; bottom: 0;
  width: 100%; height: 1px;
  background: var(--ink);
  transform: scaleX(0);
  transform-origin: left;
  transition: transform var(--t-lazy) var(--ease-slow);
}

.nav__links a:hover::after{
  transform: scaleX(1);
}

.nav__cart{
  display: flex;
  gap: 0.4rem;
  font-size: 0.86rem;
  color: var(--ink);
}

.nav__cart-count{
  color: var(--ink-soft);
}

@media (max-width: 880px){
  .nav__links{
    display: none;
  }
}
</style>