import SwiftUI
import WebKit

@main
struct BOCDemoApp: App {
    @State private var goldHeader = true
    @State private var unlocked = false
    @Environment(\.scenePhase) private var scenePhase
    var body: some Scene {
        WindowGroup {
            Group {
                if unlocked {
                    OfflineBankView(onHomeAppearance: { goldHeader = $0 }, onLock: { unlocked = false })
                        .ignoresSafeArea()
                        .preferredColorScheme(goldHeader ? .dark : .light)
                } else {
                    LocalLoginView(onUnlock: { unlocked = true })
                }
            }
            .onChange(of: scenePhase) { phase in
                if phase == .background { unlocked = false }
            }
        }
    }
}

struct OfflineBankView: UIViewRepresentable {
    let onHomeAppearance: (Bool) -> Void
    let onLock: () -> Void
    func makeCoordinator() -> Coordinator { Coordinator(onHomeAppearance: onHomeAppearance, onLock: onLock) }

    func makeUIView(context: Context) -> WKWebView {
        let configuration = WKWebViewConfiguration()
        configuration.websiteDataStore = .default()
        configuration.userContentController.add(context.coordinator, name: "homeAppearance")
        configuration.userContentController.add(context.coordinator, name: "localLock")
        let view = WKWebView(frame: .zero, configuration: configuration)
        view.navigationDelegate = context.coordinator
        view.isOpaque = false
        view.backgroundColor = UIColor(red: 0.965, green: 0.965, blue: 0.973, alpha: 1)
        view.scrollView.contentInsetAdjustmentBehavior = .never
        view.scrollView.bounces = false
        view.allowsLinkPreview = false
        if let file = Bundle.main.url(forResource: "index", withExtension: "html", subdirectory: "Web") {
            view.loadFileURL(file, allowingReadAccessTo: file.deletingLastPathComponent())
        } else {
            view.loadHTMLString("<meta name='viewport' content='width=device-width'><p>离线页面加载失败，请重新安装演示包。</p>", baseURL: nil)
        }
        return view
    }

    func updateUIView(_ view: WKWebView, context: Context) {}

    static func dismantleUIView(_ view: WKWebView, coordinator: Coordinator) {
        view.configuration.userContentController.removeScriptMessageHandler(forName: "homeAppearance")
        view.configuration.userContentController.removeScriptMessageHandler(forName: "localLock")
    }

    final class Coordinator: NSObject, WKNavigationDelegate, WKScriptMessageHandler {
        let onHomeAppearance: (Bool) -> Void
        let onLock: () -> Void
        init(onHomeAppearance: @escaping (Bool) -> Void, onLock: @escaping () -> Void) {
            self.onLock = onLock
            self.onHomeAppearance = onHomeAppearance
        }
        func userContentController(_ userContentController: WKUserContentController,
                                   didReceive message: WKScriptMessage) {
            if message.name == "localLock" { onLock(); return }
            guard message.name == "homeAppearance", let gold = message.body as? Bool else { return }
            onHomeAppearance(gold)
        }
        func webView(_ webView: WKWebView, decidePolicyFor action: WKNavigationAction,
                     decisionHandler: @escaping (WKNavigationActionPolicy) -> Void) {
            // Only bundled offline pages are allowed; authentication uses LocalAuthentication.
            let scheme = action.request.url?.scheme
            decisionHandler(scheme == "file" || scheme == "about" ? .allow : .cancel)
        }
    }
}
