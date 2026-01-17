<template>
  {{ isProduction }}
</template>
<script setup>
import { ref } from "vue";
const isProduction = ref(import.meta.env.VITE_PRODUCTION);
</script>
<style></style>
