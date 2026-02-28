# TechPC - Frontend

A modern React + TypeScript e-commerce frontend for TechPC, a computer and component store.

## Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── common/         # Common components (Button, Badge, etc.)
│   ├── layout/         # Layout components (Header, Footer, etc.)
│   ├── product/        # Product-related components
│   ├── category/       # Category components
│   ├── brand/          # Brand components
│   ├── cart/           # Cart components
│   ├── order/          # Order components
│   └── article/        # Article components
├── modules/            # Feature modules
│   ├── home/          # Home page modules
│   ├── products/      # Products page modules
│   ├── categories/    # Categories page modules
│   ├── brands/        # Brands page modules
│   ├── cart/          # Cart page modules
│   ├── checkout/      # Checkout page modules
│   ├── customers/     # Customer-related modules
│   ├── orders/        # Orders page modules
│   ├── reviews/       # Reviews page modules
│   ├── promotions/    # Promotions page modules
│   ├── coupons/       # Coupons page modules
│   ├── inventory/     # Inventory page modules
│   ├── articles/      # Articles page modules
│   ├── contact/       # Contact page modules
│   ├── store/         # Store locator modules
│   ├── notifications/ # Notifications modules
│   └── settings/      # Settings modules
├── services/           # API services
├── store/             # Zustand stores
├── types/             # TypeScript type definitions
├── pages/             # Page components
├── App.tsx            # Main app component
├── main.tsx           # Entry point
└── index.css          # Global styles
```

## Getting Started

### Prerequisites

- Node.js 16+ and npm/yarn

### Installation

1. Clone the repository
```bash
git clone <repository-url>
cd techpc-frontend
```

2. Install dependencies
```bash
npm install
```

3. Create environment file
```bash
cp .env.example .env.local
```

4. Update `.env.local` with your API URL

### Development

```bash
npm run dev
```

The app will open at `http://localhost:5173`

### Build

```bash
npm run build
```

### Preview

```bash
npm run preview
```

## Technologies

- **React 18** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool
- **Tailwind CSS** - Styling
- **Zustand** - State management
- **React Router** - Routing
- **Axios** - HTTP client
- **Lucide React** - Icons

## Features

- Product catalog with filtering and sorting
- Shopping cart management
- User authentication
- Order tracking
- Wishlist
- Product reviews
- Category browsing
- Brand browsing
- Flash sales
- Responsive design

## API Integration

The frontend connects to a backend API. Update the `VITE_API_URL` in `.env.local` to point to your API server.

## Contributing

Please follow the existing code structure and naming conventions.

## License

MIT

