<script setup>
import { ref } from 'vue'

const email = ref('')
const submitted = ref(false)

function handleSubmit() {
  // Pas de vrai backend ici — on simule juste une confirmation visuelle,
  // cohérent avec l'esprit "sans pression" de la marque.
  submitted.value = true
}
</script>

<template>
  <section class="newsletter">
    <div class="newsletter__inner">
      <h2>Restez informé.<br>Un jour.</h2>
      <p>Recevez nos actualités à un rythme que nous n'avons pas encore défini.</p>

      <form class="newsletter__form" @submit.prevent="handleSubmit" v-if="!submitted">
        <input
          type="email"
          v-model="email"
          placeholder="Votre email"
          aria-label="Adresse email"
          required
        >
        <button type="submit" class="btn btn--primary btn--inverted">
          S'inscrire (sans pression)
        </button>
      </form>

      <p v-else class="newsletter__confirm">
        C'est noté. Nous vous écrirons, éventuellement.
      </p>
    </div>
  </section>
</template>

<style scoped>
.newsletter{
  padding: 7rem 2.4rem;
  text-align: center;
}

.newsletter__inner{
  max-width: 560px;
  margin: 0 auto;
}

.newsletter__inner h2{
  font-size: clamp(2rem, 3.6vw, 2.8rem);
  margin-bottom: 1.2rem;
}

.newsletter__inner p{
  color: var(--ink-soft);
  margin-bottom: 2.4rem;
}

.newsletter__form{
  display: flex;
  gap: 1rem;
  justify-content: center;
  flex-wrap: wrap;
}

.newsletter__form input{
  font-family: var(--sans);
  font-size: 0.95rem;
  background: transparent;
  border: none;
  border-bottom: 1px solid var(--ink);
  padding: 0.8rem 0.2rem;
  min-width: 240px;
  color: var(--ink);
  transition: border-color 400ms;
}

.newsletter__form input::placeholder{
  color: var(--ink-soft);
}

.newsletter__form input:focus{
  outline: none;
  border-color: var(--amber-deep);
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
              letter-spacing var(--t-lazy) var(--ease-slow);
}

.btn--inverted:hover{
  background: var(--amber-deep);
}

.newsletter__confirm{
  font-family: var(--serif);
  font-style: italic;
  font-size: 1.1rem;
  color: var(--ink-soft);
}
</style>