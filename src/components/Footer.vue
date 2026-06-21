<script setup>
const columns = [
  {
    title: 'Boutique',
    links: ['Tous les produits', 'Coffrets', 'Éditions limitées (disponibles plus tard)']
  },
  {
    title: 'Maison',
    links: ['Le Manifeste', 'Notre Lenteur', 'Carrières (postuler sans urgence)']
  },
  {
    title: 'Service Client',
    links: ['Contact (réponse différée)', 'Livraison', 'Retours (si vous y pensez)']
  },
  {
    title: 'Suivez-nous',
    links: ['Instagram', 'Pinterest']
  }
]
</script>

<template>
  <footer class="footer">
    <div class="footer__inner">
      <div class="footer__brand">
        <p class="footer__logo">INERTIA</p>
        <p class="footer__tag">Le luxe de ne rien faire.</p>
      </div>

      <div class="footer__col" v-for="column in columns" :key="column.title">
        <h4>{{ column.title }}</h4>
        <a href="#" v-for="link in column.links" :key="link">{{ link }}</a>
      </div>
    </div>

    <div class="footer__bottom">
      <p>© INERTIA — Tous droits réservés, un jour ou l'autre.</p>
    </div>
  </footer>
</template>

<style scoped>
.footer{
  background: var(--ink);
  color: var(--cream);
  padding: 5rem 2.4rem 2.5rem;
}

.footer__inner{
  max-width: var(--container);
  margin: 0 auto;
  display: grid;
  grid-template-columns: 1.6fr 1fr 1fr 1fr 1fr;
  gap: 2.4rem;
  padding-bottom: 3.5rem;
  border-bottom: 1px solid rgba(247, 244, 238, 0.14);
}

.footer__logo{
  font-family: var(--serif);
  font-size: 1.5rem;
  letter-spacing: 0.06em;
  margin-bottom: 0.6rem;
}

.footer__tag{
  color: #A39C8C;
  font-size: 0.88rem;
}

.footer__col h4{
  font-size: 0.78rem;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: #A39C8C;
  margin-bottom: 1.2rem;
  font-weight: 500;
}

.footer__col a{
  display: block;
  font-size: 0.9rem;
  margin-bottom: 0.8rem;
  color: #D9D3C5;
  transition: color var(--t-lazy) var(--ease-slow),
              padding-left var(--t-lazy) var(--ease-slow);
}

.footer__col a:hover{
  color: var(--cream);
  padding-left: 0.3rem;
}

.footer__bottom{
  max-width: var(--container);
  margin: 0 auto;
  padding-top: 2rem;
  font-size: 0.8rem;
  color: #7A7568;
}

@media (max-width: 880px){
  .footer__inner{
    grid-template-columns: 1fr 1fr;
  }
  .footer__brand{
    grid-column: 1 / -1;
    margin-bottom: 1rem;
  }
}
</style>    