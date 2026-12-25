# UAVcast-Pro क्या है?

> UAVcast-Pro Raspberry Pi या Linux कम्पेनियन कंप्यूटर को MAVLink टेलीमेट्री और H.264 वीडियो के लिए 4G/LTE लिंक में बदलता है। जानें यह Fleet Manager के साथ कैसे काम करता है।

UAVcast-Pro ड्रोन पर लगे कम्पेनियन कंप्यूटर के लिए बना सॉफ़्टवेयर है, आम तौर पर एक Raspberry Pi। यह किसी भी MAVLink फ़्लाइट कंट्रोलर (ArduPilot या PX4) से MAVLink पढ़ता है, एक या दो कैमरों से H.264 वीडियो स्ट्रीम करता है, और दोनों को Wi-Fi, Ethernet या 4G/LTE मॉडेम से आपके ग्राउंड कंट्रोल स्टेशन तक भेजता है। इसे आप ड्रोन पर चल रहे वेब इंटरफ़ेस से सेट करते हैं और देखते हैं।

UAVmatrix Fleet Manager इसका क्लाउड डैशबोर्ड है। UAVcast-Pro वाले ड्रोन को Fleet Manager से पेयर करें, तो आप पूरा फ़्लीट एक मैप पर देख सकते हैं, रिमोट टर्मिनल खोल सकते हैं, मिशन प्लान कर सकते हैं, और बिना पोर्ट फ़ॉरवर्डिंग के टेलीमेट्री और वीडियो ग्राउंड स्टेशनों तक पहुँचा सकते हैं। Fleet Manager हर UAVcast-Pro लाइसेंस के साथ मिलता है।

## सब कैसे जुड़ते हैं

```text
 फ़्लाइट कंट्रोलर ──USB/UART──►  UAVcast-Pro चलाने वाला कम्पेनियन कंप्यूटर
 (ArduPilot, PX4)                  │  MAVLink राउटर, कैमरा सर्वर, मॉडेम,
 कैमरा ──CSI/USB────────────────►  │  VPN, NTRIP क्लाइंट, रिकॉर्डर, वेब UI
                                   │
                                   ├── UDP 14550 (टेलीमेट्री) ─┐
                                   ├── UDP 5600  (वीडियो)    ──┼─► Mission Planner / QGroundControl
                                   │                           │   LAN, VPN या 4G पर
                                   └── MQTT/TLS 8883 ──────────┴─► Fleet Manager (वैकल्पिक)
```

- **ड्रोन पर**: UAVcast-Pro फ़्लाइट कंट्रोलर के सीरियल पोर्ट को संभालता है और हर जोड़े गए ग्राउंड स्टेशन तक MAVLink भेजता है। कैमरा सर्वर H.264 एन्कोड करता है और उन्हीं ग्राउंड स्टेशनों को UDP पर RTP भेजता है। जब तक आप कुछ जोड़ते नहीं, कोई भी बाहर से आने वाले टेलीमेट्री कनेक्शन नहीं सुनता।
- **ड्रोन और ज़मीन के बीच**: लोकल नेटवर्क पर ग्राउंड स्टेशन का अपना IP काफ़ी है। 4G पर ड्रोन का कोई सार्वजनिक पता नहीं होता, इसलिए दोनों सिरों को VPN पर डालना पड़ता है। [Fleet Manager VPN](https://docs.uavmatrix.com/hi/uavcast-pro/connectivity/vpn/), जो हर लाइसेंस में शामिल है, यह आपके लिए करता है; UAVcast-Pro आपके अपने Tailscale या ZeroTier नेटवर्क से भी जुड़ सकता है।
- **क्लाउड में**: पेयर होने पर ड्रोन Fleet Manager से एक आउटबाउंड, सर्टिफ़िकेट से प्रमाणित MQTT कनेक्शन बनाए रखता है। देखें [ड्रोन को Fleet Manager से पेयर करना](https://docs.uavmatrix.com/hi/uavcast-pro/fleet-pairing/)।

## इससे आप क्या कर सकते हैं

| क्षेत्र | क्या करता है | पेज |
| --- | --- | --- |
| टेलीमेट्री | फ़्लाइट कंट्रोलर का पोर्ट और बॉड रेट अपने-आप पहचानता है, MAVLink को किसी भी संख्या के ग्राउंड स्टेशनों तक भेजता है, और वैकल्पिक केवल-पढ़ने वाले गंतव्य | [फ़्लाइट कंट्रोलर](https://docs.uavmatrix.com/hi/uavcast-pro/flight-controller/), [ग्राउंड कंट्रोल स्टेशन](https://docs.uavmatrix.com/hi/uavcast-pro/ground-stations/) |
| वीडियो | Raspberry Pi CSI और USB कैमरे, RC स्विचिंग या डुअल स्ट्रीम वाले दो कैमरे, ऑडियो, कस्टम GStreamer पाइपलाइन | [कैमरा और वीडियो](https://docs.uavmatrix.com/hi/uavcast-pro/camera/) |
| रिकॉर्डिंग | हर उड़ान का वीडियो और टेलीमेट्री ड्रोन पर रिकॉर्ड करता है, फ़्लाइट रिव्यू प्लेयर के साथ | [रिकॉर्डिंग](https://docs.uavmatrix.com/hi/uavcast-pro/camera/recordings/) |
| फ़्लाइट मैप | लाइव मैप, कॉकपिट HUD, ARM/DISARM, RTL और लूइटर, मिशन प्लानर, MAVLink इंस्पेक्टर, लॉग विश्लेषण | [फ़्लाइट मैप](https://docs.uavmatrix.com/hi/uavcast-pro/flight-map/) |
| कनेक्टिविटी | ऑटोमैटिक APN वाले 4G/LTE मॉडेम, Fleet Manager VPN या आपका अपना Tailscale या ZeroTier नेटवर्क, डायनामिक DNS, Wi-Fi बनाम मॉडेम प्राथमिकता | [कनेक्टिविटी](https://docs.uavmatrix.com/hi/uavcast-pro/connectivity/) |
| RTK | NTRIP क्लाइंट, जो फ़्लाइट कंट्रोलर को RTCM3 सुधार भेजता है | [NTRIP / RTK](https://docs.uavmatrix.com/hi/uavcast-pro/flight-controller/ntrip-rtk/) |
| कस्टम डेटा | अपने सेंसर और स्क्रिप्ट को MAVLink में जोड़कर उनका चार्ट बनाएँ | [इंजेक्टर](https://docs.uavmatrix.com/hi/uavcast-pro/flight-controller/injectors/), [डेटा स्ट्रीम](https://docs.uavmatrix.com/hi/uavcast-pro/data-streams/) |

## आपको क्या चाहिए

- 64-बिट Linux कम्पेनियन कंप्यूटर (arm64 या amd64)। Raspberry Pi 3, 4, 5 और Zero 2 W आम चुनाव हैं; x86 मिनी PC भी चलते हैं, और UAVcast-Pro 6.5.3 से NVIDIA Jetson, Orange Pi और दूसरे arm64 बोर्ड भी। देखें [हार्डवेयर आवश्यकताएँ](https://docs.uavmatrix.com/hi/get-started/hardware-requirements/)।
- MAVLink फ़्लाइट कंट्रोलर: ArduPilot या PX4। फ़्लाइट मोड के बटन ArduPilot के मोड नामों का पालन करते हैं।
- [UAVmatrix स्टोर](https://uavmatrix.com/products/) से UAVcast-Pro लाइसेंस। देखें [लाइसेंसिंग और ऐक्टिवेशन](https://docs.uavmatrix.com/hi/get-started/license-activation/)।
- Wi-Fi की रेंज से बाहर उड़ान के लिए: 4G/LTE मॉडेम और डेटा SIM।

## अगले कदम

[क्विक स्टार्टताज़ा Raspberry Pi से Mission Planner या QGroundControl में टेलीमेट्री और वीडियो तक।](https://docs.uavmatrix.com/hi/get-started/quick-start/)[UAVcast-Pro इंस्टॉल करेंRaspberry Pi OS, Debian या Ubuntu (arm64 और amd64) पर एक कमांड से।](https://docs.uavmatrix.com/hi/get-started/installation/)[अपना लाइसेंस ऐक्टिवेट करेंडिवाइस पर ऐक्टिवेट करें, डिवाइस स्लॉट देखें और लाइसेंस को नए हार्डवेयर पर ले जाएँ।](https://docs.uavmatrix.com/hi/get-started/license-activation/)

Source: https://docs.uavmatrix.com/hi/get-started/overview/
