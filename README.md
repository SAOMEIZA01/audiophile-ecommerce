# Audiophile Ecommerce Website

A pixel-perfect ecommerce website for premium audio equipment, built with Next.js 14, TypeScript, and Tailwind CSS.

## Features

- 🎨 Pixel-perfect design matching Figma specifications
- 📱 Fully responsive design (mobile, tablet, desktop)
- ⚡ Built with Next.js 14 and React 18
- 🎯 TypeScript for type safety
- 🎨 Tailwind CSS for styling
- 🛒 Shopping cart functionality
- 📦 Product catalog with categories
- 🔍 Product detail pages

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Install dependencies:

```bash
npm install
```

2. Run the development server:

```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
├── app/
│   ├── [category]/          # Category pages (headphones, speakers, earphones)
│   ├── [category]/[slug]/   # Product detail pages
│   ├── globals.css          # Global styles
│   ├── layout.tsx           # Root layout
│   ├── page.tsx             # Home page
│   └── not-found.tsx        # 404 page
├── components/
│   ├── Cart.tsx             # Shopping cart component
│   ├── Footer.tsx           # Footer component
│   ├── Header.tsx           # Header/Navigation component
│   ├── Hero.tsx             # Hero section component
│   └── ProductCard.tsx      # Product card component
├── lib/
│   └── data.ts              # Product data and utilities
└── public/
    └── assets/              # Images and static assets
```

## Design Specifications

### Colors

- Primary: `#D87D4A` (Orange)
- Primary Light: `#FBAF85`
- Black: `#000000`
- White: `#FFFFFF`
- Gray Dark: `#101010`
- Gray Light: `#F1F1F1`
- Gray Lighter: `#FAFAFA`

### Typography

- Font Family: Manrope
- Font Weights: 400 (Regular), 500 (Medium), 700 (Bold)

### Breakpoints

- Mobile: 375px
- Tablet: 768px
- Desktop: 1440px

## Adding Product Images

Place product images in the `public/assets/` directory following this structure:

```
public/
  assets/
    shared/
      desktop/
        image-category-thumbnail-headphones.png
        image-category-thumbnail-speakers.png
        image-category-thumbnail-earphones.png
    product-[slug]/
      mobile/
      tablet/
      desktop/
```

## Build for Production

```bash
npm run build
npm start
```

## Technologies Used

- [Next.js 14](https://nextjs.org/)
- [React 18](https://react.dev/)
- [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Framer Motion](https://www.framer.com/motion/)

## License

This project is for educational purposes.






