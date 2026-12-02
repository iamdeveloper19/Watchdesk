# Watchdesk — YouTube Video Drawer Organizer 🗄️

A clean, desk-drawer themed web application to save, prioritize, and organize YouTube videos into dedicated compartments (such as **Claude**, **ChatGPT**, **AI Agents**, **Web Development**, or any custom drawer you create).

---

## ✨ Features

### 🗄️ Compartment Drawers & Collections
- **Visual Desk Drawer Cabinet**: Organize your watch queue into numbered compartments with color-coded accent bars and video/pending counts.
- **Full Drawer Management**: Add new drawers, rename/reconfigure existing ones, assign categories and accent colors, or delete drawers.
- **Collections Sidebar**: Group drawers into collections (e.g., `AI & tools`, `Development`, `Design`, `Personal learning`) with full add, rename, color-tag, and delete support.

### 🎯 Priority & Status Filtering
- **Watch Priorities**: Tag videos as **HIGH**, **MED**, or **LOW** priority, with urgent videos sorted to the top automatically.
- **Status Views & Filters**: Filter inside any drawer by **All videos**, **Pending**, or **Completed**, complete with confetti and subtle Web Audio feedback when marking items done.
- **All Videos Catalog**: View, search, and filter all saved videos across every drawer by status, drawer, priority, or sort order (`Priority`, `Newest`, `Oldest`, `Title`).
- **Watch History Archive**: Track completed videos with completion dates, study note previews, summary metrics, and one-click **Watch again** re-queuing.

### 📺 Built-in Player & 1-Click Save from YouTube
- **Smart YouTube URL Parser**: Paste any YouTube URL (`youtube.com/watch`, `youtu.be`, `/shorts/`, `/embed/`, or a raw 11-character ID) to auto-fetch thumbnails, titles, and channel names.
- **Cinema Watch Modal & Study Notes**: Play videos directly inside the app alongside a persistent **Study Notes** scratchpad.
- **1-Click Save from YouTube**:
  - **Bookmarklet**: Drag the `Save to Watchdesk` button from the sidebar directly to your browser's bookmarks bar.
  - **Chrome / Edge Extension**: Load the included `extension/` folder to save any active YouTube tab in one click.

### 🌓 Theme & Local Persistence
- **Light & Dark Mode**: Switch seamlessly between the warm cream desk aesthetic and dark mode.
- **LocalStorage Persistence**: All drawers, collections, videos, notes, and theme preferences persist automatically in your browser.

---

## 🛠️ Tech Stack

- **Framework**: React 19 + TypeScript
- **Build Tool**: Vite 8
- **Styling**: Tailwind CSS 3 (`class`-based dark mode)
- **Icons & Effects**: `lucide-react`, `canvas-confetti`, Web Audio API (`sound.ts`)

---

## 📁 Project Structure

```text
YT sorting/
├── extension/                    # Optional Chrome/Edge 1-click "Save to Watchdesk" extension
│   ├── manifest.json             # Manifest V3 extension configuration
│   ├── popup.html                # Extension popup UI
│   └── popup.js                  # Detects active YouTube tab and opens Watchdesk pre-filled
├── public/                       # Static public assets (favicon, icons)
├── src/
│   ├── components/
│   │   ├── WatchdeskSidebar.tsx      # Left navigation (My drawers, All videos, History, Collections, Theme)
│   │   ├── WatchdeskHeader.tsx       # Library hero banner, global search, and "+ New drawer" button
│   │   ├── WatchdeskCabinet.tsx      # Desk cabinet grid displaying numbered compartment drawers
│   │   ├── WatchdeskDrawerDetail.tsx # Open drawer view with Pending/Completed filters and video queue
│   │   ├── WatchdeskAllVideos.tsx    # Cross-drawer catalog with multi-filter and sort controls
│   │   ├── WatchdeskHistory.tsx      # Completed videos archive with stats and re-watch actions
│   │   ├── VideoModal.tsx            # Add/edit video modal with YouTube link parser & oEmbed lookup
│   │   ├── DrawerModal.tsx           # Create, rename, and customize compartment drawers
│   │   ├── CollectionModal.tsx       # Create, rename, and delete sidebar collections
│   │   ├── WatchModal.tsx            # Embedded YouTube player modal with persistent study notes
│   │   ├── YouTubeShareModal.tsx     # Instructions & draggable 1-click YouTube bookmarklet
│   │   └── YoutubeIcon.tsx           # Custom YouTube SVG icon component
│   ├── types/
│   │   └── index.ts                  # TypeScript interfaces (Compartment, Collection, VideoItem, filters)
│   ├── utils/
│   │   ├── storage.ts                # LocalStorage read/write helpers & default sample compartments
│   │   ├── youtube.ts                # YouTube ID extractor, thumbnail/embed URLs, and oEmbed metadata
│   │   └── sound.ts                  # Web Audio API synthesized drawer slide, click, and completion chimes
│   ├── App.tsx                       # Root application state, routing views, and URL query handling
│   ├── main.tsx                      # React DOM entry point
│   └── index.css                     # Tailwind CSS setup and cabinet/drawer styling
├── .gitignore                    # Excludes node_modules, dist, logs, and editor files
├── index.html                    # HTML entry point & Google Fonts
├── package.json                  # Dependencies and npm scripts
├── tailwind.config.js            # Tailwind configuration (dark mode & custom desk colors)
└── vite.config.ts                # Vite configuration
```

---

## 🚀 Getting Started

### 1. Run Locally

```bash
# Install dependencies
npm install

# Start the development server
npm run dev
```

Open **`http://localhost:5173/`** in your browser.

### 2. Build for Production

```bash
npm run build
```

This type-checks with TypeScript (`tsc -b`) and outputs the static bundle into `dist/`, which you can preview locally with `npm run preview` or deploy to Vercel / Netlify.

### 3. Install the Optional Chrome/Edge Extension

1. Open `chrome://extensions` (or `edge://extensions`).
2. Enable **Developer mode** in the top-right corner.
3. Click **Load unpacked** and select the `extension/` folder.
4. While watching any YouTube video, click the extension icon to send it straight into Watchdesk.
