<script setup>
const items = [
  {
    text: 'Formulé en laboratoire.<br>Jamais testé en mouvement.',
    icon: 'clock'
  },
  {
    text: 'Sans paraben.<br>Sans urgence.',
    icon: 'leaf'
  },
  {
    text: 'Conçu à Genève.<br>Pensé depuis le canapé.',
    icon: 'sofa'
  },
  {
    text: 'Livraison différée,<br>sur demande.',
    icon: 'box'
  }
]
</script>

<template>
  <section class="trust">
    <div class="trust__inner">
      <div class="trust__item" v-for="(item, index) in items" :key="index">

        <svg v-if="item.icon === 'clock'" class="trust__icon" viewBox="0 0 40 40" aria-hidden="true">
          <circle cx="20" cy="20" r="14" fill="none" stroke="currentColor" stroke-width="1"/>
          <path d="M20 12v8l6 4" fill="none" stroke="currentColor" stroke-width="1"/>
        </svg>

        <svg v-else-if="item.icon === 'leaf'" class="trust__icon" viewBox="0 0 40 40" aria-hidden="true">
          <path d="M20 8c8 0 12 6 12 12s-4 12-12 12S8 26 8 20 12 8 20 8Z" fill="none" stroke="currentColor" stroke-width="1"/>
          <path d="M14 20h12" stroke="currentColor" stroke-width="1"/>
        </svg>

        <svg v-else-if="item.icon === 'sofa'" class="trust__icon" viewBox="0 0 40 40" aria-hidden="true">
          <rect x="9" y="9" width="22" height="22" rx="2" fill="none" stroke="currentColor" stroke-width="1"/>
          <path d="M9 16h22" stroke="currentColor" stroke-width="1"/>
        </svg>

        <svg v-else class="trust__icon" viewBox="0 0 40 40" aria-hidden="true">
          <path d="M9 28h22M13 28V14l7-6 7 6v14" fill="none" stroke="currentColor" stroke-width="1"/>
        </svg>

        <p v-html="item.text"></p>
      </div>
    </div>
  </section>
</template>

<style scoped>
.trust{
  border-top: 1px solid var(--line);
  border-bottom: 1px solid var(--line);
  padding: 3.2rem 2.4rem;
}

.trust__inner{
  max-width: var(--container);
  margin: 0 auto;
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 2rem;
}

.trust__item{
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  gap: 0.9rem;
}

.trust__icon{
  width: 32px;
  height: 32px;
  color: var(--amber-deep);
}

.trust__item p{
  font-size: 0.86rem;
  color: var(--ink-soft);
  line-height: 1.5;
}

@media (max-width: 880px){
  .trust__inner{
    grid-template-columns: repeat(2, 1fr);
  }
}
</style>