# Architecture

Integration Desk is built as a lightweight, zero-dependency offline web app wrapped in a native macOS `WKWebView` bundle.

```
├── index.html                  # App shell & tabs
├── styles.css                  # True black/dark UI theme
├── data/
│   └── integration-data.js     # Offline references, recipes, troubleshooting & checklist
├── js/
│   └── integration-app.js      # Search, Payload Lab, OpenAPI Explorer, Notes & persistence
├── assets/
│   ├── header.jpg              # README banner
│   └── app-icon.png            # Source icon for AppIcon.icns
└── macos/
    └── Integration Desk.app    # Packaged macOS WKWebView app
```

- **State persistence:** Stored locally in `localStorage` under `integration_desk_state_v1`.
- **No external runtime dependencies:** Uses native browser APIs (`JSON`, `DOMParser`, `document.evaluate` XPath 1.0, `FileReader`, `Blob`).

[← Back to Overview](../readme.md)
