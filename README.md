# Assignment - 021Trade

A Next.js application implementing two main tasks: a Marketwatch component with custom drag-and-drop functionality and a pixel-perfect UI design implementation.

## Features

### Task 1: Marketwatch
- Interactive stock market watchlist with real-time-like data
- Custom drag-and-drop reordering functionality (built from scratch, no external libraries)
- Responsive table design with hover effects
- Color-coded price changes (green for gains, red for losses)
- Formatted numbers and volumes for better readability

### Task 2: UI Design
- Pixel-perfect UI design implementation
- Responsive layout that works on all device sizes
- Modern typography with bold, impactful text
- Decorative geometric elements (squares, diamonds, circles)
- Clean, minimalist design with strategic color accents
- Large-scale number display with activity list

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Build Tool**: Next.js built-in bundler

## Setup Instructions

### Prerequisites

- Node.js 18.x or higher
- npm, yarn, or pnpm package manager

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd assignment-021trade
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   # or
   pnpm install
   ```

3. **Run the development server**
   ```bash
   npm run dev
   # or
   yarn dev
   # or
   pnpm dev
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

### Build for Production

```bash
npm run build
npm start
```

## Project Structure

```
assignment-021trade/
├── app/
│   ├── layout.tsx          # Root layout component
│   ├── page.tsx            # Home page with navigation
│   ├── globals.css         # Global styles
│   ├── marketwatch/
│   │   └── page.tsx        # Marketwatch page route
│   └── ui-design/
│       └── page.tsx        # UI Design page route
├── components/
│   └── Marketwatch.tsx     # Marketwatch component with drag-and-drop
├── package.json
├── tsconfig.json
├── tailwind.config.ts
└── README.md
```

## Implementation Details

### Custom Drag-and-Drop (Task 1)

The drag-and-drop functionality is implemented entirely from scratch using:
- React hooks (`useState`, `useRef`, `useEffect`)
- Native mouse events (`mousedown`, `mousemove`, `mouseup`)
- DOM manipulation to detect hover targets
- Array manipulation to reorder items

**Key Features:**
- Visual feedback during dragging (opacity change, highlight)
- Smooth insertion indicators
- Prevents text selection during drag
- Works seamlessly with table rows

### UI Design (Task 2)

The UI design page showcases:
- Pixel-perfect recreation of the design mockup
- Large typography with bold, uppercase text
- Decorative geometric shapes (squares, diamonds, blurred circles)
- Strategic color placement (blue, pink, red, yellow accents)
- Responsive scaling for different screen sizes
- Clean, minimalist layout with precise positioning

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Development

The project uses:
- **TypeScript** for type safety
- **Tailwind CSS** for utility-first styling
- **Next.js App Router** for modern React patterns
- **ESLint** for code quality

## Notes

- All drag-and-drop functionality is custom-built without external libraries
- The UI is fully responsive and works on mobile, tablet, and desktop
- Dark mode is supported through Tailwind's dark mode classes
- The project follows Next.js 14 best practices

## License

This project is created for assignment purposes.

