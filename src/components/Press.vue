<script setup>
const quotes = [
  {
    text: 'La routine beauté la plus reposante du marché.',
    source: 'Le Monde du Repos'
  },
  {
    text: "Enfin un soin qui ne demande rien.",
    source: 'Vogue Inertia'
  }
]
</script>

<template>
  <section class="press">
    <div class="press__inner">
      <p class="press__quote" v-for="quote in quotes" :key="quote.source">
        « {{ quote.text }} »
        <span>— {{ quote.source }}</span>
      </p>
    </div>
  </section>
</template>

<style scoped>
.press{
  background: var(--ink);
  color: var(--cream);
  padding: 5rem 2.4rem;
}

.press__inner{
  max-width: var(--container);
  margin: 0 auto;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 3rem;
}

.press__quote{
  font-family: var(--serif);
  font-style: italic;
  font-size: 1.2rem;
  line-height: 1.5;
}

.press__quote span{
  display: block;
  font-family: var(--sans);
  font-style: normal;
  font-size: 0.78rem;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: #A39C8C;
  margin-top: 1rem;
}

@media (max-width: 880px){
  .press__inner{
    grid-template-columns: 1fr;
    gap: 2.4rem;
  }
}
</style>