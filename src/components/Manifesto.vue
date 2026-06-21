<script setup>
</script>

<template>
  <section class="manifesto" id="manifeste">
    <div class="manifesto__inner">
      <div class="manifesto__brand">
        <p class="manifesto__logo">INERTIA</p>
        <p class="manifesto__tagline">Laboratoire Paris</p>
      </div>

      <h2 class="manifesto__title">Manifeste INERTIA</h2>

      <div class="manifesto__text">
        <p>
          Le monde moderne souffre d'une pathologie lourde&nbsp;: le
          mouvement perpétuel. Au Laboratoire INERTIA, nous croyons que
          l'efficacité est une anomalie et que la productivité est un bruit
          de fond qu'il convient de faire taire.
        </p>

        <p>
          Nos chercheurs étudient l'art de la stase absolue. À travers nos
          formulations cliniques, nous réhabilitons le droit au vide, à la
          pause et au ralentissement systématique. Nos émulsions et nos
          brumes ne sont pas conçues pour vous faire progresser, mais pour
          vous ancrer là où vous êtes.
        </p>

        <p class="manifesto__closing">
          Cesser d'agir est le soin le plus radical que vous puissiez
          offrir à votre esprit. Entrez dans l'inertie.
        </p>
      </div>

      <p class="manifesto__signature">INERTIA — Laboratoire Paris</p>
    </div>
  </section>
</template>

<style scoped>
.manifesto{
  background: var(--ink);
  color: var(--cream);
  padding: 7rem 2.4rem 8rem;
}

.manifesto__inner{
  max-width: 760px;
  margin: 0 auto;
  text-align: center;
}

.manifesto__brand{
  margin-bottom: 3.5rem;
}

.manifesto__logo{
  font-family: var(--serif);
  font-size: 1.6rem;
  letter-spacing: 0.12em;
  margin-bottom: 0.5rem;
}

.manifesto__tagline{
  font-size: 0.7rem;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  color: #A39C8C;
}

.manifesto__title{
  font-size: clamp(2.2rem, 4vw, 3rem);
  margin-bottom: 3rem;
  color: var(--cream);
}

.manifesto__text p{
  font-size: 1.1rem;
  line-height: 1.75;
  color: #D9D3C5;
  margin-bottom: 2rem;
}

.manifesto__closing{
  color: var(--cream) !important;
  font-style: italic;
}

.manifesto__signature{
  margin-top: 3rem;
  font-size: 0.78rem;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: #7A7568;
}
</style>