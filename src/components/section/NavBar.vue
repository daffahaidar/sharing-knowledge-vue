<script setup lang="ts"></script>

<template>
  <nav class="bg-blue-500 px-10 py-4 flex items-center justify-between">
    <h1 class="text-xl text-white font-bold">Japfa</h1>
    <ul class="flex space-x-4">
      <li class="text-white">
        <router-link to="/">Products</router-link>
      </li>
      <li class="text-white">
        <router-link to="/customers">Customer</router-link>
      </li>
    </ul>
  </nav>
</template>
