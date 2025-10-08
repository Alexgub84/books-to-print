# Books to Print

A modern React application for managing books to print, built with Vite, featuring TypeScript, internationalization, routing, and Tailwind CSS.

## Features

- ⚡ **Vite** - Fast development and build tool
- ⚛️ **React 19** - Latest React with new features
- 🔷 **TypeScript** - Type-safe development
- 🎨 **Tailwind CSS** - Utility-first CSS framework
- 🌐 **Internationalization** - Multi-language support with i18next
- 🛣️ **React Router** - Client-side routing
- 📱 **Responsive Design** - Mobile-first approach
- 🖨️ **A4 Print Layout** - Print-ready pages with proper A4 sizing
- 📄 **Print Optimization** - Dashed cutting lines and proper page breaks
- 🔧 **ESLint** - Code linting and formatting
- 🚀 **Hot Module Replacement** - Instant development feedback

## Getting Started

### Prerequisites

- Node.js (version 18 or higher)
- npm or yarn

### Installation

1. Clone or download this template
2. Install dependencies:
   ```bash
   npm install
   ```

### Development

Start the development server:
```bash
npm run dev
```

The application will be available at `http://localhost:5173`

### Building for Production

Build the application:
```bash
npm run build
```

Preview the production build:
```bash
npm run preview
```

### Type Checking

Run TypeScript type checking:
```bash
npm run type-check
```

### Linting

Run ESLint to check code quality:
```bash
npm run lint
```

## Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── Header.tsx      # Navigation header
│   ├── Footer.tsx      # Site footer
│   └── LanguageSwitcher.tsx  # Language selection
├── pages/              # Page components
│   ├── Home.tsx        # Home page
│   ├── AboutUs.tsx     # About page
│   └── OnlyImages.tsx  # A4 print layout page
├── i18n/               # Internationalization
│   ├── index.ts        # i18n configuration
│   └── locales/        # Translation files
│       ├── en.json     # English translations
│       └── he.json     # Hebrew translations
├── types/              # TypeScript type definitions
│   ├── env.d.ts        # Environment variables
│   └── json.d.ts       # JSON module declarations
├── assets/             # Static assets
│   └── only-images/    # Print images folder
├── App.tsx             # Main application component
├── main.tsx            # Application entry point
└── index.css           # Global styles with print media queries
```

## Customization

### Adding New Pages

1. Create a new component in `src/pages/`
2. Add the route in `src/App.tsx`
3. Add navigation links in `src/components/Header.tsx`

### Adding New Languages

1. Create a new translation file in `src/i18n/locales/`
2. Import and add it to the resources in `src/i18n/index.ts`
3. Add language buttons in `src/components/LanguageSwitcher.tsx`

### Styling

The template uses Tailwind CSS. You can:
- Modify `tailwind.config.js` for theme customization
- Add custom styles in `src/index.css`
- Use Tailwind utility classes in components

### Print Layout

The Images page features an A4 print layout:
- **A4 Dimensions**: Each page is exactly 210mm × 297mm
- **2x2 Grid Layout**: Four images per page in a smart grid layout
- **Dynamic Organization**: Images are organized by index, not fixed positions
- **Square Images**: WhatsApp-style square images with borders and shadows
- **Enhanced Shadows**: Large shadow effects around A4 pages for depth
- **Print-Ready**: Optimized CSS for proper printing
- **Dynamic Loading**: Automatically detects and loads images from `src/assets/only-images/` folder
- **No Manual Imports**: Simply add images to the folder and they appear automatically

To add new print images:
1. Place images in `src/assets/only-images/` folder (supports .png, .jpg, .jpeg, .gif, .webp)
2. Images are automatically detected and loaded
3. Use browser print function (Ctrl+P / Cmd+P) to print

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run type-check` - Run TypeScript type checking
- `npm run lint` - Run ESLint

## Technologies Used

- [React](https://reactjs.org/) - UI library
- [TypeScript](https://www.typescriptlang.org/) - Type-safe JavaScript
- [Vite](https://vitejs.dev/) - Build tool
- [Tailwind CSS](https://tailwindcss.com/) - CSS framework
- [React Router](https://reactrouter.com/) - Routing
- [i18next](https://www.i18next.com/) - Internationalization
- [ESLint](https://eslint.org/) - Code linting

## License

This template is open source and available under the [MIT License](LICENSE).
