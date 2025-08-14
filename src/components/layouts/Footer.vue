
<template>
  <footer class="py-12 mt-auto text-white bg-gradient-to-r from-gray-800 to-blue-600">
    <div class="px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
      <div class="grid grid-cols-1 gap-8 mb-8 md:grid-cols-2 lg:grid-cols-4">
        <!-- About Section -->
        <div class="text-center animate-fade-in-up md:text-left">
          <h3 class="text-lg font-semibold text-white mb-4 relative before:content-[''] before:absolute before:bottom-[-5px] before:left-0 before:w-8 before:h-0.5 before:bg-blue-500 md:before:left-0 before:md:left-0 before:mx-auto">
            About {{ appName }}
          </h3>
          <p class="mb-4 leading-relaxed text-gray-300">{{ footerAbout }}</p>
          <div class="flex justify-center gap-4 mt-4 md:justify-start">
            <a 
              v-for="social in socialLinks" 
              :key="social.name"
              :href="social.url" 
              :aria-label="social.name"
              class="flex items-center justify-center w-10 h-10 text-white transition-all rounded-full bg-white/10 hover:bg-white/20 hover:-translate-y-1"
              target="_blank"
              rel="noopener noreferrer"
            >
              <i :class="social.icon"></i>
            </a>
          </div>
        </div>
        
        <!-- Quick Links Section -->
        <div class="text-center animate-fade-in-up md:text-left">
          <h3 class="text-lg font-semibold text-white mb-4 relative before:content-[''] before:absolute before:bottom-[-5px] before:left-0 before:w-8 before:h-0.5 before:bg-blue-500 md:before:left-0 before:mx-auto">
            Quick Links
          </h3>
          <ul class="space-y-2">
            <li v-for="link in footerLinks" :key="link.name">
              <router-link 
                :to="link.href" 
                class="inline-block text-gray-300 transition-all hover:text-white hover:translate-x-1"
              >
                {{ link.name }}
              </router-link>
            </li>
          </ul>
        </div>
        
        <!-- Services Section -->
        <div class="text-center animate-fade-in-up md:text-left">
          <h3 class="text-lg font-semibold text-white mb-4 relative before:content-[''] before:absolute before:bottom-[-5px] before:left-0 before:w-8 before:h-0.5 before:bg-blue-500 md:before:left-0 before:mx-auto">
            Services
          </h3>
          <ul class="space-y-2">
            <li v-for="service in services" :key="service.name">
              <router-link 
                :to="service.href" 
                class="inline-block text-gray-300 transition-all hover:text-white hover:translate-x-1"
              >
                {{ service.name }}
              </router-link>
            </li>
          </ul>
        </div>
        
        <!-- Contact Section -->
        <div class="text-center animate-fade-in-up md:text-left">
          <h3 class="text-lg font-semibold text-white mb-4 relative before:content-[''] before:absolute before:bottom-[-5px] before:left-0 before:w-8 before:h-0.5 before:bg-blue-500 md:before:left-0 before:mx-auto">
            Contact Info
          </h3>
          <div class="space-y-2">
            <p class="flex items-center justify-center gap-2 text-gray-300 md:justify-start">
              <span class="text-lg">📧</span>
              <a :href="`mailto:${contactInfo.email}`" class="text-gray-300 transition-all hover:text-white">
                {{ contactInfo.email }}
              </a>
            </p>
            <p class="flex items-center justify-center gap-2 text-gray-300 md:justify-start">
              <span class="text-lg">📞</span>
              <a :href="`tel:${contactInfo.phone}`" class="text-gray-300 transition-all hover:text-white">
                {{ contactInfo.phone }}
              </a>
            </p>
            <p class="flex items-center justify-center gap-2 text-gray-300 md:justify-start">
              <span class="text-lg">📍</span>
              <span>{{ contactInfo.address }}</span>
            </p>
          </div>
        </div>
      </div>
      
      <!-- Footer Bottom -->
      <div class="pt-8 border-t border-white/10">
        <div class="flex flex-col items-center justify-between gap-4 text-center md:flex-row">
          <p>&copy; {{ currentYear }} {{ appName }}. All rights reserved.</p>
          <div class="flex items-center gap-4">
            <router-link to="/privacy" class="text-sm text-gray-300 transition-all hover:text-white">
              Privacy Policy
            </router-link>
            <span class="hidden text-gray-400 md:inline">|</span>
            <router-link to="/terms" class="text-sm text-gray-300 transition-all hover:text-white">
              Terms of Service
            </router-link>
          </div>
        </div>
      </div>
    </div>
  </footer>
</template>

<script setup>
import { ref, computed } from 'vue'

const appName = ref('MyApp')
const footerAbout = ref('Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.')
const socialLinks = ref([
  { name: 'Twitter', url: 'https://twitter.com', icon: 'fab fa-twitter' },
  { name: 'Facebook', url: 'https://facebook.com', icon: 'fab fa-facebook' },
  { name: 'Instagram', url: 'https://instagram.com', icon: 'fab fa-instagram' }
])
const footerLinks = ref([
  { name: 'Home', href: '/' },
  { name: 'About', href: '/about' },
  { name: 'Contact', href: '/contact' }
])
const services = ref([
  { name: 'Consulting', href: '/services/consulting' },
  { name: 'Development', href: '/services/development' },
  { name: 'Design', href: '/services/design' }
])
const contactInfo = ref({
  email: 'contact@myapp.com',
  phone: '+1 (555) 123-4567',
  address: '123 Business St, City, Country'
})

const currentYear = computed(() => new Date().getFullYear())
</script>

<style scoped>
@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.animate-fade-in-up {
  animation: fadeInUp 0.8s ease forwards;
}
</style>
