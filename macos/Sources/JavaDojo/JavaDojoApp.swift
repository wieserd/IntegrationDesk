import SwiftUI
import WebKit

@main
struct JavaDojoApp: App {
    var body: some Scene {
        WindowGroup("Java Dojo") {
            WebViewContainer()
                .frame(minWidth: 1024, minHeight: 680)
        }
        .windowStyle(.titleBar)
    }
}

struct WebViewContainer: NSViewRepresentable {
    func makeNSView(context: Context) -> WKWebView {
        let config = WKWebViewConfiguration()
        config.preferences.setValue(true, forKey: "developerExtrasEnabled")

        let webView = WKWebView(frame: .zero, configuration: config)
        webView.setValue(false, forKey: "drawsBackground")

        if let webRoot = resolveWebRoot() {
            let indexURL = webRoot.appendingPathComponent("index.html")
            webView.loadFileURL(indexURL, allowingReadAccessTo: webRoot)
        } else {
            let html = """
            <html><body style="background:#0f1117;color:#e6eaf2;font-family:-apple-system;padding:2rem;">
            <h2>Web assets not found</h2>
            <p>Expected <code>index.html</code> next to the app bundle or in the parent folder.</p>
            </body></html>
            """
            webView.loadHTMLString(html, baseURL: nil)
        }

        return webView
    }

    func updateNSView(_ nsView: WKWebView, context: Context) {}

    private func resolveWebRoot() -> URL? {
        let fm = FileManager.default
        if let resourceURL = Bundle.main.resourceURL?.appendingPathComponent("web"),
           fm.fileExists(atPath: resourceURL.appendingPathComponent("index.html").path) {
            return resourceURL
        }

        let cwd = URL(fileURLWithPath: fm.currentDirectoryPath)
        let candidates = [cwd, cwd.deletingLastPathComponent()]
        for dir in candidates {
            if fm.fileExists(atPath: dir.appendingPathComponent("index.html").path) {
                return dir
            }
        }
        return nil
    }
}
