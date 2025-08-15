# TV Themed Promotional Website

A modern, retro TV-themed promotional website featuring a unique carousel interface and immersive user experience.

## 🎵 About

This project is a promotional website designed with a nostalgic TV aesthetic. The design features a vintage television interface with smooth carousel animations, YouTube video integration, and a modern responsive layout.

**Original Design Inspiration**: [jid.world](https://www.jid.world/)

## 📸 Screenshots & Demo

### Desktop View
![Desktop Screenshot](public/screen1.png)

### Mobile View  
![Desktop Screenshot](public/screen2.png)

### Demo Video
https://github.com/devpayoub/TV-Themed-Promotional/public/vd.webm

*Watch the full demo to see the TV-themed interface in action with smooth carousel animations and loading states.*

## ✨ Features

### 🖥️ TV-Themed Interface
- **Retro TV Design**: Vintage television aesthetic with rounded corners and classic styling
- **Carousel Navigation**: Smooth slide animations between content
- **Loading Animations**: Custom `loadtv.gif` loading states for immersive experience

### 🎬 Video Integration
- **YouTube Embed**: Direct YouTube video integration for videos
- **Responsive Video Player**: Adaptive sizing for mobile and desktop
- **Navigation Controls**: Previous/Next buttons and pagination dots

### 🎵 Music Platforms
- **Multi-Platform Links**: Apple Music, Spotify, SoundCloud, Amazon Music, Deezer, Tidal
- **Responsive Design**: Optimized for all screen sizes
- **Hover Effects**: Interactive button animations

### 🛍️ Shop Integration
- **Product Grid**: Merchandise display
- **Hero Video**: Background video showcasing content
- **Brand Divider**: Overlapping design elements

### 📱 Mobile Responsive
- **Adaptive Layout**: Optimized for mobile, tablet, and desktop
- **Touch Navigation**: Swipe-friendly carousel controls
- **Responsive Typography**: VCR OSD Mono font scaling

## 🚀 Tech Stack

- **Frontend**: React 18 + TypeScript
- **Styling**: Tailwind CSS
- **Build Tool**: Vite
- **Routing**: React Router DOM
- **Icons**: Lucide React
- **Font**: VCR OSD Mono (Custom)

## 📦 Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd jid
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Open in browser**
   ```
   http://localhost:8080
   ```

## 🎯 Project Structure

```
jid/
├── client/
│   ├── components/          # Reusable UI components
│   │   ├── YTVideo.tsx     # YouTube video carousel
│   │   ├── MusicPlatforms.tsx # Music platform links
│   │   ├── Navbar.tsx      # Navigation header
│   │   └── ...
│   ├── pages/              # Page components
│   │   ├── Index.tsx       # Main carousel page
│   │   ├── Video.tsx       # Video showcase
│   │   ├── Music.tsx       # Music platforms
│   │   ├── Shop.tsx        # Merchandise
│   │   └── Tours.tsx       # Tour information
│   ├── data/               # Static data
│   │   └── menuItems.js    # Navigation menu items
│   └── global.css          # Global styles and fonts
├── public/                 # Static assets
│   ├── loadtv.gif          # Loading animation
│   ├── back.avif           # Background image
│   └── VCR_OSD_MONO_1.001.ttf # Custom font
├── vite.config.ts          # Vite configuration
├── tailwind.config.ts      # Tailwind CSS configuration
└── package.json            # Dependencies and scripts
```

## 🎨 Design Features

### Carousel System
- **Smooth Animations**: CSS transitions for slide effects
- **Navigation Arrows**: Positioned relative to content
- **Pagination Dots**: Visual indicators for current slide
- **Responsive Sizing**: Adaptive dimensions for different screens

# 🎵 Content Management

### Adding New Videos
Edit `client/pages/Video.tsx`:
```javascript
const carouselItems = [
  {
    id: 1,
    image: "https://www.youtube.com/watch?v=VIDEO_ID",
    title: "Video Title",
    action: "WATCH"
  }
  // Add more videos...
];
```

### Music Platforms
Edit `client/pages/Music.tsx`:
```javascript
const musicPlatforms = [
  { name: "APPLE MUSIC", url: "https://music.apple.com/album/..." },
  { name: "SPOTIFY", url: "https://open.spotify.com/album/..." }
  // Add more platforms...
];
```

## 🎨 Customization

### Colors & Theme
- Edit `client/global.css` for color variables
- Modify `tailwind.config.ts` for theme customization
- Update CSS custom properties for TV aesthetic

### Fonts
- Replace `VCR_OSD_MONO_1.001.ttf` with custom fonts
- Update font-family declarations in `global.css`
- Modify `tailwind.config.ts` font families

### Animations
- Customize carousel transitions in component CSS
- Modify loading animation timing in `useEffect` hooks
- Adjust hover effects and interactions

## 🚀 Deployment

### Build for Production
```bash
npm run build
```

## 📱 Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 🎵 Credits

- **Original Design**: [jid.world](https://www.jid.world/)
- **Artist**: JID

---

