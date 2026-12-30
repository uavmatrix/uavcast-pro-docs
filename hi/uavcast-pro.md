# UAVcast-Pro

> UAVcast-Pro वेब इंटरफ़ेस का संदर्भ: डैशबोर्ड, फ़्लाइट कंट्रोलर, फ़्लाइट मैप, ग्राउंड स्टेशन, कैमरा, मॉडेम, VPN, Fleet Manager पेयरिंग, उपयोगकर्ता और सेटिंग्स।

इस भाग में UAVcast-Pro के वेब इंटरफ़ेस का हर पेज समझाया गया है, ऐप्लिकेशन के साइडबार के क्रम में। हर पेज बताता है कि वह स्क्रीन किसलिए है, उसे कैसे सेट करें, और हर सेटिंग अपने डिफ़ॉल्ट मान के साथ दी गई है। UAVcast-Pro में नए हैं? [क्विक स्टार्ट](https://docs.uavmatrix.com/hi/get-started/quick-start/) से शुरू करें।

## ऑपरेशन

[डैशबोर्डफ़्लाइट कंट्रोलर, GPS, लिंक, वीडियो और बिजली की सेहत एक नज़र में।](https://docs.uavmatrix.com/hi/uavcast-pro/dashboard/)[डेटा स्ट्रीमकिसी भी MAVLink या सेंसर मान के लिए अपने लाइव डैशबोर्ड।](https://docs.uavmatrix.com/hi/uavcast-pro/data-streams/)[फ़्लाइट कंट्रोलरUSB या UART लिंक, अपने-आप पोर्ट और बॉड रेट पहचान के साथ, NTRIP/RTK और इंजेक्टर।](https://docs.uavmatrix.com/hi/uavcast-pro/flight-controller/)[फ़्लाइट मैपलाइव मैप, कॉकपिट HUD, ARM/DISARM, मोड, मिशन, रेडियो, इंस्पेक्टर और लॉग विश्लेषण।](https://docs.uavmatrix.com/hi/uavcast-pro/flight-map/)[ग्राउंड स्टेशन और वीडियोडेस्टिनेशन, और Mission Planner, QGroundControl, GStreamer, Android व VLC के चरण-दर-चरण सेटअप।](https://docs.uavmatrix.com/hi/uavcast-pro/ground-stations/)

## कनेक्टिविटी

[मॉडेमHiLink और पारंपरिक 4G/LTE मॉडेम, ऑटोमैटिक APN के साथ।](https://docs.uavmatrix.com/hi/uavcast-pro/connectivity/cellular-modem/)[वर्चुअल प्राइवेट नेटवर्कआपका अपना Tailscale या ZeroTier नेटवर्क, ताकि टेलीमेट्री और वीडियो 4G पर चलें।](https://docs.uavmatrix.com/hi/uavcast-pro/connectivity/vpn/)[डायनामिक DNSहोस्टनेम को ड्रोन के पब्लिक IP से जोड़े रखें।](https://docs.uavmatrix.com/hi/uavcast-pro/connectivity/dynamic-dns/)[नेटवर्कइंटरफ़ेस और Wi-Fi बनाम मॉडेम प्राथमिकता।](https://docs.uavmatrix.com/hi/uavcast-pro/connectivity/networks/)

## मीडिया

[कैमरा सेटिंग्सCSI और USB कैमरे, रिज़ॉल्यूशन, बिटरेट, UDP पर कम देरी वाला H.264।](https://docs.uavmatrix.com/hi/uavcast-pro/camera/)[दो कैमरेRC चैनल से कैमरा बदलना या ड्यूल स्ट्रीम।](https://docs.uavmatrix.com/hi/uavcast-pro/camera/multi-camera/)[ऑडियोप्रीव्यू में और ग्राउंड स्टेशनों तक माइक की आवाज़।](https://docs.uavmatrix.com/hi/uavcast-pro/camera/audio/)[रिकॉर्डिंगड्रोन पर वीडियो और टेलीमेट्री रिकॉर्ड, उड़ान समीक्षा के साथ।](https://docs.uavmatrix.com/hi/uavcast-pro/camera/recordings/)

## प्रबंधन

[फ़्लीट मैनेजमेंटड्रोन को UAVmatrix Fleet Manager से पेयर करें।](https://docs.uavmatrix.com/hi/uavcast-pro/fleet-pairing/)[उपयोगकर्ताएडमिन लॉगिन और केवल-पढ़ने वाले उपयोगकर्ता।](https://docs.uavmatrix.com/hi/uavcast-pro/users/)[ऐप्लिकेशनपोर्ट, भाषा, सपोर्ट के लिए लॉग, डेटाबेस का बैकअप और रीस्टोर।](https://docs.uavmatrix.com/hi/uavcast-pro/application-settings/)

## पोर्ट एक नज़र में

| पोर्ट | दिशा | इस्तेमाल |
| --- | --- | --- |
| TCP 80 | ब्राउज़र → ड्रोन | वेब इंटरफ़ेस (बदला जा सकता है) और HTTP इंजेक्टर |
| UDP 14550 | ड्रोन → ग्राउंड स्टेशन | MAVLink टेलीमेट्री (हर डेस्टिनेशन पर, बदला जा सकता है) |
| UDP 5600 | ड्रोन → ग्राउंड स्टेशन | वीडियो, कैमरा 1 (हर डेस्टिनेशन पर, बदला जा सकता है) |
| UDP 5601 | ड्रोन → ग्राउंड स्टेशन | वीडियो, कैमरा 2 ड्यूल स्ट्रीम के साथ (डिफ़ॉल्ट रूप से वीडियो पोर्ट + 1) |
| UDP 5602 | ड्रोन → ग्राउंड स्टेशन | ऑडियो (वीडियो पोर्ट + 2) |
| TCP 8889, UDP 8189 | ब्राउज़र → ड्रोन | लाइव प्रीव्यू (WebRTC सिग्नलिंग और मीडिया) |
| TCP 8883 | ड्रोन → Fleet Manager | Fleet Manager कनेक्शन (TLS पर MQTT) |
| TCP 2101 | ड्रोन → NTRIP caster | RTK सुधार (caster का पोर्ट) |
| UDP 14600 | सेंसर → ड्रोन | UDP इंजेक्टर (डिफ़ॉल्ट, बदला जा सकता है) |

Source: https://docs.uavmatrix.com/hi/uavcast-pro/
