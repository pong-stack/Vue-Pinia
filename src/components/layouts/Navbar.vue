<template>
    <nav class="sticky top-0 z-50 shadow-lg bg-gradient-to-r from-indigo-500 to-purple-600">
      <div class="px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
        <div class="flex items-center justify-between h-16">
          
          <!-- Logo -->
          <router-link to="/" class="text-2xl font-bold text-white transition-transform hover:scale-105">
            MyApp
          </router-link>
  
          <!-- Desktop Menu -->
          <div class="hidden space-x-8 md:flex">
            <router-link
              v-for="item in navItems"
              :key="item.name"
              :to="item.href"
              class="px-3 py-2 font-medium text-white transition rounded-md hover:bg-white/20"
              active-class="bg-white/30"
            >
              {{ item.name }}
            </router-link>
          </div>
  
          <!-- Mobile Menu Button -->
          <button @click="isOpen = !isOpen" class="text-white md:hidden focus:outline-none">
            <svg v-if="!isOpen" xmlns="http://www.w3.org/2000/svg" class="w-6 h-6" fill="none"
              viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                d="M4 6h16M4 12h16M4 18h16" />
            </svg>
            <svg v-else xmlns="http://www.w3.org/2000/svg" class="w-6 h-6" fill="none"
              viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
      </div>
  
      <!-- Mobile Menu -->
      <div v-if="isOpen" class="bg-indigo-600 md:hidden">
        <div class="flex flex-col px-4 py-4 space-y-2">
          <router-link
            v-for="item in navItems"
            :key="item.name"
            :to="item.href"
            class="px-3 py-2 text-white transition rounded-md hover:bg-white/20"
            active-class="bg-white/30"
            @click="isOpen = false"
          >
            {{ item.name }}
          </router-link>
        </div>
      </div>
    </nav>
  </template>
  
  <script setup>
  import { ref } from 'vue'
  
  const isOpen = ref(false)
  const navItems = ref([
    { name: 'Home', href: '/' },
    { name: 'About', href: '/about' },
    { name: 'Services', href: '/services' },
    { name: 'Contact', href: '/contact' }
  ])
  </script>
   make it use only color indigo-500