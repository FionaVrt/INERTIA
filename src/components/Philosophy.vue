<script setup>
</script>

<template>
  <section class="philosophy" id="philosophie">
    <div class="philosophy__inner">
      <p class="eyebrow">Notre philosophie</p>

      <blockquote class="philosophy__quote">
        « La productivité est une tension.<br>
        <em>INERTIA</em> est la solution. »
      </blockquote>

      <p class="philosophy__text">
        Notre fondateur, après onze ans de recherche immobile, a développé
        une conviction&nbsp;: le geste le plus radical n'est pas d'agir, mais
        de s'abstenir avec élégance. Chaque formule INERTIA est pensée pour
        accompagner cette philosophie — celle du repos non négocié.
      </p>

      <a href="#manifeste" class="link-arrow">Notre histoire, lentement racontée</a>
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

.philosophy{
  padding: 8rem 2.4rem;
  text-align: center;
}

.philosophy__inner{
  max-width: 760px;
  margin: 0 auto;
}

.philosophy__quote{
  font-family: var(--serif);
  font-size: clamp(1.7rem, 3.4vw, 2.6rem);
  line-height: 1.35;
  font-weight: 400;
  margin-bottom: 2.4rem;
}

.philosophy__quote em{
  color: var(--amber-deep);
  font-style: italic;
}

.philosophy__text{
  color: var(--ink-soft);
  font-size: 1.02rem;
  max-width: 600px;
  margin: 0 auto 2rem;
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
</style>