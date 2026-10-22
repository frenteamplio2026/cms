<script setup lang="ts">
const props = defineProps<{
  title: string;
  summary: string;
  href: string;
  date: string;
  image?: string;
}>();

const formatted = new Date(props.date).toLocaleDateString('es-ES', {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
});
</script>

<template>
  <article class="news-card">
    <img v-if="image" :src="image" alt="" loading="lazy" />
    <div>
      <time :datetime="date">{{ formatted }}</time>
      <h2><a :href="href">{{ title }}</a></h2>
      <p>{{ summary }}</p>
    </div>
  </article>
</template>
