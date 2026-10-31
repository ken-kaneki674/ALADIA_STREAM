<template>
  <div class="pt-24 pb-16 min-h-screen bg-light">
    <!-- Hero Banner -->
    <div class="bg-primary/5 py-12 mb-12 relative overflow-hidden">
      <div class="absolute top-0 right-0 w-72 h-72 bg-primary/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 animate-blob"></div>
      <div class="absolute bottom-0 left-0 w-56 h-56 bg-secondary/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2 animate-blob [animation-delay:-6s]"></div>

      <div class="container mx-auto px-4 relative z-10">
        <div class="flex flex-col lg:flex-row items-center gap-10 max-w-6xl mx-auto">
          <div class="flex-1 text-center lg:text-left">
            <div class="w-16 h-16 bg-white rounded-2xl flex items-center justify-center text-primary text-2xl shadow-lg mb-6 mx-auto lg:mx-0 opacity-0 animate-pop">
              <i :class="['fas', service.icon, 'animate-floating']"></i>
            </div>
            <h1 class="font-montserrat font-bold text-4xl text-dark mb-4 leading-tight opacity-0 animate-fade-in-up [animation-delay:150ms]">{{ service.title }}</h1>
            <p class="text-dark-lighter text-lg max-w-lg mx-auto lg:mx-0 mb-6 opacity-0 animate-fade-in-up [animation-delay:300ms]">{{ service.details }}</p>
            <div class="flex flex-wrap gap-3 justify-center lg:justify-start opacity-0 animate-fade-in-up [animation-delay:450ms]">
              <span class="inline-flex items-center gap-2 bg-white rounded-full px-4 py-2 shadow-sm text-sm font-medium text-dark">
                <i class="fas fa-leaf text-primary"></i> {{ plantes.length }} plantes
              </span>
              <span class="inline-flex items-center gap-2 bg-white rounded-full px-4 py-2 shadow-sm text-sm font-medium text-dark">
                <i class="fas fa-mortar-pestle text-primary"></i> {{ counts.medicinal }} médicinales & aromatiques
              </span>
            </div>
          </div>

          <!-- Trio de plantes flottantes -->
          <div class="flex-1 max-w-md w-full flex items-end justify-center gap-2 h-64 lg:h-72" aria-hidden="true">
            <img v-for="(plant, i) in heroPlants" :key="plant.id" :src="plant.image" alt=""
                 class="object-contain drop-shadow-xl"
                 :class="i === 1 ? 'h-full' : 'h-3/4'"
                 :style="{ animation: `pop 0.6s cubic-bezier(0.34,1.56,0.64,1) ${300 + i * 150}ms both, floatSlow 7s ease-in-out ${-i * 2}s infinite` }">
          </div>
        </div>
      </div>
    </div>

    <div class="container mx-auto px-4 max-w-6xl">
      <!-- Filtres + recherche -->
      <div class="flex flex-col md:flex-row gap-4 md:items-center md:justify-between mb-10" v-reveal>
        <div class="flex gap-2 overflow-x-auto pb-1 no-scrollbar" role="group" aria-label="Filtrer les plantes">
          <button v-for="f in filters" :key="f.id" type="button"
            @click="activeFilter = f.id"
            :aria-pressed="activeFilter === f.id"
            class="px-5 py-2.5 rounded-full whitespace-nowrap font-semibold text-sm transition-all duration-300 active:scale-95"
            :class="activeFilter === f.id ? 'bg-primary text-white shadow-lg shadow-primary/30' : 'bg-white text-dark shadow-sm hover:text-primary hover:shadow-md'">
            {{ f.label }}
            <span class="ml-1.5 text-xs" :class="activeFilter === f.id ? 'text-white/80' : 'text-dark-lighter'">{{ counts[f.id] }}</span>
          </button>
        </div>

        <label class="relative md:w-72">
          <span class="sr-only">Rechercher une plante</span>
          <i class="fas fa-search absolute left-4 top-1/2 -translate-y-1/2 text-dark-lighter text-sm"></i>
          <input v-model="query" type="search" placeholder="Rechercher une plante…"
            class="w-full bg-white rounded-full pl-11 pr-4 py-2.5 text-sm shadow-sm border border-gray-100 focus:outline-none focus:border-primary/50 focus:ring-2 focus:ring-primary/20 transition-all duration-300">
        </label>
      </div>

      <!-- Grille (la clé relance la cascade à chaque changement de filtre) -->
      <div v-if="visiblePlants.length" :key="activeFilter" v-stagger class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        <article v-for="plant in visiblePlants" :key="plant.id"
          class="spotlight group bg-white rounded-3xl border border-gray-100 shadow-sm hover:shadow-premium hover:-translate-y-1 transition-all duration-300 flex flex-col overflow-hidden">

          <!-- Visuel -->
          <div class="relative h-60 bg-gradient-to-b from-primary/10 to-primary/[0.03] flex items-end justify-center pt-8 overflow-hidden">
            <span class="absolute bottom-4 w-40 h-40 rounded-full bg-primary/10 transition-transform duration-700 group-hover:scale-125"></span>
            <img :src="plant.image" :alt="plant.alt" loading="lazy"
              class="relative h-full object-contain drop-shadow-xl origin-bottom transition-transform duration-700 group-hover:scale-105 group-hover:-rotate-2">

            <span class="absolute top-4 left-4 inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold backdrop-blur-sm"
              :class="isMedicinal(plant) ? 'bg-primary/90 text-white' : 'bg-white/90 text-dark'">
              <i :class="['fas', isMedicinal(plant) ? 'fa-mortar-pestle' : 'fa-leaf']"></i>
              {{ isMedicinal(plant) ? 'Médicinale' : 'Décorative' }}
            </span>
            <span v-if="isToxic(plant)"
              class="absolute top-4 right-4 inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold bg-amber-100 text-amber-800">
              <i class="fas fa-triangle-exclamation"></i> Toxique
            </span>
          </div>

          <!-- Contenu -->
          <div class="p-6 flex flex-col gap-4 flex-1">
            <div>
              <h2 class="font-montserrat font-bold text-2xl text-dark mb-1 group-hover:text-primary transition-colors duration-300">{{ plant.name }}</h2>
              <p class="text-dark-lighter text-sm leading-relaxed">{{ plant.description }}</p>
            </div>

            <!-- Onglets vertus -->
            <div>
              <div class="relative grid grid-cols-2 bg-light rounded-full p-1 mb-3" role="tablist" :aria-label="`Vertus de ${plant.name}`">
                <span class="absolute top-1 bottom-1 left-1 w-[calc(50%-0.25rem)] rounded-full bg-white shadow-sm transition-transform duration-300 ease-out"
                      :class="tabOf(plant) === 'spiritual' ? 'translate-x-full' : ''" aria-hidden="true"></span>
                <button v-for="tab in tabs" :key="tab.id" type="button" role="tab"
                  :aria-selected="tabOf(plant) === tab.id"
                  @click="activeTabs[plant.id] = tab.id"
                  class="relative z-10 flex items-center justify-center gap-1.5 py-1.5 text-xs font-semibold rounded-full transition-colors duration-300"
                  :class="tabOf(plant) === tab.id ? 'text-primary' : 'text-dark-lighter hover:text-dark'">
                  <i :class="['fas', tab.icon]"></i> {{ tab.label }}
                </button>
              </div>
              <Transition mode="out-in"
                enter-active-class="transition duration-300 ease-out" enter-from-class="opacity-0 translate-y-2"
                leave-active-class="transition duration-150 ease-in" leave-to-class="opacity-0 -translate-y-1">
                <p :key="tabOf(plant)" role="tabpanel" class="text-dark text-sm leading-relaxed min-h-[7.5rem]">
                  {{ plant[tabOf(plant)] }}
                </p>
              </Transition>
            </div>

            <p class="mt-auto pt-4 border-t border-dashed border-gray-200 text-sm leading-relaxed text-dark-lighter flex gap-2">
              <i :class="['fas', isMedicinal(plant) ? 'fa-mug-hot' : 'fa-hand-holding-droplet', 'text-primary mt-1']"></i>
              <span><strong class="font-semibold text-dark">{{ plant.tipLabel }}</strong> : {{ plant.tip }}</span>
            </p>
          </div>
        </article>
      </div>

      <div v-else class="text-center py-16 text-dark-lighter animate-fade-in">
        <i class="fas fa-seedling text-4xl text-primary/40 mb-4 animate-floating"></i>
        <p>Aucune plante ne correspond à « {{ query }} ».</p>
      </div>

      <p class="mt-10 text-center text-xs text-dark-lighter max-w-2xl mx-auto" v-reveal>
        <i class="fas fa-circle-info mr-1"></i>
        Les vertus présentées relèvent des usages traditionnels et ne remplacent pas l'avis d'un professionnel de santé.
      </p>

      <!-- CTA -->
      <div class="mt-16 text-center" v-reveal="'zoom'">
        <h3 class="font-montserrat font-bold text-2xl text-dark mb-6">Une plante vous intéresse ?</h3>
        <router-link to="/#contact" v-ripple class="relative overflow-hidden inline-block bg-primary text-white font-bold py-4 px-10 rounded-full shadow-lg shadow-primary/30 hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
          Contactez-nous maintenant
        </router-link>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, computed } from 'vue';
import { services } from '../data/services';
import { plantes } from '../data/plantes';

const service = services.find(s => s.id === 'plantes');

const isMedicinal = (plant) => plant.tipLabel === 'Usage';
const isToxic = (plant) => /toxique/i.test(plant.tip);

const filters = [
  { id: 'all', label: 'Toutes' },
  { id: 'medicinal', label: 'Médicinales & aromatiques' },
  { id: 'decorative', label: 'Décoratives' }
];

const counts = {
  all: plantes.length,
  medicinal: plantes.filter(isMedicinal).length,
  decorative: plantes.filter(p => !isMedicinal(p)).length
};

const tabs = [
  { id: 'medicinal', label: 'Médicinal', icon: 'fa-mortar-pestle' },
  { id: 'spiritual', label: 'Spirituel', icon: 'fa-moon' }
];

const heroPlants = ['sauge', 'monstera-singe', 'gingembre'].map(id => plantes.find(p => p.id === id));

const activeFilter = ref('all');
const query = ref('');
const activeTabs = reactive({});
const tabOf = (plant) => activeTabs[plant.id] || 'medicinal';

// « Œil » doit répondre à « oeil » : la ligature ne se décompose pas avec NFD
const normalize = (text) => text.toLowerCase().replace(/œ/g, 'oe').replace(/æ/g, 'ae')
  .normalize('NFD').replace(/\p{Diacritic}/gu, '');

const visiblePlants = computed(() => {
  const q = normalize(query.value.trim());
  return plantes.filter(p => {
    if (activeFilter.value === 'medicinal' && !isMedicinal(p)) return false;
    if (activeFilter.value === 'decorative' && isMedicinal(p)) return false;
    return !q || normalize(p.name).includes(q);
  });
});
</script>

<style scoped>
.no-scrollbar::-webkit-scrollbar {
  display: none;
}
.no-scrollbar {
  -ms-overflow-style: none;
  scrollbar-width: none;
}
</style>
