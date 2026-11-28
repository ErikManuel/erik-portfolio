// lib/projects.ts

import { Project } from '@/types';

export const projects: Project[] = [
  {
    slug: 'sapahu-project',
    title: {
      en: 'SAPAHU - Water Management System',
      es: 'SAPAHU - Sistema de Gestión de Agua',
    },
    description: {
      "es": "Gestión de contratos y adeudos de agua en Huetamo.",
      "en": "Water account and debt management in Huetamo."
    },
    image: '/images/saphu.webp',
    featured: true,
    techStack: ['Next.js', 'Node.js', 'Express', 'MongoDB', 'JWT', 'PDFKit', 'Jest'],
    problem: {
      "es": "Al atender a un usuario de agua en Huetamo, el personal necesita localizar su contrato, explicar el saldo pendiente y registrar abonos parciales.",
      "en": "When assisting a water customer in Huetamo, staff need to find the account, explain the outstanding balance and record partial payments."
    },
    solution: {
      "es": "Construí la interfaz en React y Next.js, implementé la API con Node.js y Express y modelé los datos en MongoDB. En la demo puedes entrar como cobrador, abrir el contrato ficticio CTO-001 y registrar un abono para ver cómo cambian el saldo y el historial.",
      "en": "I built the interface with React and Next.js, implemented the API with Node.js and Express, and modeled the data in MongoDB. In the demo, sign in as a payment clerk, open sample account CTO-001 and record a payment to see the balance and history update."
    },
    technicalDetails: {
      "architecture": {
        "es": "El proyecto profesional separa la interfaz de la API. La demo usa datos ficticios y guarda los cambios en el navegador.",
        "en": "The professional project separates the frontend from the API. The demo uses sample data and saves changes in the browser."
      },
      "challenges": {
        "es": [
          "Resumir montos y contratos en una vista."
        ],
        "en": [
          "Summarize balances and contracts in one view."
        ]
      },
      "decisions": {
        "es": [
          "Validar el importe contra el saldo pendiente y guardar el abono junto con el nuevo saldo. Cada movimiento conserva el saldo que dejó para explicar cómo se llegó al total actual."
        ],
        "en": [
          "Validate the payment against the outstanding balance and save the payment together with the updated balance. Each entry records the resulting balance so staff can explain how the current total was reached."
        ]
      },
      "results": {
        "es": "En el contrato de ejemplo, un abono de $100.00 MXN reduce el saldo de $1,250.50 a $1,150.50 MXN. Al recargar y consultar el contrato de nuevo, el movimiento sigue disponible.",
        "en": "On the sample account, a MXN 100.00 payment reduces the balance from MXN 1,250.50 to MXN 1,150.50. Reloading and reopening the account still shows the payment."
      }
    },
    links: {
      github: 'https://github.com/ErikManuel/Proyecto-Demo-Sapahu',
      live: 'https://proyecto-demo-sapahu.vercel.app',
    },
  },
  {
    slug: 'dev-analytics-dashboard',
    title: {
      en: 'Dev Analytics Dashboard',
      es: 'Dashboard de Analítica Dev',
    },
    description: {
      "es": "Explora perfiles, lenguajes y repositorios públicos de GitHub.",
      "en": "Explore public GitHub profiles, languages and repositories."
    },
    image: '/images/git_dashboard.webp',
    featured: true,
    techStack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Recharts', 'GitHub API'],
    problem: {
      "es": "Comparar la actividad pública de un perfil sin abrir cada repositorio.",
      "en": "Compare a developer’s public work without opening every repository."
    },
    solution: {
      "es": "Agrupé datos del perfil y de sus repositorios en gráficas y listas.",
      "en": "I combined profile and repository data into charts and lists."
    },
    technicalDetails: {
      "architecture": {
        "es": "Hooks de React consultan la API de GitHub; Recharts presenta los resultados.",
        "en": "React hooks query the GitHub API and Recharts displays the results."
      },
      "challenges": {
        "es": [
          "Gestionar las esperas y errores de la API."
        ],
        "en": [
          "Handle pending requests and API failures."
        ]
      },
      "decisions": {
        "es": [
          "Separar la consulta del perfil de la consulta de repositorios."
        ],
        "en": [
          "Fetch profile and repository data separately."
        ]
      },
      "results": {
        "es": "La misma vista permite comparar lenguajes y explorar repositorios.",
        "en": "One view lets visitors compare languages and explore repositories."
      }
    },
    links: {
      github: 'https://github.com/ErikManuel/dev-analytics-dashboard',
      live: 'https://dev-analytics-dashboard-one.vercel.app',
    },
  },
  {
    slug: 'erikstore',
    title: {
      en: 'ErikStore - Ecommerce Demo',
      es: 'ErikStore - Demo Ecommerce',
    },
    description: {
      "es": "Catálogo con filtros, carrito persistente y compra simulada.",
      "en": "Product filters, a persistent cart and a simulated checkout."
    },
    image: '/images/erikstore.webp',
    featured: true,
    techStack: ['Next.js', 'React', 'JavaScript', 'SCSS', 'Zustand'],
    problem: {
      "es": "Conservar una selección de productos al volver a la tienda.",
      "en": "Keep selected products when a shopper returns."
    },
    solution: {
      "es": "Separé el estado del carrito de las vistas del catálogo y del checkout.",
      "en": "I separated cart state from catalog and checkout views."
    },
    technicalDetails: {
      "architecture": {
        "es": "Next.js App Router, SCSS y Zustand.",
        "en": "Next.js App Router, SCSS and Zustand."
      },
      "challenges": {
        "es": [
          "Recuperar artículos y cantidades al recargar."
        ],
        "en": [
          "Restore items and quantities after refresh."
        ]
      },
      "decisions": {
        "es": [
          "Persistir el carrito en el navegador con Zustand."
        ],
        "en": [
          "Persist cart state in the browser with Zustand."
        ]
      },
      "results": {
        "es": "Se puede completar el recorrido sin efectuar un pago.",
        "en": "Shoppers can complete the flow without making a payment."
      }
    },
    links: {
      github: 'https://github.com/ErikManuel/erikstore',
      live: 'https://erikstore-two.vercel.app',
    },
  },
];
