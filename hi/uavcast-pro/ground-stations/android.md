# Android और टैबलेट

> QGroundControl के साथ Android फ़ोन या टैबलेट पर UAVcast-Pro की टेलीमेट्री और लाइव वीडियो पाएँ, Wi-Fi पर या VPN के ज़रिए 4G पर, और iPad के लिए ब्राउज़र का विकल्प भी।

Android के लिए QGroundControl, UAVcast-Pro की टेलीमेट्री UDP 14550 पर और वीडियो UDP 5600 पर पाता है, बिल्कुल डेस्कटॉप वर्ज़न की तरह। 4G पर, टैबलेट पर Tailscale या ZeroTier ऐप इंस्टॉल करें, ताकि ड्रोन उस तक पहुँच सके।

## Android पर QGroundControl सेट करें

1. [Google Play](https://play.google.com/store/apps/details?id=org.mavlink.qgroundcontrol) से **QGroundControl** इंस्टॉल करें।

2. टैबलेट को उस नेटवर्क से जोड़ें जिस पर ड्रोन भेजता है:

   - **उसी Wi-Fi पर**: टैबलेट का IP **Settings → Wi-Fi → (आपका नेटवर्क) → Advanced** या उससे मिलते किसी मेनू में देखें।
   - **4G पर**: [ZeroTier One](https://play.google.com/store/apps/details?id=com.zerotier.one) या [Tailscale](https://play.google.com/store/apps/details?id=com.tailscale.ipn) ऐप इंस्टॉल करें, ड्रोन वाले नेटवर्क से जुड़ें (देखें [VPN](https://docs.uavmatrix.com/hi/uavcast-pro/connectivity/vpn/)), और टैबलेट का VPN एड्रेस नोट करें।

3. ड्रोन पर [ग्राउंड स्टेशन](https://docs.uavmatrix.com/hi/uavcast-pro/ground-stations/) में टैबलेट के IP वाला डेस्टिनेशन जोड़ें, और **टेलीमेट्री चालू करें** और **वीडियो चालू करें** चालू करें।

4. QGroundControl खोलें। टेलीमेट्री आते ही वाहन दिखने लगता है।

5. वीडियो के लिए: **Q** आइकन → **Application Settings** → **Video** (पुराने वर्ज़न पर **General** का **Video** सेक्शन) खोलें, **Source** को **UDP h.264 Video Stream** पर सेट करें, और जाँचें कि UDP एड्रेस पोर्ट `5600` पर है।

जब सब काम करता है, तो **Fly** व्यू में टूलबार पर ड्रोन की फ़्लाइट मोड और बैटरी के साथ मैप दिखता है, और कोने की छोटी वीडियो विंडो में कैमरे की तस्वीर। विंडो पर टैप करें, तो वीडियो और मैप की जगह बदल जाती है।

> **VPN ऐप को चालू रखें**
>
> Android बैटरी बचाने के लिए VPN ऐप को बैकग्राउंड में बंद कर सकता है। ZeroTier या Tailscale को बैटरी ऑप्टिमाइज़ेशन से बाहर रखें, और उड़ते समय VPN चालू रखें।

वीडियो सेटिंग्स, लो लेटेंसी मोड और आम समस्याओं की जानकारी [QGroundControl पेज](https://docs.uavmatrix.com/hi/uavcast-pro/ground-stations/qgroundcontrol/) पर है।

## iPad, iPhone और दूसरे डिवाइस: ब्राउज़र इस्तेमाल करें

UAVcast-Pro वेब इंटरफ़ेस किसी भी आधुनिक ब्राउज़र में चलता है। iPad या फ़ोन पर `http://<drone-ip>` खोलें (4G पर VPN एड्रेस) और [फ़्लाइट मैप](https://docs.uavmatrix.com/hi/uavcast-pro/flight-map/) इस्तेमाल करें: लाइव मैप, कॉकपिट HUD, कैमरा वीडियो, ARM/DISARM और RTL। वहाँ का वीडियो लाइव प्रीव्यू (WebRTC) है, इसलिए ब्राउज़र को ड्रोन के पोर्ट 8889 तक पहुँचना होगा।

## आम समस्याएँ

| लक्षण | समाधान |
| --- | --- |
| 4G पर वाहन कभी नहीं दिखता | टैबलेट पर VPN ऐप बंद है, या डेस्टिनेशन Wi-Fi वाले IP पर है। टैबलेट का VPN एड्रेस इस्तेमाल करें। |
| स्क्रीन बंद होते ही सब रुक जाता है | Android ने VPN ऐप को रोक दिया। उसके लिए बैटरी ऑप्टिमाइज़ेशन बंद करें। |
| टेलीमेट्री चलती है, वीडियो नहीं | QGroundControl में **वीडियो चालू करें**, कैमरा और वीडियो सोर्स सेटिंग्स जाँचें। |

Source: https://docs.uavmatrix.com/hi/uavcast-pro/ground-stations/android/
