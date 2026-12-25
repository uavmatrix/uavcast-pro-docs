# Mission Planner

> UAVcast-Pro ड्रोन को Mission Planner से जोड़ें: UDP 14550 पर MAVLink, सही GStreamer सोर्स के साथ HUD में लाइव H.264 वीडियो, Windows फ़ायरवॉल, दूसरा कैमरा और आम गलतियाँ।

Mission Planner UAVcast-Pro की टेलीमेट्री UDP पोर्ट 14550 पर लेता है, और लाइव वीडियो अपने HUD में पोर्ट 5600 के GStreamer सोर्स से दिखाता है। टेलीमेट्री के लिए बस एक क्लिक लगता है। वीडियो के लिए एक पाइपलाइन एक बार चिपकानी होती है, जिसे Mission Planner याद रखता है।

## शुरू करने से पहले

- ड्रोन पर [ग्राउंड स्टेशन](https://docs.uavmatrix.com/hi/uavcast-pro/ground-stations/) में एक डेस्टिनेशन हो, जिसमें इस PC का IP एड्रेस हो (4G पर VPN एड्रेस), **टेलीमेट्री चालू करें** चालू हो, और वीडियो के लिए **वीडियो चालू करें** भी चालू हो।
- **कैमरा → कैमरा सेटिंग्स** पर कैमरा स्ट्रीमिंग चालू हो।
- Windows पर अपडेटेड Mission Planner हो। इस PC का IP Command Prompt में `ipconfig` से पता करें।

## टेलीमेट्री कनेक्ट करें

1. Mission Planner के ऊपर-दाएँ कोने में कनेक्शन ड्रॉप-डाउन से **UDP** चुनें। बॉड रेट नज़रअंदाज़ होती है।
2. **Connect** चुनें।
3. जब listen पोर्ट पूछे, तो `14550` रहने दें (या ड्रोन पर आपने जो **टेलीमेट्री पोर्ट** सेट किया है) और **OK** चुनें।
4. Mission Planner पैरामीटर डाउनलोड करता है, और ड्रोन मैप पर दिखता है।

![Mission Planner का Flight Data व्यू UDP पर कनेक्टेड: ऊपर-दाएँ कनेक्शन बॉक्स में UDP दिख रहा है, लिंक UDP14550-1-QUADRO और DISCONNECT बटन है; HUD में DISARMED, Unhealthy AHRS और GPS: No Fix दिख रहे हैं](https://docs.uavmatrix.com/img/screenshots/gcs/mission-planner--connected.webp)

*कनेक्टेड। ऊपर-दाएँ बॉक्स में UDP और लिंक UDP14550-1-QUADRO दिख रहे हैं, और बटन अब DISCONNECT लिखता है। यह GPS के बिना एक बेंच सेटअप है, इसलिए HUD में DISARMED, Unhealthy AHRS और GPS: No Fix दिख रहा है।*

## HUD में वीडियो दिखाएँ

1. HUD (कृत्रिम क्षितिज) पर राइट-क्लिक करें और **Video → Set GStreamer Source** चुनें।

2. यह पाइपलाइन चिपकाएँ और **OK** चुनें:

   ```text
   udpsrc port=5600 caps="application/x-rtp, media=video, clock-rate=90000, encoding-name=H264, payload=96" ! rtpjitterbuffer ! rtph264depay ! avdec_h264 ! videoconvert ! video/x-raw,format=BGRA ! appsink name=outsink
   ```

3. कुछ सेकंड में वीडियो HUD की पृष्ठभूमि की जगह ले लेता है। उड़ान का डेटा उसके ऊपर रहता है।

*Mission Planner का चित्र: HUD पर राइट-क्लिक मेन्यू, जिसमें Video चुना है और उसके सबमेन्यू में Set GStreamer Source।*

*चित्र Mission Planner, सरल रूप में। (1) HUD पर राइट-क्लिक करें, (2) Video, (3) Set GStreamer Source, फिर पाइपलाइन चिपकाएँ।*

Mission Planner HUD के लिए अपनी GStreamer कॉपी इस्तेमाल करता है, इसलिए इसके लिए [Windows पर GStreamer](https://docs.uavmatrix.com/hi/uavcast-pro/ground-stations/gstreamer-windows/) का अलग इंस्टॉल ज़रूरी नहीं है। अगर Mission Planner GStreamer डाउनलोड करने को कहे, तो उसे डाउनलोड करने दें।

पाइपलाइन का आखिरी हिस्सा बिल्कुल वैसा ही रखें: तस्वीर बनाने के लिए Mission Planner को `video/x-raw,format=BGRA ! appsink name=outsink` चाहिए। सिर्फ़ पोर्ट बदलें।

### कम लेटेंसी

`rtpjitterbuffer` देर से आने वाले पैकेट को सुचारु करता है, जिसकी कीमत लगभग 200 ms की देरी है। अच्छे लिंक पर आप इसे कम कर सकते हैं:

```text
udpsrc port=5600 caps="application/x-rtp, media=video, clock-rate=90000, encoding-name=H264, payload=96" ! rtpjitterbuffer latency=0 ! rtph264depay ! avdec_h264 ! videoconvert ! video/x-raw,format=BGRA ! appsink name=outsink sync=false
```

कमज़ोर 4G लिंक पर डिफ़ॉल्ट जिटर बफ़र रखें। तस्वीर कम टूटती है।

## Windows फ़ायरवॉल से Mission Planner को अनुमति दें

Windows पहली बार पूछता है जब Mission Planner नेटवर्क पर सुनना शुरू करता है। इसे **Private** और **Public** दोनों नेटवर्क पर अनुमति दें। ZeroTier या Tailscale एडैप्टर अक्सर **Public** मान लिए जाते हैं, इसलिए सिर्फ़ Private पर टिक करने से VPN ब्लॉक हो जाता है।

अगर आपने यह प्रॉम्प्ट बंद कर दिया था, तो एक administrator PowerShell में पोर्ट खोलें:

```powershell
New-NetFirewallRule -DisplayName "UAVcast-Pro telemetry" -Direction Inbound -Protocol UDP -LocalPort 14550 -Action Allow
New-NetFirewallRule -DisplayName "UAVcast-Pro video" -Direction Inbound -Protocol UDP -LocalPort 5600-5602 -Action Allow
```

## दूसरा कैमरा (डुअल स्ट्रीम)

[डुअल स्ट्रीम](https://docs.uavmatrix.com/hi/uavcast-pro/camera/multi-camera/) चालू होने पर कैमरा 2 **वीडियो पोर्ट (कैमरा 2)** पर जाता है, डिफ़ॉल्ट रूप से `5601`। Mission Planner के HUD में एक ही सोर्स दिखता है। कैमरा 2 चाहिए तो HUD का सोर्स पोर्ट 5601 पर बदलें, या कैमरा 2 को अलग GStreamer विंडो में देखें: देखें [Windows पर GStreamer](https://docs.uavmatrix.com/hi/uavcast-pro/ground-stations/gstreamer-windows/)।

ऑडियो (वीडियो पोर्ट + 2) Mission Planner नज़रअंदाज़ करता है। उसे GStreamer से चलाएँ।

## आम समस्याएँ

| लक्षण | कारण और समाधान |
| --- | --- |
| Wi-Fi पर कनेक्ट होता है, 4G पर नहीं | डेस्टिनेशन LAN IP इस्तेमाल करता है। इस PC का VPN IP इस्तेमाल करें। |
| *No heartbeat packets received* | ड्रोन इस PC पर नहीं भेज रहा: गलत IP, **टेलीमेट्री चालू करें** बंद है, या फ़ायरवॉल UDP 14550 ब्लॉक कर रहा है। |
| टेलीमेट्री चलती है, HUD काला रहता है | इस डेस्टिनेशन के लिए **वीडियो चालू करें** बंद है, कैमरा नहीं चल रहा, या UDP 5600 ब्लॉक है। [Windows पर GStreamer](https://docs.uavmatrix.com/hi/uavcast-pro/ground-stations/gstreamer-windows/) से जाँचें। |
| वीडियो जम जाता है या धूसर होकर बिगड़ता है | पैकेट लॉस। ड्रोन पर बिटरेट कम करें और **स्ट्रीम रिकवरी दर** को 15–30 फ़्रेम पर सेट करें। |
| दूसरा प्रोग्राम खुलते ही वीडियो रुक जाता है | एक UDP पोर्ट पर एक समय में सिर्फ़ एक प्रोग्राम सुन सकता है। 5600 इस्तेमाल करने वाली GStreamer विंडो या QGroundControl बंद करें। |

और जाँच के लिए: [QGroundControl या Mission Planner में वीडियो नहीं](https://docs.uavmatrix.com/hi/troubleshooting/no-video-in-gcs/) और [ग्राउंड स्टेशन में टेलीमेट्री नहीं](https://docs.uavmatrix.com/hi/troubleshooting/no-telemetry-in-gcs/)।

Source: https://docs.uavmatrix.com/hi/uavcast-pro/ground-stations/mission-planner/
