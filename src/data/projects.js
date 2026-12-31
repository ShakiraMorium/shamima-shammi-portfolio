import { publicAsset } from '../utils/publicAsset';

const github = "https://github.com/ShakiraMorium";

export const projects = [
  {
    id: "phi-mart",
    featured: true,
    title: "Phi_Mart",
    category: "Backend",
    status: "Repository project",
    overview: "A Django REST Framework API for an e-commerce catalog with categories, customer reviews, carts, and orders.",
    problem: "A shop backend needs a structured product catalog and APIs to support customer cart and order workflows.",
    contribution: "Built Django models, serializers, viewsets, and nested API routes for products, reviews, carts, and orders, with catalog filtering and transactional order creation.",
    features: [
      "Product and category APIs with filtering, search, sorting, and pagination.",
      "Product reviews and image endpoints, plus JWT authentication routes.",
      "Cart and order workflows, including order cancellation and staff status updates."
    ],
    errorFaced: "Keeping cart, order, and product behavior consistent across the API boundary.",
    fixApplied: "Used serializers and viewsets to define the data flow clearly, with transaction-aware order creation and product, cart, and order actions.",
    technologies: ["Python", "Django", "Django REST Framework", "SQLite", "JWT"],
    githubUrl: `${github}/Phi_Mart`,
    demoUrl: null,
    image: publicAsset("assets/project-phi-mart.svg"),
    imageAlt: "Illustrated Phi_Mart Django REST API project cover, not an application screenshot"
  },
  {
    id: "eventhive",
    featured: false,
    title: "EventHive",
    category: "Backend",
    status: "Repository project",
    overview: "A REST API for organizing events and managing ticket bookings.",
    problem: "Event organizers and attendees need a structured way to publish events, reserve tickets, and manage bookings.",
    contribution: "Built a layered TypeScript and Express API with PostgreSQL-backed event, user, and booking modules.",
    features: [
      "Attendee and organizer roles with JWT authentication.",
      "Create, view, update, and delete events.",
      "Book tickets, view bookings, and cancel bookings."
    ],
    errorFaced: "Keeping event and ticket-booking data consistent across role-based workflows.",
    fixApplied: "Separated event, user, and booking modules and used Zod validation with JWT-protected routes.",
    technologies: ["Node.js", "Express", "TypeScript", "PostgreSQL", "JWT", "Zod"],
    githubUrl: `${github}/EventHive`,
    demoUrl: null,
    image: null,
    imageAlt: ""
  },
  {
    id: "pet-adoption-shop",
    featured: true,
    title: "Pet Adoption Shop",
    category: "Frontend",
    status: "Repository project",
    overview: "A React application for browsing pet listings, with dedicated pages for pet details, registration, orders, and a cart.",
    problem: "A pet-adoption storefront needs clear listing pages and supporting account and order flows.",
    contribution: "Built a routed React client organized into reusable pages, components, context, and service modules.",
    features: [
      "Pet shop, detail, cart, and order pages.",
      "Registration, sign-in, profile, and dashboard views.",
      "Private routes and shared application context."
    ],
    errorFaced: "Sharing account and shopping state while keeping private pages protected.",
    fixApplied: "Organized shared React context and private routes around reusable shop, account, cart, and order pages.",
    technologies: ["React", "JavaScript", "Vite", "React Router", "Axios", "Material UI"],
    githubUrl: `${github}/Pet-Adoption-Shop`,
    demoUrl: null,
    image: publicAsset("assets/project-pet-adoption-logo.png"),
    imageAlt: "Pet Adoption Shop project logo from its GitHub repository"
  },
  {
    id: "hopebridge-charity",
    featured: true,
    title: "HopeBridge Charity",
    category: "Full-Stack",
    status: "Live demo",
    overview: "A full-stack charity platform built with React and Django REST Framework for community programs, donations, and volunteer engagement.",
    problem: "Charities need one place to present causes, share updates, and connect with donors and volunteers.",
    contribution: "Developed a React frontend and Django REST API covering public site content, contact, donations, and user accounts.",
    features: [
      "Cause and community-program pages with donation and receipt flows.",
      "Community events, stories, and volunteer information.",
      "User registration, sign-in, profiles, and password recovery."
    ],
    errorFaced: "Connecting public, account, donation, and volunteer flows across separate React and Django applications.",
    fixApplied: "Defined Django REST endpoints and integrated them with focused React pages and service modules.",
    technologies: ["React", "Vite", "Django", "Django REST Framework", "SQLite", "PostgreSQL"],
    githubUrl: `${github}/HopeBridge-Charity`,
    demoUrl: "https://frontend-ochre-nine-71.vercel.app",
    image: publicAsset("assets/project-hopebridge.jpg"),
    imageAlt: "Clean water initiative image used in the HopeBridge Charity project"
  },
  {
    id: "movie-theater",
    featured: true,
    title: "MovieTheater",
    category: "Frontend",
    status: "Repository project",
    overview: "A React movie and television discovery app using the TVMaze API.",
    problem: "Finding a show is easier when people can search a catalog and narrow results by genre or rating.",
    contribution: "Built the React interface, connected it to the TVMaze API, and added search, filtering, sorting, and saved shows.",
    features: [
      "Search television shows through the TVMaze API.",
      "Filter by genre and sort by rating, date, or title.",
      "Save a watchlist in local storage and view show details."
    ],
    errorFaced: "Combining remote show data with search, sorting, and a browser-based watchlist.",
    fixApplied: "Centralized TVMaze API calls and local state, then persisted saved shows in browser local storage.",
    technologies: ["React", "JavaScript", "Vite", "TVMaze REST API", "Local Storage"],
    githubUrl: `${github}/MovieTheater`,
    demoUrl: null,
    image: publicAsset("assets/movie.png"),
    imageAlt: "MovieTheater landing page promoting movie and television discovery with search and watchlist features"
  },
  {
    id: "library-management",
    featured: false,
    title: "Library Management",
    category: "Backend",
    status: "Repository project",
    overview: "A Django REST Framework project for library authors, books, members, and borrowing records.",
    problem: "A library needs a straightforward way to track books, members, and whether a book is currently borrowed.",
    contribution: "Created Django models, serializers, viewsets, and API endpoints for library records and book borrowing and returns.",
    features: [
      "Author, book, and member record endpoints.",
      "Borrowing records linked to books and members.",
      "Borrow and return actions that update book availability."
    ],
    errorFaced: "Keeping book availability aligned with borrowing and return actions.",
    fixApplied: "Connected borrowing records to books and members and updated availability through borrow and return endpoints.",
    technologies: ["Python", "Django", "Django REST Framework"],
    githubUrl: `${github}/library-management`,
    demoUrl: null,
    image: null,
    imageAlt: ""
  },
  {
    id: "north-vibe",
    featured: false,
    title: "North-Vibe",
    category: "Frontend",
    status: "Storefront prototype",
    overview: "A Next.js storefront concept for an architectural streetwear brand, with an interactive garment rack, limited drops, and a categorized product catalog.",
    problem: "Presenting technical streetwear calls for an editorial storefront where shoppers can explore garments and inspect product details.",
    contribution: "Built a responsive storefront with a canvas-based virtual rack, product browsing and inspection, and a shopping bag persisted in browser storage.",
    features: [
      "Interactive canvas rack for selecting garments and viewing product details.",
      "Category-filtered catalog with prices, stock indicators, and add-to-bag actions.",
      "Editorial drop, lookbook, brand story, newsletter, and contact sections."
    ],
    errorFaced: "Keeping interactive canvas selections synchronized with product details and the shopping bag.",
    fixApplied: "Used shared product state and browser storage so garment selection, bag actions, and saved state stay coordinated.",
    technologies: ["Next.js", "React", "JavaScript", "Tailwind CSS", "Canvas API", "Lucide React"],
    githubUrl: `${github}/North-Vibe`,
    demoUrl: null,
    image: publicAsset("assets/northvibe.webp"),
    imageAlt: "North-Vibe logo in metallic lettering with a cyan-lit mountain emblem on a dark background"
  }
];
