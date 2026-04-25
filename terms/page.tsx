'use client';

import Navigation from '../components/Navigation';
import Footer from '../components/Footer';
import Cursor from '../components/Cursor';

export default function TermsPage() {
  return (
    <div className="relative">
      <Navigation />
      <Cursor />
      <TermsHero />
      <TermsContent />
      <Footer />
    </div>
  );
}

function TermsHero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-900 via-slate-900 to-blue-900">
      <div className="absolute inset-0 bg-black/20"></div>
      <div className="relative z-10 text-center max-w-4xl mx-auto px-6">
        <h1 className="text-6xl md:text-8xl font-bold text-white mb-8 leading-tight font-serif">
          Terms of
          <span className="block text-blue-400">Service</span>
        </h1>
        <p className="text-xl md:text-2xl text-gray-200 mb-12 leading-relaxed max-w-3xl mx-auto">
          By downloading, installing, or using any of our mobile applications, you agree to be bound by these Terms of Service.
        </p>
        <div className="text-gray-300 text-lg">
          <p>Last Updated: April 20, 2026</p>
          <p>Effective Date: July 27, 2025</p>
        </div>
      </div>
    </section>
  );
}

function SectionCard({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="bg-white/5 backdrop-blur-md rounded-2xl p-8 border border-white/10">
      <h2 className="text-3xl font-bold text-white mb-6 font-serif">{title}</h2>
      <div className="space-y-4">{children}</div>
    </div>
  );
}

function P({ children }: { children: React.ReactNode }) {
  return <p className="text-gray-300 leading-relaxed text-lg">{children}</p>;
}

function BulletList({ items }: { items: React.ReactNode[] }) {
  return (
    <ul className="space-y-3 text-gray-300 text-lg ml-6">
      {items.map((item, i) => (
        <li key={i} className="flex items-start">
          <span className="text-blue-400 mr-3">•</span>
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

function Bold({ children }: { children: React.ReactNode }) {
  return <span className="text-white font-semibold">{children}</span>;
}

function TermsContent() {
  return (
    <section className="py-20 bg-gradient-to-b from-slate-900 to-purple-900">
      <div className="container mx-auto px-6 max-w-4xl">
        <div className="space-y-16">

          <SectionCard title="Terms of Service – GoSw Digital Ltd">
            <P>Welcome to the mobile applications developed and published by GoSw Digital Ltd ("we", "our", or "us"). By downloading, installing, or using any of our apps, you ("user", "you") agree to be bound by these Terms of Service.</P>
            <P>These Terms apply to all our applications published on Google Play, including but not limited to:</P>
            <BulletList items={[
              "Bluetooth Booster – BT Finder",
              "SD Card File Manager For GoSw",
              "Smart Remote Control for Xbox",
              "TV Gamepad: Remote Controller",
              "USB OTG Connector: USB Checker",
              "Wireless Charging Test by GoSw",
              "Remote For Xiaomi Mi TvControl",
              "Remote For TCL TV Smart",
              "Remote Control For Onn TV",
              "Remote For OnePlus Smart TV",
              "TV USB Connector Phone To TV",
              "AirTag Detector- Tag Tracker",
              "USB Endoscope Camera OTG",
              "SmartTag Detector Tracker",
              "Projector USB Screen Mirroring",
            ]} />
            <P>If you do not agree with these terms, please do not use our applications.</P>
          </SectionCard>

          <SectionCard title="Use of the App">
            <P>You agree to use our apps only for lawful purposes and in accordance with these Terms. You must not:</P>
            <BulletList items={[
              "Use the app for any illegal, harmful, or abusive activity",
              "Copy, distribute, or modify any part of the app without our permission",
              "Interfere with the app's security or functionality",
              "Use automated systems (bots, scrapers, etc.) to access or misuse the app",
            ]} />
          </SectionCard>

          <SectionCard title="Foreground Service Usage">
            <P>The App utilises a <Bold>Foreground Service</Bold> specifically for <Bold>Battery Monitoring</Bold> (declared as <Bold>specialUse</Bold> in our system manifest). This service:</P>
            <BulletList items={[
              "Runs only when you explicitly enable the \"Battery Alert\" feature.",
              "Displays a persistent notification to ensure you are aware the monitoring is active (as required by Android safety standards).",
              "Can be stopped instantly by toggling off the alert switch within the app settings.",
            ]} />
            <P><Bold>Privacy Note:</Bold> This service operates entirely locally and does not transmit any battery data to external servers.</P>
          </SectionCard>

          <SectionCard title="Android Permissions">
            <P>To provide its core diagnostic and alert functions, the App requires the following permissions:</P>
            <ul className="space-y-3 text-gray-300 text-lg ml-6">
              <li className="flex items-start"><span className="text-blue-400 mr-3">•</span><span><Bold>POST_NOTIFICATIONS:</Bold> Used to send you real-time battery alerts when your set thresholds are reached.</span></li>
              <li className="flex items-start"><span className="text-blue-400 mr-3">•</span><span><Bold>VIBRATE:</Bold> Allows the device to provide haptic feedback during a battery alert.</span></li>
              <li className="flex items-start"><span className="text-blue-400 mr-3">•</span><span><Bold>RECEIVE_BOOT_COMPLETED:</Bold> Enables the App to resume your previously enabled battery monitoring service after you restart your device.</span></li>
              <li className="flex items-start"><span className="text-blue-400 mr-3">•</span><span><Bold>FOREGROUND_SERVICE &amp; SPECIAL_USE:</Bold> Required to maintain the battery monitor as a high-priority task, ensuring alerts are never missed.</span></li>
              <li className="flex items-start"><span className="text-blue-400 mr-3">•</span><span><Bold>WAKE_LOCK:</Bold> Used briefly during diagnostic scans to prevent the screen from turning off and interrupting the test.</span></li>
            </ul>
          </SectionCard>

          <SectionCard title="Remote & Gamepad Applications – Permissions">
            <P>For our remote control applications, including <Bold>Remote For Xiaomi Mi TvControl</Bold>, <Bold>Remote For TCL TV Smart</Bold>, <Bold>Remote Control For Onn TV</Bold>, <Bold>Remote For OnePlus Smart TV</Bold>, <Bold>TV USB Connector Phone To TV</Bold>, and <Bold>TV Gamepad: Remote Controller</Bold>, the following permissions are essential for core functionality:</P>
            <ul className="space-y-3 text-gray-300 text-lg ml-6">
              <li className="flex items-start"><span className="text-blue-400 mr-3">•</span><span><Bold>INTERNET:</Bold> Required to establish a connection between your smartphone and your TV/Media device over your local Wi-Fi network. No personal data or browsing activity is transmitted to external servers.</span></li>
              <li className="flex items-start"><span className="text-blue-400 mr-3">•</span><span><Bold>ACCESS_WIFI_STATE &amp; ACCESS_NETWORK_STATE:</Bold> Used solely to detect your connection status and identify compatible devices on the same local network for pairing. This does not grant access to Wi-Fi passwords or sensitive network information.</span></li>
              <li className="flex items-start"><span className="text-blue-400 mr-3">•</span><span><Bold>POST_NOTIFICATIONS:</Bold> Used to display connection status and active session controls. These are generated locally on your device.</span></li>
            </ul>
            <P>All network communication performed by our remote control applications occurs exclusively within your local network. No personal data, device information, or usage history is collected, stored or transmitted to our servers or any third parties.</P>
          </SectionCard>

          <SectionCard title="No Data Monitoring & Viewing History">
            <P>We are committed to a strict "No Monitoring" policy for our remote utility apps.</P>
            <ul className="space-y-3 text-gray-300 text-lg ml-6">
              <li className="flex items-start"><span className="text-blue-400 mr-3">•</span><span><Bold>No Viewing History:</Bold> We do not collect, track, or store any information regarding the channels you watch, the apps you launch, or the content you stream on your TV.</span></li>
              <li className="flex items-start"><span className="text-blue-400 mr-3">•</span><span><Bold>No Input Logging:</Bold> We do not log or record any button presses, keystrokes, or navigation patterns. Our applications act as a transparent bridge between your phone and your TV, and all control commands are processed in real-time without being stored.</span></li>
            </ul>
          </SectionCard>

          <SectionCard title="AirTag Detector – Tag Tracker: Permissions Disclosure">
            <P>To provide its core security and tracking functions, the App requires the following permissions:</P>
            <ul className="space-y-3 text-gray-300 text-lg ml-6">
              <li className="flex items-start"><span className="text-blue-400 mr-3">•</span><span><Bold>Bluetooth Permissions (BLUETOOTH_SCAN, BLUETOOTH_CONNECT):</Bold> These are essential to scan for nearby Bluetooth Low Energy (BLE) devices and trackers. The app uses this data only to identify and alert you about potential unauthorized tracking devices.</span></li>
              <li className="flex items-start"><span className="text-blue-400 mr-3">•</span><span><Bold>Location Permissions (ACCESS_FINE_LOCATION, ACCESS_COARSE_LOCATION):</Bold> According to Android's technical requirements, location access is mandatory to perform Bluetooth scans. Privacy Guarantee: Our application does not track, collect, store, or share your physical location. Location data is used solely to enable the Bluetooth scanning process.</span></li>
              <li className="flex items-start"><span className="text-blue-400 mr-3">•</span><span><Bold>Foreground Service (FOREGROUND_SERVICE_CONNECTED_DEVICE):</Bold> This permission is used to maintain a high-priority scan in the background. This ensures that the app can monitor and alert you in real-time if a suspicious tracker is moving with you, even when the app is not actively open on your screen.</span></li>
              <li className="flex items-start"><span className="text-blue-400 mr-3">•</span><span><Bold>Notifications (POST_NOTIFICATIONS):</Bold> Used to send immediate security alerts if a suspicious tracker or AirTag is detected in your proximity.</span></li>
              <li className="flex items-start"><span className="text-blue-400 mr-3">•</span><span><Bold>Internet Access:</Bold> Used exclusively to load interactive map tiles (via OSMDroid) to help you visualize detection history and to display advertisements. No personal tracking data is transmitted to external servers.</span></li>
              <li className="flex items-start"><span className="text-blue-400 mr-3">•</span><span><Bold>Data Retention:</Bold> All scanning data, including signal strength and device identifiers, is processed locally on your device and is not collected or stored on our servers.</span></li>
            </ul>
          </SectionCard>

          <SectionCard title="SmartTag Detector Tracker: Permissions Disclosure">
            <P>To provide its core security and tracking functions, the App requires the following permissions:</P>
            <ul className="space-y-3 text-gray-300 text-lg ml-6">
              <li className="flex items-start"><span className="text-blue-400 mr-3">•</span><span><Bold>Bluetooth Permissions (BLUETOOTH_SCAN, BLUETOOTH_CONNECT):</Bold> These are essential to scan for nearby Bluetooth Low Energy (BLE) devices and smart trackers. The app uses this data only to identify and alert you about potential unauthorized tracking devices in your vicinity.</span></li>
              <li className="flex items-start"><span className="text-blue-400 mr-3">•</span><span><Bold>Location Permissions (ACCESS_FINE_LOCATION, ACCESS_COARSE_LOCATION):</Bold> According to Android's technical requirements, location access is mandatory to perform Bluetooth scans. Privacy Guarantee: Our application does not track, collect, store, or share your physical location. Location data is used solely to enable the Bluetooth scanning process.</span></li>
              <li className="flex items-start"><span className="text-blue-400 mr-3">•</span><span><Bold>Foreground Service (FOREGROUND_SERVICE_CONNECTED_DEVICE):</Bold> This permission is used to maintain a high-priority scan in the background. This ensures that the app can monitor and alert you in real-time if a suspicious tracker is moving with you, even when the app is not actively open on your screen.</span></li>
              <li className="flex items-start"><span className="text-blue-400 mr-3">•</span><span><Bold>Notifications (POST_NOTIFICATIONS):</Bold> Used to send immediate security alerts if a suspicious SmartTag or unknown tracker is detected in your proximity.</span></li>
              <li className="flex items-start"><span className="text-blue-400 mr-3">•</span><span><Bold>Internet Access:</Bold> Used exclusively to load interactive map tiles to help you visualize detection history and to display advertisements. No personal tracking data is transmitted to external servers.</span></li>
              <li className="flex items-start"><span className="text-blue-400 mr-3">•</span><span><Bold>Data Retention:</Bold> All scanning data, including signal strength and device identifiers, is processed locally on your device and is not collected or stored on our servers.</span></li>
            </ul>
          </SectionCard>

          <SectionCard title="USB Endoscope Camera OTG: Hardware Access">
            <P>Our application is specifically designed to interface with external USB endoscope hardware. To provide this service, we require:</P>
            <ul className="space-y-3 text-gray-300 text-lg ml-6">
              <li className="flex items-start"><span className="text-blue-400 mr-3">•</span><span><Bold>Camera Permission:</Bold> Used exclusively to display the live feed from the connected external USB camera. We do not use the device's built-in cameras unless necessary for the core functionality.</span></li>
              <li className="flex items-start"><span className="text-blue-400 mr-3">•</span><span><Bold>USB Host Permission:</Bold> Required to establish a secure connection between your Android device and the external USB hardware.</span></li>
              <li className="flex items-start"><span className="text-blue-400 mr-3">•</span><span><Bold>Microphone Permission:</Bold> Used only if the user chooses to record video with audio. No audio is recorded or stored without explicit user action.</span></li>
            </ul>
          </SectionCard>

          <SectionCard title="USB Endoscope Camera OTG: Media Storage & Privacy">
            <P>We respect your data privacy by following the latest Android 2026 security standards (Scoped Storage):</P>
            <ul className="space-y-3 text-gray-300 text-lg ml-6">
              <li className="flex items-start"><span className="text-blue-400 mr-3">•</span><span><Bold>No Broad Access:</Bold> The app does NOT request or require "Full Files Access" or "Read/Write External Storage" permissions.</span></li>
              <li className="flex items-start"><span className="text-blue-400 mr-3">•</span><span><Bold>Automatic Saving:</Bold> We use the MediaStore API to save captured photos and videos directly to your device's public folders (e.g., /Pictures/USBCamera). This ensures the app cannot see or modify your other personal files.</span></li>
              <li className="flex items-start"><span className="text-blue-400 mr-3">•</span><span><Bold>User-Controlled Export:</Bold> For downloading or moving files, we utilize the Storage Access Framework (SAF). This means the user manually selects the destination folder, and the app only gains access to that specific location chosen by the user.</span></li>
            </ul>
            <P><Bold>Data Security:</Bold> All media captured (photos and videos) is processed and stored locally on your device. GoSw Digital Ltd does not operate any cloud servers to store your private media, and we do not transmit your captures over the internet.</P>
          </SectionCard>

          <SectionCard title="Projector USB Screen Mirroring: Permissions Disclosure">
            <P>To provide its core screen mirroring and projection functions, the App requires the following permissions:</P>
            <ul className="space-y-3 text-gray-300 text-lg ml-6">
              <li className="flex items-start"><span className="text-blue-400 mr-3">•</span><span><Bold>USB Host Permission:</Bold> Required to detect and establish a secure connection between your Android device and the external projector or display hardware via USB. This permission is used solely to enable the physical hardware interface.</span></li>
              <li className="flex items-start"><span className="text-blue-400 mr-3">•</span><span><Bold>Display / Media Projection (MEDIA_PROJECTION):</Bold> Used exclusively to capture your screen content and mirror it to the connected projector or external display. Screen content is streamed directly to the output device in real-time and is never recorded, stored, or transmitted to any server.</span></li>
              <li className="flex items-start"><span className="text-blue-400 mr-3">•</span><span><Bold>Foreground Service (FOREGROUND_SERVICE_MEDIA_PROJECTION):</Bold> Required to maintain an active and uninterrupted screen mirroring session while the app is running. A persistent notification is shown to inform you that mirroring is active, in compliance with Android safety standards.</span></li>
              <li className="flex items-start"><span className="text-blue-400 mr-3">•</span><span><Bold>Notifications (POST_NOTIFICATIONS):</Bold> Used to display the active mirroring session status and provide controls (such as stop mirroring) directly from the notification shade.</span></li>
              <li className="flex items-start"><span className="text-blue-400 mr-3">•</span><span><Bold>Wake Lock:</Bold> Used to prevent the device screen from turning off during an active projection session, ensuring a smooth and uninterrupted mirroring experience.</span></li>
              <li className="flex items-start"><span className="text-blue-400 mr-3">•</span><span><Bold>Internet Access:</Bold> Used solely to display advertisements within the app. No screen content, usage data, or personal information is transmitted over the internet.</span></li>
              <li className="flex items-start"><span className="text-blue-400 mr-3">•</span><span><Bold>Data Retention:</Bold> No screen content, display data, or session information is collected, stored, or transmitted to our servers. All mirroring operations are processed entirely on-device and output directly to the connected hardware.</span></li>
            </ul>
          </SectionCard>

          <SectionCard title="Intellectual Property">
            <P>All content in our apps, including designs, code, graphics, and trademarks, is the intellectual property of GoSw Digital Ltd and is protected by applicable laws. You may not use, copy, or exploit any part of our intellectual property without prior written consent.</P>
          </SectionCard>

          <SectionCard title="Advertisements and Third Parties">
            <P>Our apps may display ads served by third-party networks such as Google AdMob, Meta Audience Network, or AppLovin. These third parties may collect anonymous data in accordance with their own privacy policies.</P>
            <P>We are not responsible for the content or practices of third-party advertisers or services linked from our applications.</P>
            <P>
              <Bold>Manage Your Ad Privacy:</Bold> You can control your Google ad preferences and opt-out of personalized ads by visiting:{' '}
              <a
                href="https://adssettings.google.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-400 hover:text-blue-300 underline transition-colors cursor-pointer"
              >
                https://adssettings.google.com/
              </a>
            </P>
          </SectionCard>

          <SectionCard title="Children's Privacy">
            <P>Our applications are not directed at children under 13. We do not knowingly collect any information from children. If you believe a child has provided us with any data, please contact us at{' '}
              <a href="mailto:support@swiam.app" className="text-blue-400 hover:text-blue-300 underline transition-colors cursor-pointer">support@swiam.app</a>{' '}
              for immediate removal.
            </P>
          </SectionCard>

          <SectionCard title="International Users (GDPR Compliance)">
            <P>For users in the European Economic Area (EEA), we comply with GDPR standards:</P>
            <ul className="space-y-3 text-gray-300 text-lg ml-6">
              <li className="flex items-start"><span className="text-blue-400 mr-3">•</span><span><Bold>Access &amp; Deletion:</Bold> Since we do not store personal data on servers, you can exercise your right to delete all data by clearing the App's cache or uninstalling it.</span></li>
              <li className="flex items-start"><span className="text-blue-400 mr-3">•</span><span><Bold>Data Transfers:</Bold> Any technical data processed by third-party services (like Google AdMob) is handled under their respective international privacy frameworks.</span></li>
            </ul>
            <P><Bold>Compliance for UK Residents (UK GDPR):</Bold> As a company registered in the United Kingdom, GoSw Digital Ltd processes all data in strict accordance with the Data Protection Act 2018 and the UK GDPR. We ensure that any data processing (such as basic analytics or advertising IDs) is done with the user's explicit consent where required and is protected by high-standard technical measures.</P>
          </SectionCard>

          <SectionCard title="Updates and Changes">
            <P>We may update our apps or these Terms of Service at any time without notice. Continued use of the app after updates implies your acceptance of the new terms. We are not obligated to maintain or support any version of the app.</P>
          </SectionCard>

          <SectionCard title="Termination of Access">
            <P>We reserve the right to suspend or terminate your access to the app at our sole discretion, without notice, for any behavior that violates these Terms or harms our services, users, or partners.</P>
          </SectionCard>

          <SectionCard title="Disclaimer and Limitation of Liability">
            <P>The app is provided "as is" without warranties of any kind. We do not guarantee that the app will function without errors or interruptions.</P>
            <P>GoSw Digital Ltd shall not be liable for any direct, indirect, incidental, or consequential damages arising from the use or inability to use the app.</P>
          </SectionCard>

          <SectionCard title="Governing Law">
            <P>These Terms shall be governed by and construed in accordance with the laws of the jurisdiction where GoSw Digital Ltd is registered. Any legal disputes shall be resolved in the courts of that jurisdiction.</P>
          </SectionCard>

          <SectionCard title="Contact Information">
            <P>If you have any questions or concerns about these Terms, please contact us:</P>
            <ul className="space-y-3 text-gray-300 text-lg ml-6">
              <li className="flex items-start">
                <span className="text-blue-400 mr-3">•</span>
                <span><span className="font-semibold">Email:</span>{' '}
                  <a href="mailto:contact@swiam.app" className="text-blue-400 hover:text-blue-300 transition-colors">contact@swiam.app</a>
                </span>
              </li>
              <li className="flex items-start">
                <span className="text-blue-400 mr-3">•</span>
                <span><span className="font-semibold">Website:</span>{' '}
                  <a href="https://www.swiam.app" className="text-blue-400 hover:text-blue-300 transition-colors" target="_blank" rel="noopener noreferrer">www.swiam.app</a>
                </span>
              </li>
            </ul>
          </SectionCard>

        </div>

        <div className="mt-16 text-center">
          <div className="bg-purple-600/20 border border-purple-500/30 rounded-2xl p-8">
            <h3 className="text-2xl font-bold text-white mb-4">Questions About Terms?</h3>
            <p className="text-gray-300 mb-6">
              We're here to help clarify any questions about our Terms of Service. Feel free to reach out to our support team.
            </p>
            <a
              href="mailto:contact@swiam.app"
              className="bg-purple-600 hover:bg-purple-700 text-white px-8 py-3 rounded-full font-semibold transition-all duration-300 hover:scale-105 cursor-pointer whitespace-nowrap shadow-lg inline-block"
            >
              Contact Support Team
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
