# MP4 → MP3 Converter for Windows

A simple, elegant desktop application for batch converting MP4 video files to MP3 audio files.

![MP4 to MP3 Converter](Resource/image.png)

## Features

- 🎵 **Batch Conversion** - Convert multiple MP4 files at once
- 📁 **Folder Selection** - Easy folder browsing and selection
- 📊 **Progress Tracking** - Real-time progress bar and percentage
- 📝 **Conversion Log** - Detailed conversion status for each file
- ✅ **Completion Notification** - Clear visual feedback when done
- 🎨 **Beautiful UI** - Clean, modern macOS-style interface

## Installation

### Prerequisites
- Node.js (v16 or higher)
- npm (comes with Node.js)

### Setup

1. Clone or download this repository
2. Open terminal/command prompt in the project directory
3. Install dependencies:
```bash
npm install
```

## Usage

### Development Mode
Run the application in development mode:
```bash
npm start
```

Or with DevTools open:
```bash
npm run dev
```

### Build for Production
Create a distributable Windows installer:
```bash
npm run build
```

The installer will be created in the `dist/` folder.

## How to Use

1. **Launch the Application**
   - Run `npm start` or open the built executable

2. **Select a Folder**
   - Click "Select Folder" button
   - Choose a folder containing MP4 files
   - The folder path will appear in the dropdown

3. **Start Conversion**
   - Click "Start Conversion" button
   - Watch the progress bar and conversion log
   - Files are converted to MP3 in the same folder

4. **Access Converted Files**
   - MP3 files are saved in the same folder as the original MP4 files
   - Original MP4 files remain unchanged

## Technical Details

### Technology Stack
- **Electron** - Desktop application framework
- **FFmpeg** - Media conversion engine
- **Node.js** - Runtime environment

### Audio Quality
- Format: MP3
- Bitrate: 192 kbps (high quality)
- Extracted from original video audio track

### File Handling
- Input: `.mp4` files
- Output: `.mp3` files (same filename, different extension)
- Location: Same directory as source files

## Project Structure

```
MP4-to-MP3-Converter/
├── main.js           # Electron main process
├── index.html        # Application UI
├── styles.css        # Styling
├── renderer.js       # UI logic and IPC
├── package.json      # Dependencies and scripts
├── DOC/
│   └── PRD.md       # Product Requirements Document
├── Resource/
│   └── image.png    # UI mockup/screenshot
└── README.md        # This file
```

## Troubleshooting

### FFmpeg Issues
If conversion fails, ensure FFmpeg is properly installed:
- The app includes FFmpeg automatically via `@ffmpeg-installer/ffmpeg`
- No manual FFmpeg installation required

### No MP4 Files Found
- Ensure the selected folder contains `.mp4` files
- Check file extensions (must be `.mp4`, case-insensitive)

### Permission Errors
- Ensure you have write permissions in the selected folder
- Try selecting a different folder

## License

MIT License - Feel free to use and modify as needed.

## Contributing

Contributions are welcome! Please feel free to submit issues or pull requests.
