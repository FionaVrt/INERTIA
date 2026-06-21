<script setup>
import collectionImg from '../assets/images/inertia-collection.png'
</script>

<template>
  <section class="hero" id="hero">
    <div class="hero__inner">

      <div class="hero__text">
        <p class="eyebrow">Maison de soins · Genève</p>
        <h1 class="hero__title">Le luxe<br>de ne rien<br><em>faire.</em></h1>
        <p class="hero__sub">
          Depuis trois générations, INERTIA perfectionne l'art de la stase
          cutanée. Parce que la peau, comme l'esprit, mérite de ne rien
          entreprendre.
        </p>
        <div class="hero__cta">
          <a href="#rituels" class="btn btn--primary">Découvrir la Collection</a>
          <a href="#manifeste" class="btn btn--text">Lire le Manifeste</a>
        </div>
      </div>

      <div class="hero__visual">
        <img
          :src="collectionImg"
          alt="La collection INERTIA : L'Émulsion Anti-Mouvement, Le Baume Procrastination et l'Huile Inaction Totale"
          class="hero__image"
        >
      </div>

    </div>

    <button class="scroll-cue" aria-label="Défiler, éventuellement">
      <span></span>
    </button>
  </section>
</template>

<style scoped>
.hero{
  min-height: 100vh;
  display: flex;
  align-items: center;
  padding: 7rem 2.4rem 4rem;
  position: relative;
}

.hero__inner{
  max-width: var(--container);
  margin: 0 auto;
  width: 100%;
  display: grid;
  grid-template-columns: 1.1fr 0.9fr;
  align-items: center;
  gap: 3rem;
}

.eyebrow{
  font-family: var(--sans);
  font-size: 0.72rem;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  color: var(--ink-soft);
  margin-bottom: 1.2rem;
}

.hero__title{
  font-size: clamp(3rem, 6.2vw, 5.4rem);
  line-height: 1.04;
  margin-bottom: 1.8rem;
}

.hero__title em{
  font-style: italic;
  color: var(--amber-deep);
}

.hero__sub{
  max-width: 420px;
  color: var(--ink-soft);
  font-size: 1.02rem;
  margin-bottom: 2.4rem;
}

.hero__cta{
  display: flex;
  align-items: center;
  gap: 2.2rem;
  flex-wrap: wrap;
}

.btn{
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-family: var(--sans);
  font-size: 0.85rem;
  letter-spacing: 0.03em;
  white-space: nowrap;
}

.btn--primary{
  background: var(--ink);
  color: var(--cream);
  padding: 1rem 2.1rem;
  border-radius: 2px;
  transition: background var(--t-lazy) var(--ease-slow),
              letter-spacing var(--t-lazy) var(--ease-slow),
              padding var(--t-lazy) var(--ease-slow);
}

.btn--primary:hover{
  background: var(--amber-deep);
  letter-spacing: 0.06em;
  padding: 1rem 2.4rem;
}

.btn--text{
  position: relative;
  padding-bottom: 0.3rem;
  color: var(--ink);
}

.btn--text::after{
  content: '';
  position: absolute;
  left: 0; bottom: 0;
  height: 1px; width: 100%;
  background: var(--ink);
  transform: scaleX(0.3);
  transform-origin: left;
  opacity: 0.4;
  transition: transform var(--t-lazy) var(--ease-slow),
              opacity var(--t-lazy) var(--ease-slow);
}

.btn--text:hover::after{
  transform: scaleX(1);
  opacity: 1;
}

.hero__visual{
  display: flex;
  justify-content: center;
}

.hero__image{
  width: 100%;
  max-width: 480px;
  height: auto;
  animation: float 7s var(--ease-slow) infinite;
}

@keyframes float{
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-10px); }
}

.scroll-cue{
  position: absolute;
  bottom: 2.4rem;
  left: 50%;
  transform: translateX(-50%);
  width: 1px;
  height: 48px;
  background: var(--line);
}

.scroll-cue span{
  position: absolute;
  top: 0; left: -2px;
  width: 5px;
  height: 16px;
  background: var(--ink);
  border-radius: 3px;
  animation: scrollcue 2.8s var(--ease-slow) infinite;
}

@keyframes scrollcue{
  0% { top: 0; opacity: 1; }
  70% { opacity: 0.3; }
  100% { top: 32px; opacity: 0; }
}

@media (max-width: 880px){
  .hero{
    padding-top: 8rem;
  }
  .hero__inner{
    grid-template-columns: 1fr;
    text-align: left;
  }
  .hero__visual{
    order: -1;
    margin-bottom: 1rem;
  }
  .hero__image{
    max-width: 280px;
    margin: 0 auto;
  }
}
</style>