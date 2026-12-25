# क्विक स्टार्ट

> MAVLink फ़्लाइट कंट्रोलर को UAVcast-Pro से जोड़ें और Mission Planner या QGroundControl में टेलीमेट्री और लाइव वीडियो पाएँ, पहले आपके LAN पर, फिर 4G/LTE पर।

यह गाइड उस ड्रोन को लाइव टेलीमेट्री और वीडियो तक ले जाती है जिस पर UAVcast-Pro इंस्टॉल है, Mission Planner या QGroundControl में। आप पहले अपने लोकल नेटवर्क पर काम करेंगे, जहाँ गड़बड़ी की गुंजाइश कम है, और फिर 4G/LTE पर जाएँगे। लोकल हिस्सा लगभग 10 मिनट लेता है।

## शुरू करने से पहले

- UAVcast-Pro इंस्टॉल है और डिवाइस रीबूट हो चुका है। देखें [इंस्टॉलेशन](https://docs.uavmatrix.com/hi/get-started/installation/)।
- आपकी लाइसेंस कुंजी। देखें [लाइसेंसिंग और ऐक्टिवेशन](https://docs.uavmatrix.com/hi/get-started/license-activation/)।
- फ़्लाइट कंट्रोलर USB या TELEM पोर्ट से कम्पेनियन कंप्यूटर से जुड़ा है, और उसे बिजली मिल रही है।
- कैमरा जुड़ा है (वैकल्पिक)।
- Mission Planner या QGroundControl वाला लैपटॉप उसी **नेटवर्क** पर है जिस पर ड्रोन है। लैपटॉप का IP पता नोट करें (Windows पर `ipconfig`, Linux पर `ip a`, macOS पर **System Settings → Network**)।

## 1. लाइसेंस ऐक्टिवेट करें

> ड्रोन को ऐक्टिवेट करने के लिए UAVcast-Pro लाइसेंस चाहिए। UAVmatrix स्टोर से एक खरीदें।
>
> [UAVcast-Pro खरीदें](https://uavmatrix.com/hi/checkout) · [प्लान और कीमतें देखें](https://uavmatrix.com/hi/products)

1. ब्राउज़र में `http://<drone-ip>` खोलें। आप **“ऐप्लिकेशन”** पर पहुँचेंगे।
2. अपनी कुंजी **“लाइसेंस कुंजी दर्ज करें”** में चिपकाएँ और **“सत्यापित करें”** चुनें।

साइडबार खुल जाएगा। अब **“उपयोगकर्ता”** पर जाएँ, **“उपयोगकर्ता जोड़ें”** चुनें और एडमिन खाता बनाएँ, ताकि नेटवर्क पर किसी को भी वेब इंटरफ़ेस खुला न मिले।

## 2. फ़्लाइट कंट्रोलर जोड़ें

1. **“फ़्लाइट कंट्रोलर → कनेक्शन”** पर जाएँ।
2. **“लिंक प्रकार”** के तहत अपनी वायरिंग से मेल खाता **USB** या **“UART / सीरियल”** चुनें।
3. **“पोर्ट”** और **“बॉड रेट”** को **“स्वचालित”** पर रहने दें।
4. अगर स्टेटस पैनल में **“लिंक रुका”** लिखा है, तो **“कनेक्ट करें”** चुनें।
5. स्थिति **“कनेक्ट है”** होने का इंतज़ार करें। **“MAVLink जानकारी”** में वाहन का प्रकार, फ़्लाइट मोड, GPS और बैटरी भर जाएँगे, और ऊपरी बार में **“FC कनेक्ट है”** दिखेगा।

![फ़्लाइट कंट्रोलर का कनेक्शन पेज, USB पर कनेक्ट है, कनेक्शन जाँच के चार सफल चरण, और MAVLink इंस्पेक्टर](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/flight-controller.webp)

*फ़्लाइट कंट्रोलर → कनेक्शन, USB लिंक के काम करने की स्थिति में।*

अटके हुए हैं, **“डिवाइस का इंतज़ार”**, **“बॉड रेट पहचाना जा रहा है”** या **“कोई हार्टबीट नहीं”** पर? **“ऑटो-डिटेक्ट”** चुनें और **“कनेक्शन जाँच”** पैनल पढ़ें: वह सबसे पहली गड़बड़ी बताता है। ज़्यादा जानकारी के लिए [फ़्लाइट कंट्रोलर](https://docs.uavmatrix.com/hi/uavcast-pro/flight-controller/) देखें।

## 3. टेलीमेट्री और वीडियो अपने लैपटॉप पर भेजें

1. **“ग्राउंड स्टेशन”** पर जाएँ। वहाँ पहले से एक खाली गंतव्य कार्ड है।
2. **“नाम”** में कोई नाम लिखें, जैसे `Laptop`।
3. **“गंतव्य IP या होस्ट”** में अपने लैपटॉप का IPv4 पता डालें, जैसे `192.168.1.20`, और Enter दबाएँ। हरा निशान मतलब सेव हो गया।
4. **“टेलीमेट्री पोर्ट”** को `14550` और **“वीडियो पोर्ट”** को `5600` पर रहने दें।
5. **“टेलीमेट्री चालू करें”** चालू करें।
6. अगर आपके पास कैमरा है तो **“वीडियो चालू करें”** चालू करें।

फ़ील्ड छोड़ते ही अपने-आप सेव हो जाते हैं। कोई Save बटन नहीं है।

## 4. कैमरा शुरू करें

कैमरा न हो तो यह हिस्सा छोड़ दें।

1. **“कैमरा → कैमरा सेटिंग्स”** पर जाएँ।
2. **“कैमरा चालू करें?”** को **हाँ** पर सेट करें।
3. **CAM 1** स्लॉट पर क्लिक करें और अपना कैमरा चुनें, जैसे *Raspberry Pi Camera - imx708 (CSI)* या अपना USB वेबकैम।
4. **“कैमरा सेटिंग्स”** के नीचे कोई **“रिज़ॉल्यूशन”** चुनें। `1280x720` या आपके कैमरे में उसके सबसे करीब का आकार लें।
5. **“FPS चुनें”** को **“ऑटो”** पर और **“बिटरेट”** को `0` (ऑटो) पर रहने दें।
6. **“स्ट्रीम सेटिंग्स”** के नीचे **“लाइव प्रीव्यू चालू करें?”** पर टिक करें और **“शुरू करें”** चुनें। **“लाइव प्रीव्यू”** में तस्वीर दिखेगी।

## 5. अपना ग्राउंड स्टेशन खोलें

**QGroundControl**

QGroundControl डिफ़ॉल्ट रूप से UDP 14550 पर सुनता है, इसलिए ड्रोन कुछ सेकंड में अपने-आप दिख जाएगा।

वीडियो के लिए: **Q** आइकन → **Application Settings** → **Video** पर क्लिक करें (पुराने वर्शन में **General** के **Video** सेक्शन में)। **Source** को **UDP h.264 Video Stream** पर सेट करें और डिफ़ॉल्ट UDP पोर्ट `5600` रहने दें। वीडियो Fly view में दिखेगा।

**Mission Planner**

ऊपर दाईं ओर **UDP** चुनें, **Connect** दबाएँ और पोर्ट `14550` स्वीकार करें।

![Mission Planner का Flight Data व्यू UDP पर कनेक्ट है: ऊपर दाईं ओर कनेक्शन बॉक्स में UDP, लिंक UDP14550-1-QUADRO और DISCONNECT बटन दिख रहे हैं; HUD पर DISARMED, Unhealthy AHRS और GPS: No Fix दिख रहे हैं](https://docs.uavmatrix.com/img/screenshots/gcs/mission-planner--connected.webp)

*Mission Planner UDP 14550 पर कनेक्ट है: कनेक्शन बॉक्स (ऊपर दाईं ओर) में लिंक और DISCONNECT दिख रहा है। यह बेंच सेटअप है, बिना GPS के, इसीलिए HUD पर Unhealthy AHRS और GPS: No Fix आ रहा है।*

वीडियो के लिए: HUD पर राइट-क्लिक करें → **Video** → **Set GStreamer Source**, और यह डालें:

```text
udpsrc port=5600 caps="application/x-rtp, media=video, clock-rate=90000, encoding-name=H264, payload=96" ! rtpjitterbuffer ! rtph264depay ! avdec_h264 ! videoconvert ! video/x-raw,format=BGRA ! appsink name=outsink
```

स्क्रीनशॉट और समाधान वाले पूरे चरण: [Mission Planner](https://docs.uavmatrix.com/hi/uavcast-pro/ground-stations/mission-planner/), [QGroundControl](https://docs.uavmatrix.com/hi/uavcast-pro/ground-stations/qgroundcontrol/), [Android](https://docs.uavmatrix.com/hi/uavcast-pro/ground-stations/android/), और GStreamer के लिए [Windows](https://docs.uavmatrix.com/hi/uavcast-pro/ground-stations/gstreamer-windows/), [Linux](https://docs.uavmatrix.com/hi/uavcast-pro/ground-stations/gstreamer-linux/) या [macOS](https://docs.uavmatrix.com/hi/uavcast-pro/ground-stations/gstreamer-macos/).

> **Windows फ़ायरवॉल**
>
> Windows बाहर से आने वाले UDP को रोकता है, जब तक ऐप ने अपवाद न माँगा हो। अगर टेलीमेट्री या वीडियो नहीं आ रहा, तो Mission Planner या QGroundControl को **निजी और सार्वजनिक** नेटवर्क के लिए फ़ायरवॉल से अनुमति दें, या UDP 14550 और 5600 खोलें।

अब आपके लोकल नेटवर्क पर टेलीमेट्री और वीडियो मौजूद हैं। डैशबोर्ड की **“ग्राउंड स्टेशन”** पंक्ति में *भेजा जा रहा है · … पैकेट/सेकंड* दिखना चाहिए।

## 6. 4G/LTE पर उड़ान भरें

सेल्युलर नेटवर्क पर ड्रोन का ऐसा पता नहीं होता जिस तक आपका लैपटॉप पहुँच सके, इसलिए दोनों एक ही VPN से जुड़ते हैं। Fleet Manager VPN आपके लाइसेंस में शामिल है।

1. मॉडेम लगाएँ। **“मॉडेम”** में **“मॉडेम प्रकार”** को **HiLink** या **Traditional (PPP)** पर सेट करें। **“Access Point Name (वैकल्पिक)”** खाली छोड़ें: UAVcast-Pro APN खुद ढूँढ लेता है। देखें [सेल्युलर मॉडेम](https://docs.uavmatrix.com/hi/uavcast-pro/connectivity/cellular-modem/)।
2. [Fleet Manager](https://fleet-manager.uavmatrix.com/) में साइन इन करें, **“नेटवर्क”** खोलें और अगर **“VPN नेटवर्क सक्षम करें”** चालू नहीं है तो उसे चालू करें।
3. ड्रोन को पेयर करें: UAVcast-Pro में **“प्रबंधन → फ़्लीट मैनेजमेंट → Fleet Manager से कनेक्ट करें”** पर जाएँ, फिर Fleet Manager में **“फ़्लीट → डिवाइस पेयर करें”** के तहत कोड डालें। **“इस UAV के लिए VPN सक्षम करें”** टिक रहने दें।
4. लैपटॉप को VPN पर लाएँ: Tailscale इंस्टॉल करें और Fleet Manager के **“नेटवर्क”** पेज से **“GCS कनेक्शन कमांड”** चलाएँ, फिर लैपटॉप को **“ग्राउंड कंट्रोल स्टेशन (GCS)”** के रूप में चिह्नित करें।
5. **“नेटवर्क → स्ट्रीम बाइंडिंग”** में ड्रोन से लैपटॉप तक एक बाइंडिंग जोड़ें। Fleet Manager गंतव्य ड्रोन को भेजता है, और **“पोर्ट”** कॉलम बताता है कि किन पोर्ट पर सुनना है।
6. **“नेटवर्क”** पर **“मॉडेम प्राथमिकता (आउटडोर मोड)”** चुनें, ताकि Wi-Fi टूटने पर ट्रैफ़िक मॉडेम से जाए।

पूरा वॉकथ्रू: [4G पर विज़ुअल रेंज से बाहर उड़ान](https://docs.uavmatrix.com/hi/guides/bvlos-4g/)। क्या आपका अपना Tailscale या ZeroTier नेटवर्क पहले से है? तो उसके बजाय ड्रोन और लैपटॉप को उसी से जोड़ें और गंतव्य के रूप में लैपटॉप का VPN IP इस्तेमाल करें: देखें [VPN](https://docs.uavmatrix.com/hi/uavcast-pro/connectivity/vpn/)।

> **LTE पर उड़ने से पहले GCS फ़ेलसेफ़ सेट करें**
>
> सेल्युलर लिंक टूट सकते हैं। पक्का करें कि फ़्लाइट कंट्रोलर में GCS फ़ेलसेफ़ सेट है (ArduPilot पर `FS_GCS_ENABLE`, PX4 पर `NAV_DLL_ACT`)। ऊपरी बार में **“GCS फ़ेलसेफ़ चालू”** या **“GCS फ़ेलसेफ़ बंद”** दिखता है।

## अगले कदम

- [दो कैमरे, RC स्विचिंग और डुअल स्ट्रीम](https://docs.uavmatrix.com/hi/uavcast-pro/camera/multi-camera/)
- [हर उड़ान ड्रोन पर रिकॉर्ड करें](https://docs.uavmatrix.com/hi/uavcast-pro/camera/recordings/)
- [NTRIP के ज़रिए 4G पर RTK सुधार](https://docs.uavmatrix.com/hi/uavcast-pro/flight-controller/ntrip-rtk/)
- [ड्रोन को Fleet Manager से पेयर करें](https://docs.uavmatrix.com/hi/uavcast-pro/fleet-pairing/)

Source: https://docs.uavmatrix.com/hi/get-started/quick-start/
