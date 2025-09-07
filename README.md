# Desktop Widget - Tauri Demo

A minimal desktop widget built with Tauri, React, and TypeScript. Features a frameless, transparent window with a live-updating clock and system tray integration.

## Features

- **Frameless Window**: 300x120 transparent window that stays always on top
- **Live Clock**: Updates every second with current time and date
- **System Tray**: Right-click tray icon for Show/Hide/Quit options
- **Draggable**: Click and drag anywhere on the widget to move it
- **Modern UI**: Rounded card design with backdrop blur and shadows

## Prerequisites

### For macOS:

1. **Xcode Command Line Tools**:

   ```bash
   xcode-select --install
   ```

2. **Rust** (if not already installed):

   ```bash
   curl --proto '=https' --tlsv1.2 -sSf https://sh.rustup.rs | sh
   source ~/.cargo/env
   ```

3. **Node.js** (v16 or later):
   - Download from [nodejs.org](https://nodejs.org/) or use a version manager like `nvm`

### For Windows:

1. **Microsoft Visual Studio C++ Build Tools**:

   - Download from [Visual Studio](https://visualstudio.microsoft.com/visual-cpp-build-tools/)
   - Install "C++ build tools" workload

2. **Rust** (if not already installed):

   - Download from [rustup.rs](https://rustup.rs/)
   - Or use: `winget install Rustlang.Rustup`

3. **Node.js** (v16 or later):
   - Download from [nodejs.org](https://nodejs.org/) or use `winget install OpenJS.NodeJS`

## Development

1. **Install dependencies**:

   ```bash
   npm install
   ```

2. **Start development server**:
   ```bash
   npm run tauri dev
   ```

## Building for Production

### macOS:

```bash
npm run tauri build
```

The built app will be in `src-tauri/target/release/bundle/macos/`

### Windows:

```bash
npm run tauri build
```

The built app will be in `src-tauri/target/release/bundle/msi/`

## Usage

1. **Launch the app**: The widget starts hidden
2. **Show widget**: Right-click the system tray icon and select "Show Widget"
3. **Move widget**: Click and drag anywhere on the widget background
4. **Hide widget**: Right-click tray icon and select "Hide Widget" or click the tray icon
5. **Quit**: Right-click tray icon and select "Quit"

## Project Structure

```
├── src/                    # React frontend
│   ├── App.tsx            # Main widget component
│   ├── App.css            # TailwindCSS styles
│   └── main.tsx           # React entry point
├── src-tauri/             # Rust backend
│   ├── src/
│   │   ├── main.rs        # Entry point
│   │   └── lib.rs         # App logic with system tray
│   ├── tauri.conf.json    # Tauri configuration
│   └── Cargo.toml         # Rust dependencies
└── README.md              # This file
```

## Customization

- **Window size**: Modify `width` and `height` in `src-tauri/tauri.conf.json`
- **Clock format**: Edit the `formatTime` and `formatDate` functions in `src/App.tsx`
- **Styling**: Update TailwindCSS classes in `src/App.tsx`
- **Tray menu**: Modify the system tray menu in `src-tauri/src/lib.rs`

## Troubleshooting

### Common Issues:

1. **Rust not found**: Make sure Rust is installed and in your PATH
2. **Build tools missing**: Install the required build tools for your platform
3. **Node modules issues**: Try deleting `node_modules` and running `npm install` again
4. **Tauri dev fails**: Ensure all prerequisites are installed and try `cargo clean` in `src-tauri/`

### Getting Help:

- [Tauri Documentation](https://tauri.app/)
- [Tauri Discord](https://discord.gg/tauri)
- [GitHub Issues](https://github.com/tauri-apps/tauri/issues)
