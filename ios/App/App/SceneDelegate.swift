import UIKit
import Capacitor

class SceneDelegate: UIResponder, UIWindowSceneDelegate {
    var window: UIWindow?

    func scene(
        _ scene: UIScene,
        willConnectTo session: UISceneSession,
        options connectionOptions: UIScene.ConnectionOptions
    ) {
        guard let windowScene = scene as? UIWindowScene else { return }

        let rootVC = MainViewController()
        let appWindow = UIWindow(windowScene: windowScene)
        appWindow.backgroundColor = UIColor(
            red: 15.0 / 255.0,
            green: 23.0 / 255.0,
            blue: 42.0 / 255.0,
            alpha: 1.0
        )
        appWindow.rootViewController = rootVC
        appWindow.makeKeyAndVisible()
        self.window = appWindow

        SceneDelegateProxy.shared.scene(scene, willConnectTo: session, options: connectionOptions)

        if !connectionOptions.urlContexts.isEmpty {
            handleIncomingGPXContexts(connectionOptions.urlContexts)
        }
    }

    func scene(_ scene: UIScene, openURLContexts URLContexts: Set<UIOpenURLContext>) {
        SceneDelegateProxy.shared.scene(scene, openURLContexts: URLContexts)
        handleIncomingGPXContexts(URLContexts)
    }

    func scene(_ scene: UIScene, continue userActivity: NSUserActivity) {
        SceneDelegateProxy.shared.scene(scene, continue: userActivity)
    }

    private func handleIncomingGPXContexts(_ contexts: Set<UIOpenURLContext>) {
        for context in contexts {
            let url = context.url
            guard url.isFileURL, url.pathExtension.lowercased() == "gpx" else { continue }

            let accessing = url.startAccessingSecurityScopedResource()
            defer {
                if accessing {
                    url.stopAccessingSecurityScopedResource()
                }
            }

            if let gpxText = try? String(contentsOf: url, encoding: .utf8),
               let mainVC = window?.rootViewController as? MainViewController {
                mainVC.dispatchCustomEvent(
                    name: "osmNativeOpenGPX",
                    detail: [
                        "filename": url.lastPathComponent,
                        "content": gpxText
                    ]
                )
            }
        }
    }
}
