<script setup>
const props = defineProps({
  image: { type: String, required: true },
  category: { type: String, required: true },
  name: { type: String, required: true },
  description: { type: String, required: true },
  price: { type: Number, required: true },
  imageZoom: { type: Boolean, default: false }
})

// On définit un événement personnalisé que le parent pourra écouter
const emit = defineEmits(['add-to-cart'])

function handleAddToCart() {
  emit('add-to-cart', props.name)
}
</script>

<template>
  <article class="card">
    <div class="card__visual">
      <img :src="image" :alt="name" :class="{ 'card__img--zoomed': imageZoom }">
    </div>

    <p class="card__category">{{ category }}</p>
    <h3 class="card__name">{{ name }}</h3>
    <p class="card__desc">{{ description }}</p>

    <div class="card__footer">
      <span class="card__price">{{ price }}&nbsp;€</span>
      <button class="btn btn--card" @click="handleAddToCart">
        Ajouter à l'inaction
      </button>
    </div>
  </article>
</template>

<style scoped>
.card{
  background: var(--cream);
  padding: 2.2rem 2rem 2.4rem;
  border: 1px solid var(--line);
  transition: transform var(--t-lazy) var(--ease-slow),
              box-shadow var(--t-lazy) var(--ease-slow),
              border-color var(--t-lazy);
}
.card__visual{
  overflow: hidden;
}

.card__img--zoomed{
  height: 340px !important;
  width: auto;
  object-fit: cover;
  object-position: 58% 30%;
  transform: scale(1.6);
}
.card:hover{
  transform: translateY(-6px);
  box-shadow: 0 24px 48px -24px rgba(28, 27, 25, 0.18);
  border-color: transparent;
}

.card__visual{
  height: 220px;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 1.6rem;
}

.card__visual img{
  height: 100%;
  width: auto;
  object-fit: contain;
  transition: transform var(--t-lazy) var(--ease-slow);
}

.card:hover .card__visual img{
  transform: scale(1.03);
}

.card__category{
  font-size: 0.78rem;
  color: var(--ink-soft);
  text-transform: uppercase;
  letter-spacing: 0.06em;
  margin-bottom: 0.5rem;
}

.card__name{
  font-size: 1.25rem;
  margin-bottom: 0.8rem;
}

.card__desc{
  color: var(--ink-soft);
  font-size: 0.92rem;
  margin-bottom: 1.6rem;
  min-height: 4.4em;
}

.card__footer{
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding-top: 1.2rem;
  border-top: 1px solid var(--line);
}

.card__price{
  font-family: var(--serif);
  font-size: 1.1rem;
}

.btn--card{
  font-size: 0.78rem;
  letter-spacing: 0.05em;
  text-transform: uppercase;
  color: var(--ink);
  border-bottom: 1px solid var(--ink);
  padding-bottom: 0.2rem;
  transition: color var(--t-lazy) var(--ease-slow),
              border-color var(--t-lazy) var(--ease-slow);
}

.btn--card:hover{
  color: var(--amber-deep);
  border-color: var(--amber-deep);
}
</style>