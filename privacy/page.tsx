'use client';

import Navigation from '../components/Navigation';
import Footer from '../components/Footer';
import Cursor from '../components/Cursor';
import Link from 'next/link';

export default function PrivacyPage() {
  return (
    <div className="relative">
      <Navigation />
      <Cursor />
      <PrivacyHero />
      <PrivacyContent />
      <Footer />
    </div>
  );
}

function PrivacyHero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-900 via-slate-900 to-purple-900">
      <div className="absolute inset-0 bg-black/20"></div>
      <div className="relative z-10 text-center max-w-4xl mx-auto px-6">
        <div className="text-center mb-16">
          <h1 className="text-8xl font-bold bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent mb-6 font-serif drop-shadow-2xl animate-pulse">
            Privacy Policy
          </h1>
          <div className="w-32 h-1 bg-gradient-to-r from-blue-400 to-purple-400 mx-auto rounded-full shadow-lg"></div>
        </div>
        <p className="text-xl md:text-2xl text-gray-200 mb-12 leading-relaxed max-w-3xl mx-auto">
          GoSw Digital Ltd<br />
          Last Updated: April 20, 2026<br />
          Effective Date: July 27, 2025
        </p>
      </div>
    </section>
  );
}

type SectionItem = {
  title: string;
  content: (string | { bold: string; text: string } | { link: string; href: string })[];
  hasButtons?: boolean;
};

function renderLine(item: string | { bold: string; text: string } | { link: string; href: string }, idx: number) {
  if (typeof item === 'string') {
    return (
      <p key={idx} className="text-gray-300 leading-relaxed text-lg">
        {item}
      </p>
    );
  }
  if ('bold' in item) {
    return (
      <p key={idx} className="text-gray-300 leading-relaxed text-lg">
        <span className="text-white font-semibold">{item.bold}</span>{item.text}
      </p>
    );
  }
  if ('link' in item) {
    return (
      <p key={idx} className="text-gray-300 leading-relaxed text-lg">
        {item.link}{' '}
        <a
          href={item.href}
          target="_blank"
          rel="noopener noreferrer"
          className="text-blue-400 hover:text-blue-300 underline transition-colors cursor-pointer"
        >
          {item.href}
        </a>
      </p>
    );
  }
  return null;
}

function PrivacyContent() {
  const sections: SectionItem[] = [
    {
      title: "Privacy Policy",
      content: [
        "This Privacy Policy applies to all mobile applications published by GoSw Digital Ltd on Google Play, including but not limited to:",
        "• Bluetooth Booster – BT Finder",
        "• SD Card File Manager For GoSw",
        "• Smart Remote Control for Xbox",
        "• TV Gamepad: Remote Controller",
        "• USB OTG Connector: USB Checker",
        "• Wireless Charging Test by GoSw",
        "• Remote For Xiaomi Mi TvControl",
        "• Remote For TCL TV Smart",
        "• Remote Control For Onn TV",
        "• Remote For OnePlus Smart TV",
        "• TV USB Connector Phone To TV",
        "• AirTag Detector- Tag Tracker",
        "• USB Endoscope Camera OTG",
        "• SmartTag Detector Tracker",
        "• Projector USB Screen Mirroring",
        "",
        "We are committed to protecting user privacy and being transparent about how data is handled."
      ]
    },
    {
      title: "1. Overview",
      content: [
        "Our applications may display advertisements and use analytics tools to improve performance and user experience.",
        "",
        "We do not directly collect personally identifiable information unless explicitly stated. Any data processing is performed through trusted third-party service providers as described below."
      ]
    },
    {
      title: "2. Information We Collect",
      content: [
        "Through third-party SDKs, our apps may collect:",
        "• Advertising identifiers (such as Google Advertising ID)",
        "• Device and app information (device model, operating system version, app version, language, country)",
        "• Usage data and analytics (screen views, interactions, feature usage)",
        "• Crash and diagnostic data (crash logs, stack traces, device information)",
        "• User consent status for ads and privacy preferences"
      ]
    },
    {
      title: "3. How We Use Information",
      content: [
        "The collected data is used to:",
        "• Display and measure advertisements",
        "• Analyze app usage and improve features",
        "• Monitor app stability and fix technical issues",
        "• Comply with legal and privacy regulations"
      ]
    },
    {
      title: "3.2 Foreground Service Usage",
      content: [
        { bold: "Foreground Service", text: " for Battery Monitoring (declared as specialUse in our system manifest). This service:" },
        "• Runs only when you explicitly enable the \"Battery Alert\" feature.",
        "• Displays a persistent notification to ensure you are aware the monitoring is active (as required by Android safety standards).",
        "• Can be stopped instantly by toggling off the alert switch within the app settings.",
        { bold: "Privacy Note:", text: " This service operates entirely locally and does not transmit any battery data to external servers." }
      ]
    },
    {
      title: "4. Advertising Services",
      content: [
        "Our apps may display ads provided by third-party advertising partners, including:",
        "• Google AdMob",
        "• Meta (Facebook) Ads",
        "",
        "These partners may use advertising identifiers and similar technologies to deliver and measure ads in accordance with their own privacy policies.",
        "",
        "While TV Gamepad: Remote Controller and Remote For TCL TV Smart do not natively collect, store, or share any personal information, they use the Google AdMob SDK to display advertisements. The Google AdMob SDK may collect and process certain data (such as IP addresses and Advertising IDs) to provide targeted advertising and analytics."
      ]
    },
    {
      title: "5. Android Permissions Explained",
      content: [
        "To provide its core diagnostic and alert functions, the App requires the following permissions:",
        "",
        { bold: "• POST_NOTIFICATIONS:", text: " Used to send you real-time battery alerts when your set thresholds are reached." },
        { bold: "• VIBRATE:", text: " Allows the device to provide haptic feedback during a battery alert." },
        { bold: "• RECEIVE_BOOT_COMPLETED:", text: " Enables the App to resume your previously enabled battery monitoring service after you restart your device." },
        { bold: "• FOREGROUND_SERVICE & SPECIAL_USE:", text: " Required to maintain the battery monitor as a high-priority task, ensuring alerts are never missed." },
        { bold: "• WAKE_LOCK:", text: " Used briefly during diagnostic scans to prevent the screen from turning off and interrupting the test." }
      ]
    },
    {
      title: "6. File Management & Storage Permission",
      content: [
        "For our application \"SD Card File Manager For GoSw\", we require the All Files Access (MANAGE_EXTERNAL_STORAGE) permission. This permission is a core functionality of the app, and without it, the application cannot perform its intended purpose. It is used specifically to:",
        "",
        "• File Operations: Allow users to browse, copy, move, rename, and delete all types of files (including non-media formats such as PDF, APK, ZIP, etc.) across both internal storage and external SD cards.",
        "",
        "• Storage Analysis: Provide an accurate \"Storage Analyzer\" feature that calculates disk space usage by scanning all files on the device.",
        "",
        "Privacy Guarantee:",
        "We respect your privacy. Our applications do not collect, store, or transmit any of your personal files or data to our servers or any third parties. All file-related operations are processed locally and securely on your device."
      ]
    },
    {
      title: "7. Remote & Gamepad Applications – Permissions",
      content: [
        "For our remote control applications, including Remote For Xiaomi Mi TvControl, Remote For TCL TV Smart, and TV Gamepad, the following permissions are essential for core functionality:",
        "",
        { bold: "• INTERNET:", text: " Required to establish a connection between your smartphone and your TV/Media device over your local Wi-Fi network. No personal data or browsing activity is transmitted to external servers." },
        "",
        { bold: "• ACCESS_WIFI_STATE & ACCESS_NETWORK_STATE:", text: " Used solely to detect your connection status and identify compatible devices on the same local network for pairing. This does not grant access to Wi-Fi passwords or sensitive network information." },
        "",
        { bold: "• POST_NOTIFICATIONS:", text: " Used to display connection status and active session controls. These are generated locally on your device." },
        "",
        "Privacy Guarantee:",
        "All network communication performed by our remote control applications occurs exclusively within your local network. No personal data, device information, or usage history is collected, stored or transmitted to our servers or any third parties through the use of these permissions."
      ]
    },
    {
      title: "7.1 No Data Monitoring & Viewing History",
      content: [
        "We are committed to a strict \"No Monitoring\" policy for our remote utility apps.",
        "",
        { bold: "• No Viewing History:", text: " We do not collect, track, or store any information regarding the channels you watch, the apps you launch, or the content you stream on your TV." },
        "",
        { bold: "• No Input Logging:", text: " We do not log or record any button presses, keystrokes, or navigation patterns. Our applications act as a transparent bridge between your phone and your TV, and all control commands are processed in real-time without being stored." }
      ]
    },
    {
      title: "7.2 Specific Disclosure for AirTag Detector – Tag Tracker",
      content: [
        "To provide its core security and tracking functions, the App requires the following permissions:",
        "",
        { bold: "• Bluetooth Permissions (BLUETOOTH_SCAN, BLUETOOTH_CONNECT):", text: " These are essential to scan for nearby Bluetooth Low Energy (BLE) devices and trackers. The app uses this data only to identify and alert you about potential unauthorized tracking devices." },
        "",
        { bold: "• Location Permissions (ACCESS_FINE_LOCATION, ACCESS_COARSE_LOCATION):", text: " According to Android's technical requirements, location access is mandatory to perform Bluetooth scans. Privacy Guarantee: Our application does not track, collect, store, or share your physical location. Location data is used solely to enable the Bluetooth scanning process." },
        "",
        { bold: "• Foreground Service (FOREGROUND_SERVICE_CONNECTED_DEVICE):", text: " This permission is used to maintain a high-priority scan in the background. This ensures that the app can monitor and alert you in real-time if a suspicious tracker is moving with you, even when the app is not actively open on your screen." },
        "",
        { bold: "• Notifications (POST_NOTIFICATIONS):", text: " Used to send immediate security alerts if a suspicious tracker or AirTag is detected in your proximity." },
        "",
        { bold: "• Internet Access:", text: " Used exclusively to load interactive map tiles (via OSMDroid) to help you visualize detection history and to display advertisements. No personal tracking data is transmitted to external servers." },
        "",
        { bold: "• Data Retention:", text: " All scanning data, including signal strength and device identifiers, is processed locally on your device and is not collected or stored on our servers." }
      ]
    },
    {
      title: "7.3 Specific Disclosure for SmartTag Detector Tracker",
      content: [
        "To provide its core security and tracking functions, the App requires the following permissions:",
        "",
        { bold: "• Bluetooth Permissions (BLUETOOTH_SCAN, BLUETOOTH_CONNECT):", text: " These are essential to scan for nearby Bluetooth Low Energy (BLE) devices and smart trackers. The app uses this data only to identify and alert you about potential unauthorized tracking devices in your vicinity." },
        "",
        { bold: "• Location Permissions (ACCESS_FINE_LOCATION, ACCESS_COARSE_LOCATION):", text: " According to Android's technical requirements, location access is mandatory to perform Bluetooth scans. Privacy Guarantee: Our application does not track, collect, store, or share your physical location. Location data is used solely to enable the Bluetooth scanning process." },
        "",
        { bold: "• Foreground Service (FOREGROUND_SERVICE_CONNECTED_DEVICE):", text: " This permission is used to maintain a high-priority scan in the background. This ensures that the app can monitor and alert you in real-time if a suspicious tracker is moving with you, even when the app is not actively open on your screen." },
        "",
        { bold: "• Notifications (POST_NOTIFICATIONS):", text: " Used to send immediate security alerts if a suspicious SmartTag or unknown tracker is detected in your proximity." },
        "",
        { bold: "• Internet Access:", text: " Used exclusively to load interactive map tiles to help you visualize detection history and to display advertisements. No personal tracking data is transmitted to external servers." },
        "",
        { bold: "• Data Retention:", text: " All scanning data, including signal strength and device identifiers, is processed locally on your device and is not collected or stored on our servers." }
      ]
    },
    {
      title: "7.4 Specific Disclosure for Projector USB Screen Mirroring",
      content: [
        "To provide its core screen mirroring and projection functions, the App requires the following permissions:",
        "",
        { bold: "• USB Host Permission:", text: " Required to detect and establish a secure connection between your Android device and the external projector or display hardware via USB. This permission is used solely to enable the physical hardware interface." },
        "",
        { bold: "• Display / Media Projection (MEDIA_PROJECTION):", text: " Used exclusively to capture your screen content and mirror it to the connected projector or external display. Screen content is streamed directly to the output device in real-time and is never recorded, stored, or transmitted to any server." },
        "",
        { bold: "• Foreground Service (FOREGROUND_SERVICE_MEDIA_PROJECTION):", text: " Required to maintain an active and uninterrupted screen mirroring session while the app is running. A persistent notification is shown to inform you that mirroring is active, in compliance with Android safety standards." },
        "",
        { bold: "• Notifications (POST_NOTIFICATIONS):", text: " Used to display the active mirroring session status and provide controls (such as stop mirroring) directly from the notification shade." },
        "",
        { bold: "• Wake Lock:", text: " Used to prevent the device screen from turning off during an active projection session, ensuring a smooth and uninterrupted mirroring experience." },
        "",
        { bold: "• Internet Access:", text: " Used solely to display advertisements within the app. No screen content, usage data, or personal information is transmitted over the internet." },
        "",
        { bold: "• Data Retention:", text: " No screen content, display data, or session information is collected, stored, or transmitted to our servers. All mirroring operations are processed entirely on-device and output directly to the connected hardware." }
      ]
    },
    {
      title: "7.5 USB Endoscope Camera OTG – Hardware Access",
      content: [
        "USB & Camera Functionality",
        "",
        "Our application is specifically designed to interface with external USB endoscope hardware. To provide this service, we require:",
        "",
        { bold: "• Camera Permission:", text: " Used exclusively to display the live feed from the connected external USB camera. We do not use the device's built-in cameras unless necessary for the core functionality." },
        "",
        { bold: "• USB Host Permission:", text: " Required to establish a secure connection between your Android device and the external USB hardware." },
        "",
        { bold: "• Microphone Permission:", text: " Used only if the user chooses to record video with audio. No audio is recorded or stored without explicit user action." }
      ]
    },
    {
      title: "7.6 USB Endoscope Camera OTG – Media Storage & Privacy",
      content: [
        "Modern Storage Compliance (Scoped Storage)",
        "",
        "We respect your data privacy by following the latest Android 2026 security standards:",
        "",
        { bold: "• No Broad Access:", text: " The app does NOT request or require \"Full Files Access\" or \"Read/Write External Storage\" permissions." },
        "",
        { bold: "• Automatic Saving:", text: " We use the MediaStore API to save captured photos and videos directly to your device's public folders (e.g., /Pictures/USBCamera). This ensures the app cannot see or modify your other personal files." },
        "",
        { bold: "• User-Controlled Export:", text: " For downloading or moving files, we utilize the Storage Access Framework (SAF). This means the user manually selects the destination folder, and the app only gains access to that specific location chosen by the user." }
      ]
    },
    {
      title: "7.7 USB Endoscope Camera OTG – Data Security",
      content: [
        "All media captured (photos and videos) is processed and stored locally on your device. GoSw Digital Ltd does not operate any cloud servers to store your private media, and we do not transmit your captures over the internet."
      ]
    },
    {
      title: "8. File Management & OTG Storage Permission",
      content: [
        "For our application \"USB OTG Connector: USB Checker\", we require the All Files Access (MANAGE_EXTERNAL_STORAGE) permission. This is essential for:",
        "",
        "• OTG Core Operations: Detecting, mounting, and formatting external USB drives.",
        "",
        "• File Management: Copying, moving, and renaming files (PDF, APK, ZIP) across internal and external storage.",
        "",
        "• Disk Repair: Performing maintenance on connected OTG devices.",
        "",
        "Privacy Guarantee:",
        "All operations are processed locally on your device. We do not collect, store, or transmit your personal files."
      ]
    },
    {
      title: "9. Analytics & Crash Reporting",
      content: [
        "We use the following services to improve app quality:",
        "• Google Firebase Analytics – usage analytics",
        "• Google Firebase Crashlytics – crash reporting and diagnostics"
      ]
    },
    {
      title: "10. Legal Basis and Consent (GDPR / EEA / UK)",
      content: [
        "Where required by law, user consent is requested before serving personalized ads.",
        "",
        "Users can manage or withdraw consent at any time via device settings or by resetting the advertising ID.",
        "",
        { bold: "Compliance for UK Residents (UK GDPR):", text: " As a company registered in the United Kingdom, GoSw Digital Ltd processes all data in strict accordance with the Data Protection Act 2018 and the UK GDPR. We ensure that any data processing (such as basic analytics or advertising IDs) is done with the user's explicit consent where required and is protected by high-standard technical measures." }
      ]
    },
    {
      title: "11. CCPA / CPRA (California)",
      content: [
        "California residents may opt out of the sale or sharing of personal information through available consent and advertising preference settings provided by our advertising partners."
      ]
    },
    {
      title: "12. Data Sharing",
      content: [
        "We share data only with trusted service providers necessary to operate our apps:",
        "• Google AdMob – advertising",
        "• Meta (Facebook Ads) – advertising",
        "• Google Firebase (Analytics & Crashlytics) – analytics and diagnostics",
        "",
        { bold: "Manage Your Ad Privacy:", text: " You can control your Google ad preferences and opt-out of personalized ads by visiting:" },
        { link: "", href: "https://adssettings.google.com/" }
      ],
      hasButtons: true
    },
    {
      title: "13. Children's Privacy",
      content: [
        "The App is not directed at children under 13. We do not knowingly collect any information from children. If you believe a child has provided us with any data, please contact us at support@swiam.app for immediate removal."
      ]
    },
    {
      title: "14. International Users (GDPR Compliance)",
      content: [
        "For users in the European Economic Area (EEA), we comply with GDPR standards:",
        "",
        { bold: "• Access & Deletion:", text: " Since we do not store personal data on servers, you can exercise your right to delete all data by clearing the App's cache or uninstalling it." },
        { bold: "• Data Transfers:", text: " Any technical data processed by third-party services (like Google AdMob) is handled under their respective international privacy frameworks." }
      ]
    },
    {
      title: "15. Data Retention",
      content: [
        "Data is retained only for as long as necessary to operate and improve our applications, in accordance with third-party service policies."
      ]
    },
    {
      title: "16. User Rights and Choices",
      content: [
        "Users may:",
        "• Manage ad personalization preferences",
        "• Reset or limit advertising identifiers",
        "• Adjust analytics permissions via device settings",
        "• Contact us regarding privacy-related concerns"
      ]
    },
    {
      title: "17. Security",
      content: [
        "We implement reasonable technical and organizational measures to protect data. However, no method of transmission or storage is completely secure."
      ]
    },
    {
      title: "18. Changes to This Policy",
      content: [
        "We may update this Privacy Policy to reflect changes in our apps or legal requirements.",
        "",
        "Any updates will be posted on this page with a revised effective date."
      ]
    },
    {
      title: "19. Contact Information",
      content: [
        "Developer / Publisher: GoSw Digital Ltd",
        "Email: contact@swiam.app"
      ]
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-b from-slate-900 to-blue-900">
      <div className="container mx-auto px-6 max-w-4xl">
        <div className="space-y-16">
          {sections.map((section, index) => (
            <div key={index} className="bg-white/5 backdrop-blur-md rounded-2xl p-8 border border-white/10">
              <h2 className="text-3xl font-bold text-white mb-6 font-serif">
                {section.title}
              </h2>
              <div className="space-y-4">
                {section.content.map((item, pIndex) => renderLine(item, pIndex))}
                {section.hasButtons && (
                  <div className="mt-6 space-y-4">
                    <p className="text-gray-300 leading-relaxed text-lg mb-4">
                      Privacy policies of our partners:
                    </p>
                    <div className="flex flex-wrap gap-4">
                      <button
                        onClick={() => window.open('https://policies.google.com/privacy', '_blank', 'noopener,noreferrer')}
                        className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg font-medium transition-all duration-300 hover:scale-105 cursor-pointer whitespace-nowrap"
                      >
                        Google Privacy Policy
                      </button>
                      <button
                        onClick={() => window.open('https://www.facebook.com/privacy/policy', '_blank', 'noopener,noreferrer')}
                        className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg font-medium transition-all duration-300 hover:scale-105 cursor-pointer whitespace-nowrap"
                      >
                        Meta Privacy Policy
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <div className="bg-blue-600/20 border border-blue-500/30 rounded-2xl p-8">
            <h3 className="text-2xl font-bold text-white mb-4">Questions About Privacy?</h3>
            <p className="text-gray-300 mb-6">
              We're committed to protecting your privacy. If you have any questions or concerns about how we handle your data, please don't hesitate to contact us.
            </p>
            <Link
              href="/plan-safari"
              className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-full font-semibold transition-all duration-300 hover:scale-105 cursor-pointer whitespace-nowrap shadow-lg inline-block"
            >
              Contact Privacy Team
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
