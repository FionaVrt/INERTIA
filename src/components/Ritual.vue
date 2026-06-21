<script setup>
const steps = [
  {
    number: 'I',
    title: 'Ne rien faire',
    text: 'Laissez le produit reposer sur la peau. Comme vous.'
  },
  {
    number: 'II',
    title: 'Attendre',
    text: "Aucune absorption ne doit être précipitée. Comptez les minutes, ou ne les comptez pas."
  },
  {
    number: 'III',
    title: 'Reporter',
    text: "Si une seconde application semble nécessaire, repoussez-la à demain."
  }
]
</script>

<template>
  <section class="ritual">
    <div class="ritual__head">
      <p class="eyebrow">Mode d'emploi</p>
      <h2>Le Rituel</h2>
    </div>

    <div class="ritual__steps">
      <div class="ritual__step" v-for="step in steps" :key="step.number">
        <span class="ritual__num">{{ step.number }}</span>
        <h3>{{ step.title }}</h3>
        <p>{{ step.text }}</p>
      </div>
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

.ritual{
  padding: 8rem 2.4rem;
  max-width: var(--container);
  margin: 0 auto;
}

.ritual__head{
  text-align: center;
  margin-bottom: 4rem;
}

.ritual__head h2{
  font-size: clamp(2.2rem, 4vw, 3rem);
}

.ritual__steps{
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 3rem;
}

.ritual__step{
  text-align: center;
  padding: 0 1rem;
  position: relative;
}

.ritual__step:not(:last-child)::after{
  content: '';
  position: absolute;
  right: -1.5rem;
  top: 0.5rem;
  height: 60px;
  width: 1px;
  background: var(--line);
}

.ritual__num{
  font-family: var(--serif);
  font-style: italic;
  font-size: 2.2rem;
  color: var(--amber-deep);
  display: block;
  margin-bottom: 1rem;
}

.ritual__step h3{
  font-size: 1.2rem;
  margin-bottom: 0.8rem;
}

.ritual__step p{
  color: var(--ink-soft);
  font-size: 0.92rem;
}

@media (max-width: 880px){
  .ritual__steps{
    grid-template-columns: 1fr;
    gap: 3.2rem;
  }
  .ritual__step:not(:last-child)::after{
    display: none;
  }
}
</style>