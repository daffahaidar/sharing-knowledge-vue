<script setup lang="ts">
import Card from '@/components/ui/card/Card.vue'

const props = defineProps({
  title: {
    type: String,
    default: 'Product Title',
  },
  description: {
    type: String,
    default: 'Product Description',
  },
  price: {
    type: String,
    default: '0',
  },
})
</script>

<template>
  <Card class="px-3">
    <h2 class="text-xl font-medium">
      {{ props.title }}
    </h2>
    <p class="text-gray-600">{{ props.description }}</p>
    <p class="font-bold">{{ props.price }}</p>
  </Card>
</template>
