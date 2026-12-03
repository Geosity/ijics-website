<script setup>
import {assetUrl} from '../api/assetUrl.js';
</script>

<template>
  <img class="journal-wordmark" :src="assetUrl('/assets/ijics-overlap.png')" alt="" aria-hidden="true">
</template>

<style scoped>
img.journal-wordmark {
  display: block;
  filter: invert(1) hue-rotate(180deg);
  width: min(100%, 2.85em);
  height: auto;
  margin-inline: auto;
}
.header-lockup img.journal-wordmark {
  width: 100%;
  filter: none;
}
@media (max-width: 980px) {
  img.feature-identity-wordmark { margin-inline: 0; }
}
</style>
