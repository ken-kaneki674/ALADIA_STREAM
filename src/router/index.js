import { createRouter, createWebHistory } from 'vue-router'
import Home from '../pages/Home.vue'
import Bureautique from '../pages/Bureautique.vue'
import Graphisme from '../pages/Graphisme.vue'
import VenteProduits from '../pages/VenteProduits.vue'
import Restauration from '../pages/Restauration.vue'
import Cosmetique from '../pages/Cosmetique.vue'
import Vetements from '../pages/Vetements.vue'
import CreationSitesWeb from '../pages/CreationSitesWeb.vue'
import LocationProjecteur from '../pages/LocationProjecteur.vue'
import MemoireSoutenance from '../pages/MemoireSoutenance.vue'
import Plantes from '../pages/Plantes.vue'
import AideSociale from '../pages/AideSociale.vue'

const routes = [
    {
        path: '/',
        name: 'Home',
        component: Home
    },
    {
        path: '/services/bureautique',
        name: 'Bureautique',
        component: Bureautique
    },
    {
        path: '/services/graphisme',
        name: 'Graphisme',
        component: Graphisme
    },
    {
        path: '/services/vente-produits',
        name: 'VenteProduits',
        component: VenteProduits
    },
    {
        path: '/services/restauration',
        name: 'Restauration',
        component: Restauration
    },
    {
        path: '/services/cosmetique',
        name: 'Cosmetique',
        component: Cosmetique
    },
    {
        path: '/services/vetements',
        name: 'Vetements',
        component: Vetements
    },
    {
        path: '/services/creation-sites-web',
        name: 'CreationSitesWeb',
        component: CreationSitesWeb
    },
    {
        path: '/services/location-projecteur',
        name: 'LocationProjecteur',
        component: LocationProjecteur
    },
    {
        path: '/services/memoire-soutenance',
        name: 'MemoireSoutenance',
        component: MemoireSoutenance
    },
    {
        path: '/services/plantes',
        name: 'Plantes',
        component: Plantes
    },
    {
        path: '/services/aide-sociale',
        name: 'AideSociale',
        component: AideSociale
    }
]

const router = createRouter({
    history: createWebHistory(),
    routes,
    scrollBehavior(to, from, savedPosition) {
        if (to.hash) {
            return {
                el: to.hash,
                behavior: 'smooth',
            }
        } else if (savedPosition) {
            return savedPosition
        } else {
            return { top: 0 }
        }
    }
})

export default router
