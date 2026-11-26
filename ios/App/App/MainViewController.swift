import UIKit
import AVFoundation
import CoreLocation
import WebKit
import Capacitor

/// Trình giữ tham chiếu yếu cho WKScriptMessageHandler để tránh retain cycle với WKUserContentController.
private final class WeakScriptMessageHandler: NSObject, WKScriptMessageHandler {
    private weak var delegate: WKScriptMessageHandler?

    init(_ delegate: WKScriptMessageHandler) {
        self.delegate = delegate
        super.init()
    }

    func userContentController(
        _ userContentController: WKUserContentController,
        didReceive message: WKScriptMessage
    ) {
        delegate?.userContentController(userContentController, didReceive: message)
    }
}

@objc(MainViewController)
class MainViewController: CAPBridgeViewController {

    private static let messageHandlerName = "osmNative"
    private static let darkThemeColor = UIColor(
        red: 15.0 / 255.0,
        green: 23.0 / 255.0,
        blue: 42.0 / 255.0,
        alpha: 1.0
    )

    private let locationManager = CLLocationManager()
    private let speechSynthesizer = AVSpeechSynthesizer()
    private var isBackgroundTrackingEnabled = false
    private var isMessageHandlerRegistered = false

    override open var preferredStatusBarStyle: UIStatusBarStyle {
        return .lightContent
    }

    deinit {
        if isMessageHandlerRegistered {
            webView?.configuration.userContentController.removeScriptMessageHandler(
                forName: Self.messageHandlerName
            )
        }
        locationManager.stopUpdatingLocation()
        locationManager.delegate = nil
        speechSynthesizer.stopSpeaking(at: .immediate)
        DispatchQueue.main.async {
            UIApplication.shared.isIdleTimerDisabled = false
        }
    }

    override open func capacitorDidLoad() {
        super.capacitorDidLoad()

        setStatusBarStyle(.lightContent)
        configureAppearance()
        configureWebView()
        configureLocationManager()
    }

    private func configureAppearance() {
        view.backgroundColor = Self.darkThemeColor
    }

    private func configureWebView() {
        guard let webView = webView else { return }

        webView.isOpaque = false
        webView.backgroundColor = Self.darkThemeColor
        webView.scrollView.backgroundColor = Self.darkThemeColor
        webView.scrollView.contentInsetAdjustmentBehavior = .never
        webView.scrollView.bounces = false
        webView.allowsBackForwardNavigationGestures = false

        if !isMessageHandlerRegistered {
            webView.configuration.userContentController.add(
                WeakScriptMessageHandler(self),
                name: Self.messageHandlerName
            )
            isMessageHandlerRegistered = true
        }
    }

    private func configureLocationManager() {
        locationManager.delegate = self
        locationManager.desiredAccuracy = kCLLocationAccuracyBestForNavigation
        locationManager.distanceFilter = 3
        locationManager.activityType = .automotiveNavigation
        locationManager.pausesLocationUpdatesAutomatically = false

        let status = locationManager.authorizationStatus
        if status == .notDetermined {
            locationManager.requestWhenInUseAuthorization()
        } else if status == .authorizedWhenInUse || status == .authorizedAlways {
            locationManager.startUpdatingLocation()
        }
    }

    // MARK: - Native Actions

    private func speakNative(text: String, rate: Float) {
        let trimmed = text.trimmingCharacters(in: .whitespacesAndNewlines)
        guard !trimmed.isEmpty else { return }

        do {
            let session = AVAudioSession.sharedInstance()
            try session.setCategory(
                .playback,
                mode: .voicePrompt,
                options: [.duckOthers, .mixWithOthers]
            )
            try session.setActive(true)
        } catch {
            CAPLog.print("⚠️ Speech AVAudioSession error: \(error.localizedDescription)")
        }

        if speechSynthesizer.isSpeaking {
            speechSynthesizer.stopSpeaking(at: .immediate)
        }

        let utterance = AVSpeechUtterance(string: trimmed)
        utterance.voice = AVSpeechSynthesisVoice(language: "vi-VN")
            ?? AVSpeechSynthesisVoice(language: "vi")
        let clampedRate = min(max(rate, 0.35), 0.65)
        utterance.rate = clampedRate
        utterance.pitchMultiplier = 1.0
        utterance.volume = 1.0

        speechSynthesizer.speak(utterance)
    }

    private func stopSpeakingNative() {
        if speechSynthesizer.isSpeaking {
            speechSynthesizer.stopSpeaking(at: .immediate)
        }
    }

    private func setKeepAwake(_ enabled: Bool) {
        DispatchQueue.main.async {
            UIApplication.shared.isIdleTimerDisabled = enabled
        }
    }

    private func setBackgroundTracking(_ enabled: Bool) {
        isBackgroundTrackingEnabled = enabled

        let bgModes = Bundle.main.infoDictionary?["UIBackgroundModes"] as? [String] ?? []
        let supportsBackgroundLocation = bgModes.contains("location")

        if enabled {
            let status = locationManager.authorizationStatus
            if status == .notDetermined || status == .authorizedWhenInUse {
                locationManager.requestAlwaysAuthorization()
            }
            if supportsBackgroundLocation {
                locationManager.allowsBackgroundLocationUpdates = true
            }
            locationManager.showsBackgroundLocationIndicator = true
            locationManager.startUpdatingLocation()
        } else {
            if supportsBackgroundLocation {
                locationManager.allowsBackgroundLocationUpdates = false
            }
            locationManager.showsBackgroundLocationIndicator = false
        }
    }

    private func exportGPXFile(filename: String, content: String) {
        let cleanName = URL(fileURLWithPath: filename).lastPathComponent
        let finalName = cleanName.isEmpty
            ? "OsmAnd_Track_\(Int(Date().timeIntervalSince1970)).gpx"
            : (cleanName.hasSuffix(".gpx") ? cleanName : "\(cleanName).gpx")

        let fileURL = FileManager.default.temporaryDirectory.appendingPathComponent(finalName)
        do {
            try content.write(to: fileURL, atomically: true, encoding: .utf8)
            DispatchQueue.main.async { [weak self] in
                guard let self = self else { return }
                let activityVC = UIActivityViewController(
                    activityItems: [fileURL],
                    applicationActivities: nil
                )
                if let popover = activityVC.popoverPresentationController {
                    popover.sourceView = self.view
                    popover.sourceRect = CGRect(
                        x: self.view.bounds.midX,
                        y: self.view.bounds.midY,
                        width: 1,
                        height: 1
                    )
                    popover.permittedArrowDirections = []
                }
                self.present(activityVC, animated: true)
            }
        } catch {
            CAPLog.print("⚠️ Export GPX failed: \(error.localizedDescription)")
        }
    }

    private func openAppSettings() {
        DispatchQueue.main.async {
            guard let url = URL(string: UIApplication.openSettingsURLString) else { return }
            UIApplication.shared.open(url, options: [:], completionHandler: nil)
        }
    }

    func dispatchCustomEvent(name: String, detail: [String: Any]) {
        guard JSONSerialization.isValidJSONObject(detail),
              let data = try? JSONSerialization.data(withJSONObject: detail),
              let json = String(data: data, encoding: .utf8) else {
            return
        }

        let script = "window.dispatchEvent(new CustomEvent('\(name)', { detail: \(json) }));"
        DispatchQueue.main.async { [weak self] in
            self?.webView?.evaluateJavaScript(script, completionHandler: nil)
        }
    }
}

// MARK: - WKScriptMessageHandler

extension MainViewController: WKScriptMessageHandler {
    func userContentController(
        _ userContentController: WKUserContentController,
        didReceive message: WKScriptMessage
    ) {
        guard message.name == Self.messageHandlerName,
              let body = message.body as? [String: Any],
              let action = body["action"] as? String else {
            return
        }

        switch action {
        case "speak":
            let text = body["text"] as? String ?? ""
            let rate = (body["rate"] as? NSNumber)?.floatValue ?? AVSpeechUtteranceDefaultSpeechRate
            speakNative(text: text, rate: rate)

        case "stopSpeak":
            stopSpeakingNative()

        case "setKeepAwake":
            let enabled = body["enabled"] as? Bool ?? false
            setKeepAwake(enabled)

        case "setBackgroundTracking":
            let enabled = body["enabled"] as? Bool ?? false
            setBackgroundTracking(enabled)

        case "requestLocation":
            let status = locationManager.authorizationStatus
            if status == .notDetermined {
                locationManager.requestWhenInUseAuthorization()
            } else if status == .authorizedWhenInUse || status == .authorizedAlways {
                locationManager.startUpdatingLocation()
                locationManager.requestLocation()
            } else {
                dispatchCustomEvent(name: "osmNativeLocationAuth", detail: ["status": "denied"])
            }

        case "exportGPX":
            let filename = body["filename"] as? String ?? "OsmAnd_Track.gpx"
            let content = body["content"] as? String ?? ""
            if !content.isEmpty {
                exportGPXFile(filename: filename, content: content)
            }

        case "openSettings":
            openAppSettings()

        default:
            break
        }
    }
}

// MARK: - CLLocationManagerDelegate

extension MainViewController: CLLocationManagerDelegate {
    func locationManagerDidChangeAuthorization(_ manager: CLLocationManager) {
        let status = manager.authorizationStatus
        switch status {
        case .authorizedWhenInUse, .authorizedAlways:
            manager.startUpdatingLocation()
            dispatchCustomEvent(name: "osmNativeLocationAuth", detail: ["status": "granted"])
        case .denied, .restricted:
            dispatchCustomEvent(name: "osmNativeLocationAuth", detail: ["status": "denied"])
        case .notDetermined:
            break
        @unknown default:
            break
        }
    }

    func locationManager(_ manager: CLLocationManager, didUpdateLocations locations: [CLLocation]) {
        guard let latest = locations.last, latest.horizontalAccuracy >= 0 else { return }

        let speedKmh = latest.speed >= 0 ? Int((latest.speed * 3.6).rounded()) : 0
        let detail: [String: Any] = [
            "lat": latest.coordinate.latitude,
            "lng": latest.coordinate.longitude,
            "speed": speedKmh,
            "altitude": latest.altitude.rounded(),
            "heading": latest.course >= 0 ? latest.course : 0,
            "accuracy": latest.horizontalAccuracy,
            "isBackground": isBackgroundTrackingEnabled
        ]
        dispatchCustomEvent(name: "osmNativeLocation", detail: detail)
    }

    func locationManager(_ manager: CLLocationManager, didFailWithError error: Error) {
        CAPLog.print("⚠️ CLLocationManager error: \(error.localizedDescription)")
    }
}
