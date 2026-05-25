# Week 7: React Assignments

A collection of interactive, production-ready web applications built using React and modern frontend libraries. This project demonstrates state management, dynamic component rendering, custom hooks, and external API integrations, fully deployed on Vercel.

---

##  Features & Applications

###  Country Explorer
An interactive dashboard designed for exploring data across global nations. It fetches real-time statistical records from external APIs to provide comprehensive geographical insights.
* **Live Server Integration:** Connects asynchronously to public data endpoints to load up-to-date regional attributes.
* **Dynamic Search & Filtering:** Offers instant client-side keyword search, filtering modules by continents, and dynamic property sorting.
* **Detailed Sub-views:** Allows deep-dive navigation to view explicit structural details, matching currencies, localized languages, and bordering neighborhood maps.

## Product Demo
A mock e-commerce storefront showcasing advanced client-side filtering workflows and dynamic interface components.
* **State-Driven Catalog:** Manages inventory displays seamlessly using modular React components and hook patterns.
* **Multi-Layer Sorting Engine:** Filters items concurrently through specific categories, price ranges, and string matching.
* **Component Reusability:** Features reusable layout elements including dynamic product cards, custom badge indicators, and modular skeleton UI loading states.

###  Task Manager
A productivity utility optimized for task orchestration, using state tracking to handle data CRUD workflows.
* **Full CRUD Management:** Provides structured operations to create, read, update, and remove personalized timeline items.
* **Interactive State Tracking:** Features toggle mechanics for tracking and filtering items based on completion metrics (e.g., *All*, *Active*, *Completed*).
* **Persistent Storage (Optional):** Saves modifications locally to maintain configuration contexts across application reloads.

---

## Detailed Project Structure


├── Country-Explorer/               # Country Explorer Application
│   ├── public/                     # Public static assets
│   └── src/                        # React source application files
│       ├── components/             # Reusable UI parts (Navbar, SearchBar, Card)
│       ├── hooks/                  # Custom hooks for async API fetching lifecycle
│       ├── App.jsx                 # Application layout orchestration 
│       └── main.jsx                # DOM rendering configuration entrypoint
│
├── Product-Demo/                   # Product Catalog Application
│   ├── public/                     # Local asset files and images
│   └── src/                        # Core UI components
│       ├── components/             # UI elements (FilterSidebar, ProductGrid, PriceSlider)
│       ├── data/                   # Static mock database inventory array
│       ├── App.jsx                 # State tracking container for active products
│       └── main.jsx                # Render mount execution root
│
└── Task-Manager/                   # Stateful Task Utility
    ├── public/                     # Static layout resources
    └── src/                        # Logic implementation tree
        ├── components/             # Functional parts (TaskItem, TaskInput, FilterBar)
        ├── App.jsx                 # Task state array logic & CRUD handlers
        └── main.jsx                # Application initialization script
