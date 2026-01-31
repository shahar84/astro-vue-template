<script setup lang="ts">
import { ref } from 'vue'

const count = ref(0)

const increment = () => {
  count.value++
}

const decrement = () => {
  count.value--
}
</script>

<template>
  <div class="counter">
    <button @click="decrement" aria-label="Decrement">-</button>
    <span class="count">{{ count }}</span>
    <button @click="increment" aria-label="Increment">+</button>
  </div>
</template>

<style scoped lang="scss">
.counter {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 1rem;
}

button {
  width: 3rem;
  height: 3rem;
  font-size: 1.5rem;
  font-weight: 600;
  border: none;
  border-radius: 0.5rem;
  background: #4f46e5;
  color: white;
  cursor: pointer;
  transition: background 0.2s;

  &:hover {
    background: #4338ca;
  }
}

.count {
  font-size: 2rem;
  font-weight: 700;
  min-width: 3rem;
  text-align: center;
}
</style>
