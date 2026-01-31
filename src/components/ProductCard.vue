<script setup lang="ts">
import { getImage } from '@/utils/image'

interface Props {
    productId: number
    productIndex: number
}
const props = withDefaults(defineProps<Props>(), {})
</script>

<template>
  <div class="flip-card-inner">
    <div class="flip-card-back">
      <img :src="getImage(productId)" alt="Avatar" />
    </div>

    <div class="flip-card-front">
      <h1>{{ productIndex + 1 }}</h1>
    </div>
  </div>
</template>
