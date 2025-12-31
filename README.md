# LightLeaks

An online store for refurbished film cameras and photography gallery, built with Next.js, TypeScript, and Tailwind CSS.

## Features

- **Camera Store**: Browse and filter refurbished film cameras by format and brand
- **Product Details**: Detailed product pages with specifications and features
- **Gallery**: Showcase photography with the ability to sell prints
- **Responsive Design**: Mobile-first design that works on all devices
- **Modern UI**: Clean, minimalist design inspired by Dora Goodman Cameras and Vintage Camera Hut

## Tech Stack

- **Next.js 14** - React framework with App Router
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Utility-first CSS framework
- **React** - UI library

## Getting Started

### Prerequisites

- Node.js 18+ and npm/yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

### Build for Production

```bash
npm run build
npm start
```

## Project Structure

```
cameras/
├── app/                    # Next.js app directory
│   ├── about/             # About page
│   ├── contact/           # Contact page
│   ├── gallery/           # Gallery page
│   ├── store/             # Store pages
│   │   ├── [id]/         # Individual camera pages
│   │   └── page.tsx      # Store listing page
│   ├── layout.tsx         # Root layout
│   ├── page.tsx           # Home page
│   └── globals.css        # Global styles
├── components/            # React components
│   ├── Footer.tsx        # Footer component
│   └── Navigation.tsx    # Navigation component
├── data/                  # Data files
│   ├── cameras.ts        # Camera data
│   └── gallery.ts        # Gallery image data
├── types/                 # TypeScript types
│   └── index.ts          # Type definitions
└── public/               # Static assets
```

## Customization

### Adding Cameras

Edit `data/cameras.ts` to add new cameras to the store.

### Adding Gallery Images

Edit `data/gallery.ts` to add new images to the gallery.

### Styling

The project uses Tailwind CSS. Customize colors and styles in `tailwind.config.ts` and `app/globals.css`.

## License

MIT

