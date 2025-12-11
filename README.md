# 🎵 Play Music & Browse Music Info

A comprehensive web-based music exploration service that seamlessly integrates music playback with detailed metadata browsing. Search for tracks or albums by artist name, enjoy official music videos through YouTube, and explore in-depth information including metadata, lyrics, and Wikipedia articles—all in one unified interface.

> **음악 재생과 정보 탐색을 동시에 제공하는 웹 기반 음악 정보 서비스**  
> 아티스트명과 트랙/앨범명으로 검색하여 YouTube 공식 음원 영상을 재생하고, 메타데이터, 가사, 위키피디아 문서 등 풍부한 정보를 한 화면에서 확인할 수 있습니다.

---

## ✨ Key Features

### 🎧 Track Search
- **YouTube Integration**: Automatically searches and plays official music videos or "provided to YouTube" content
- **Comprehensive Metadata**: Displays detailed track information via MusicBrainz API
  - Recording details (artist, release date, duration, genres)
  - Personnel information (performers, instruments, roles)
  - Label and publisher information
  - Recording location and dates
  - Original work details (composers, lyricists)
- **Lyrics Display**: Real-time lyrics fetching using lyrics.ovh API
- **Video Description**: Shows YouTube video descriptions alongside playback

### 💿 Album Search
- **Album Playlists**: Searches and embeds YouTube playlists for complete albums
- **Track Listings**: Displays full tracklist with durations from embedded playlists
- **Album Metadata**: Comprehensive album information from MusicBrainz
  - Release dates, labels, formats
  - Artist credits and genres
  - Complete track details for each song
- **Wikipedia Integration**: Fetches and displays relevant Wikipedia articles about the album
  - Utilizes Wikidata API to find article URLs
  - Renders article content using MediaWiki Action API

### 🎨 User Experience
- **Responsive Design**: Fully responsive layout adapting to desktop, tablet, and mobile devices
- **Accessibility Features**:
  - Adjustable text size (±5% increments)
  - Customizable view height slider (400px - 2000px)
  - High contrast dark theme with optimized readability
  - Custom scrollbar styling
- **Modern UI**: Clean, professional interface with intuitive navigation
- **Multi-page Architecture**: Separate pages for track search, album search, usage guide, and about section

---

## 🛠️ Tech Stack

### Backend
- **Node.js** - JavaScript runtime environment
- **Express.js** - Web application framework
- **Request** - HTTP request library for API calls

### Frontend
- **HTML5** - Semantic markup
- **CSS3** - Modern styling with Flexbox, media queries, and custom properties
- **JavaScript (ES6+)** - Vanilla JS with XMLHttpRequest for API communication
- **jQuery** - DOM manipulation and AJAX utilities

### APIs & Services
- **YouTube Data API v3** - Video search, playlist retrieval, video details
- **MusicBrainz API** - Comprehensive music metadata database
  - Artist search and details
  - Recording (track) information
  - Release and release-group data
  - Work (composition) details
- **Wikidata API** - Entity data for finding Wikipedia articles
- **MediaWiki Action API** - Wikipedia article content extraction
- **lyrics.ovh API** - Song lyrics retrieval

---

## 📦 Installation

### Prerequisites
- **Node.js** (v12.0.0 or higher)
- **npm** (Node Package Manager)

### Setup

1. **Clone the repository**
   ```bash
   git clone https://github.com/bluespaine/play-music-browse-info.git
   cd play-music-browse-info
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   
   Create a `.env` file in the root directory and add your YouTube API key:
   ```
   YOUTUBE_API_KEY=your_youtube_api_key_here
   ```
   
   To get a YouTube API key:
   - Visit [Google Cloud Console](https://console.cloud.google.com/)
   - Create a new project or select an existing one
   - Enable YouTube Data API v3
   - Create credentials (API Key)

4. **Start the server**
   ```bash
   node server.js
   ```

5. **Access the application**
   ```
   Open your browser and navigate to:
   http://localhost:3000/front_page.html
   ```

---

## 🚀 Usage

### Searching for Tracks

1. Navigate to the **"Search Track"** page
2. Enter the **artist name** (e.g., "The Beatles")
3. Enter the **track title** (e.g., "Yesterday")
4. Click **"Search"**
5. The page will display:
   - YouTube official music video (embedded player)
   - Video description and duration
   - Detailed track metadata from MusicBrainz
   - Complete lyrics

**Tips:**
- Use official names (avoid nicknames or abbreviations)
- Search in English for best results (MusicBrainz has limited Korean music data)
- Try different variations if results are inaccurate (e.g., with/without articles like "The")

### Searching for Albums

1. Navigate to the **"Search Album"** page
2. Enter the **artist name** (e.g., "Pink Floyd")
3. Enter the **album title** (e.g., "The Dark Side of the Moon")
4. Click **"Search"**
5. The page will display:
   - YouTube album playlist (embedded player)
   - Complete tracklist with titles and durations
   - Album metadata from MusicBrainz
   - Wikipedia article about the album

---

## 📁 Project Structure

```
play-music-browse-info/
├── server.js                 # Express server with API proxy endpoints
├── package.json              # Project dependencies and metadata
├── package-lock.json         # Dependency lock file
├── .gitignore               # Git ignore rules
├── .env                     # Environment variables (not tracked in Git)
├── README.md                # Project documentation (this file)
└── public/                  # Static frontend files
    ├── front_page.html      # Usage instructions and landing page
    ├── track_page.html      # Track search interface
    ├── album_page.html      # Album search interface
    ├── info_page.html       # About page with project information
    └── img/
        └── no_signal.gif    # Placeholder image for video player
```

---

## 🌐 API Integration & CORS Handling

This application implements a **server-side proxy pattern** to handle Cross-Origin Resource Sharing (CORS) restrictions. All API requests from the frontend are routed through the Express server, which acts as an intermediary:

- **Client** → **Express Server** → **External API** → **Express Server** → **Client**

This architecture ensures:
- ✅ Bypasses CORS restrictions
- ✅ Protects API keys from client-side exposure
- ✅ Centralizes API request handling and error management
- ✅ Enables request/response transformation when needed

---

## ♿ Accessibility & Responsive Design

### Accessibility Features
- **Adjustable Typography**: Dynamic text size controls for improved readability
- **Flexible Layout**: Resizable content sections to accommodate different viewing preferences
- **High Contrast Theme**: Dark background with white text for reduced eye strain
- **Semantic HTML**: Proper heading hierarchy and semantic elements

### Responsive Breakpoints
- **Desktop**: Full three-column layout (> 900px)
- **Mobile**: Stacked single-column layout (≤ 900px)
- **Adaptive Components**: Fluid width adjustments and automatic reflow

---

## 🔑 API Keys

**Important**: This project uses environment variables to securely manage API keys.

- YouTube API keys are loaded from the `.env` file
- The `.env` file is excluded from version control via `.gitignore`
- See the Setup section above for instructions on obtaining and configuring your API key

---

## 🎓 Educational Context

This project was developed as a web development learning project.

**Objectives Achieved:**
- ✅ Full-stack web development with Node.js and Express
- ✅ Multiple API integration and data aggregation
- ✅ Responsive and accessible UI/UX design
- ✅ Client-server architecture and CORS handling
- ✅ Asynchronous JavaScript and AJAX patterns

---

## 👨‍💻 Author

**Jeong Harib (정하립)**

📧 **Contact**: jeonghalib@gmail.com

---

## 📜 License & Copyright

Copyright © 2024 Jeong Harib, Republic of Korea

This project is intended for educational and portfolio purposes.

---

## 🙏 Acknowledgments

- **MusicBrainz** - Open music encyclopedia for comprehensive metadata
- **YouTube Data API** - Video content and playback functionality
- **lyrics.ovh** - Song lyrics database
- **Wikipedia/Wikidata** - Free knowledge base for album information

---

## 🔮 Future Enhancements

Potential improvements for future versions:

- [ ] User authentication and personalized playlists
- [ ] Search history and favorites
- [ ] Multiple language support (Korean, Japanese, etc.)
- [ ] Enhanced error handling and user feedback
- [ ] Album artwork display
- [ ] Artist biography information
- [ ] Spotify/Apple Music integration
- [ ] Progressive Web App (PWA) capabilities

---

## 📸 Screenshots


**Recommended test searches:**
- **Track**: Artist: "The Beatles" | Track: "Yesterday"
- **Album**: Artist: "Pink Floyd" | Album: "The Dark Side of the Moon"

---

**Built with ❤️ by a music enthusiast**

