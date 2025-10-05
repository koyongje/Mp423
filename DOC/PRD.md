# MP4 to MP3 Converter - Product Requirements Document

## Overview
A Windows desktop application that converts MP4 video files to MP3 audio files with a simple, user-friendly interface.

## Features

### 1. Folder Selection
- **Select Folder Button**: Allows users to browse and select a folder containing MP4 files
- **Folder Display**: Shows the currently selected folder path
- **Dropdown**: Provides quick access to recent folders

### 2. Batch Conversion
- **Start Conversion Button**: Initiates the conversion process for all MP4 files in selected folder
- **Auto-Discovery**: Automatically finds all MP4 files in the selected folder
- **Sequential Processing**: Converts files one by one

### 3. Progress Tracking
- **Progress Bar**: Visual indicator showing overall conversion progress (0-100%)
- **Current File Display**: Shows which file is currently being converted
- **Percentage Display**: Numeric percentage indicator

### 4. Conversion Log
- **File Discovery Log**: Shows count of MP4 files found
- **Conversion Status**: Real-time updates for each file being converted
- **Completion Status**: Individual file completion markers (’ Done)
- **Scrollable Area**: Log area to view all conversion activities

### 5. Completion Notification
- **Success Indicator**: Green checkmark with "Conversion Complete!" message
- **Visual Feedback**: Clear indication when all files are processed

## Technical Requirements

### Platform
- Windows desktop application
- Cross-platform compatible (Windows, macOS, Linux)

### Technology Stack
- **Frontend**: Electron + React (for native desktop experience)
- **Conversion Engine**: FFmpeg (industry-standard media conversion)
- **UI Framework**: Modern UI components with macOS-style design

### File Handling
- Input: MP4 video files
- Output: MP3 audio files (saved in same directory as source)
- Audio Quality: High-quality audio extraction (default 192kbps)

## UI/UX Design

### Layout
- Clean, minimalist interface
- macOS-style window chrome (traffic light buttons)
- Responsive design with proper spacing
- Clear visual hierarchy

### Color Scheme
- Primary Action: Blue (#007AFF)
- Success: Green (#34C759)
- Background: Light gray (#F5F5F5)
- Text: Dark gray (#1D1D1F)

### Interactions
- Folder selection via native file browser
- One-click conversion start
- Real-time progress updates
- Non-blocking UI during conversion

## User Workflow

1. Launch application
2. Click "Select Folder" to choose folder containing MP4 files
3. Application scans folder and displays MP4 file count
4. Click "Start Conversion" to begin batch conversion
5. Monitor progress via progress bar and log
6. Receive completion notification when done
7. Access converted MP3 files in the original folder

## Success Criteria
-  Successfully converts all MP4 files to MP3
-  Maintains high audio quality
-  Provides clear progress feedback
-  Handles errors gracefully
-  Intuitive, easy-to-use interface
