# HeyGen Avatar Chat Application 
live link -https://dating-simulation.vercel.app/ (may work slow have to wait (models are heavy))

A premium, responsive web application featuring glassmorphism design and HeyGen streaming avatar integration. Built with Next.js, TypeScript, and Tailwind CSS.

## Features

- 🎨 **Premium Glassmorphism UI** - Modern frosted glass design with neon purple/violet gradients
- 🤖 **HeyGen Avatar Integration** - Real-time streaming avatars (Sara & Naina)
- 📱 **Fully Responsive** - Optimized for mobile, tablet, and desktop
- ✨ **Smooth Animations** - Elegant transitions and hover effects
- 🎯 **Floating Widget** - Bottom-left floating avatar that expands to fullscreen

## Tech Stack

- **Next.js 14** (App Router)
- **TypeScript**
- **Tailwind CSS**
- **React 18**

## Getting Started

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
├── app/
│   ├── page.tsx          # Home page
│   ├── avatars/
│   │   └── page.tsx      # Avatar selection page
│   ├── talk/
│   │   └── page.tsx      # Conversation page with widget
│   ├── layout.tsx        # Root layout
│   └── globals.css       # Global styles
├── components/
│   ├── GlassCard.tsx     # Reusable glassmorphism card
│   ├── NeonButton.tsx    # Neon gradient button component
│   └── HeygenWidget.tsx  # HeyGen avatar widget wrapper
└── tailwind.config.ts    # Tailwind configuration
```

## Pages

- **/** - Home landing page with hero section
- **/avatars** - Avatar selection grid (Sara & Naina)
- **/talk?avatar=sara** - Conversation screen with streaming avatar
- **/talk?avatar=naina** - Conversation screen with streaming avatar

## Design System

### Colors
- **Neon Purple**: `#7b2ff7`
- **Neon Violet**: `#f107a3`
- **Gradient**: Linear gradient from purple to violet

### Components
- **GlassCard**: Frosted glass container with backdrop blur
- **NeonButton**: Gradient button with glow effects
- **HeygenWidget**: Floating avatar widget with expand/collapse

## HeyGen Integration

The application integrates HeyGen streaming avatars via embed scripts. The widget:
- Appears as a floating circle in the bottom-left corner
- Expands to fullscreen modal on click
- Supports voice conversation (microphone access required)
- Smoothly transitions between minimized and expanded states

## Browser Support

- Chrome/Edge (recommended)
- Firefox
- Safari
- Mobile browsers (iOS Safari, Chrome Mobile)

## License

MIT

