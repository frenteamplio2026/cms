<script setup lang="ts">
// Las imágenes llegan ya optimizadas desde la página (getImage), porque <Picture> solo funciona en .astro.
defineProps<{
  title: string;
  href: string;
  date: string;
  dateText: string;
  category?: string;
  categoryLabel?: string;
  thumb?: { webp: string; jpg: string; width: number; height: number } | null;
  alt?: string;
  /** Nivel del titular: 2 en el listado, 3 en la Home (debajo de su h2). */
  heading?: 2 | 3;
}>();
</script>

<template>
  <article class="news-card" :data-category="category">
    <picture v-if="thumb">
      <source type="image/webp" :srcset="thumb.webp" />
      <img :src="thumb.jpg" :width="thumb.width" :height="thumb.height" :alt="alt" loading="lazy" />
    </picture>
    <p v-if="categoryLabel" class="news-category">{{ categoryLabel }}</p>
    <component :is="`h${heading ?? 2}`"><a :href="href">{{ title }}</a></component>
    <p class="news-card-date"><time :datetime="date">{{ dateText }}</time></p>
  </article>
</template>
