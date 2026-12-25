# QGroundControl

> Windows, macOS या Linux पर QGroundControl में UAVcast-Pro की टेलीमेट्री और लाइव H.264 वीडियो पाएँ: UDP 14550 पर अपने आप कनेक्शन, पोर्ट 5600 पर UDP h.264 वीडियो सोर्स, लो लेटेंसी मोड और समाधान।

QGroundControl डिफ़ॉल्ट रूप से UDP पोर्ट 14550 पर MAVLink सुनता है, इसलिए UAVcast-Pro का ड्रोन टेलीमेट्री आते ही दिख जाता है। वीडियो के लिए **Source** को एक बार **UDP h.264 Video Stream** पर पोर्ट 5600 के साथ सेट करें। QGroundControl में GStreamer पहले से बना है, इसलिए और कुछ इंस्टॉल नहीं करना। यह Windows, macOS और Linux पर एक जैसा चलता है। टैबलेट के लिए [Android](https://docs.uavmatrix.com/hi/uavcast-pro/ground-stations/android/) देखें।

## शुरू करने से पहले

- ड्रोन पर [ग्राउंड स्टेशन](https://docs.uavmatrix.com/hi/uavcast-pro/ground-stations/) में इस कंप्यूटर के IP एड्रेस (4G पर VPN एड्रेस) वाला डेस्टिनेशन हो, **टेलीमेट्री चालू करें** चालू हो, और वीडियो के लिए **वीडियो चालू करें** भी चालू हो।
- **कैमरा → कैमरा सेटिंग्स** पर कैमरा स्ट्रीमिंग चालू हो।
- [qgroundcontrol.com](https://qgroundcontrol.com/) से QGroundControl।

## टेलीमेट्री

QGroundControl शुरू करें। पहला पैकेट आने के कुछ सेकंड में वाहन दिख जाता है, और टूलबार में उसकी फ़्लाइट मोड और बैटरी दिखती है।

![ArduPilot वाहन से जुड़ा QGroundControl Fly व्यू: टूलबार में Not Ready और Stabilize, मैप पर पाँच-वेपॉइंट मिशन और वाहन के लिए No GPS Lock, और नीचे बाएँ कोने में वीडियो विंडो जिसमें WAITING FOR VIDEO दिख रहा है](https://docs.uavmatrix.com/img/screenshots/gcs/qgroundcontrol--fly-view.webp)

*टेलीमेट्री काम कर रही है: टूलबार में वाहन की स्थिति और फ़्लाइट मोड (Not Ready, Stabilize) दिख रहे हैं। यह GPS के बिना एक बेंच सेटअप है, इसलिए No GPS Lock for Vehicle दिख रहा है। वीडियो विंडो (नीचे बाएँ) तब तक WAITING FOR VIDEO दिखाती है, जब तक नीचे वीडियो सेट न हो।*

कुछ नहीं दिख रहा? जाँचें कि अपने आप होने वाला UDP कनेक्शन चालू है: **Q** आइकन → **Application Settings**, फिर **AutoConnect to the following devices** → **UDP** टिक (डिफ़ॉल्ट)। QGroundControl के वर्ज़न के हिसाब से AutoConnect की सूची **Comm Links** पेज पर या **General** पेज पर होती है। अगर ड्रोन पर आपने **टेलीमेट्री पोर्ट** 14550 से अलग सेट किया है, तो इसके बजाय लिंक जोड़ें: **Application Settings** → **Comm Links** → **Add**, **UDP** चुनें, अपना पोर्ट डालें, फिर **Connect**।

## वीडियो

1. ऊपर-बाएँ कोने में **Q** आइकन दबाएँ → **Application Settings**।
2. **Video** पेज खोलें। पुराने वर्ज़न में वीडियो **General** पेज पर **Video** सेक्शन में होता है।
3. **Source** को **UDP h.264 Video Stream** पर सेट करें।
4. UDP एड्रेस जाँचें। डिफ़ॉल्ट `0.0.0.0:5600` पोर्ट 5600 सुनता है, जो ड्रोन के डिफ़ॉल्ट **वीडियो पोर्ट** से मेल खाता है। अगर ड्रोन पर **वीडियो पोर्ट** बदला है, तो यहाँ वही पोर्ट डालें। नए वर्ज़न में फ़ील्ड का नाम **UDP URL** है; पुराने वर्ज़न में **UDP Port** नंबर दिखता है।
5. **Fly** व्यू पर लौटें। वीडियो कोने की छोटी विंडो में दिखेगा। उस पर क्लिक करें, तो वीडियो और मैप की जगह बदल जाती है।

*QGroundControl Application Settings का चित्र: Video पेज, जिसमें Source UDP h.264 Video Stream पर है, UDP पता 0.0.0.0:5600 है और Low Latency Mode है।*

*चित्र QGroundControl, सरल रूप में। (1) Q आइकन → Application Settings, (2) Video, (3) Source UDP h.264 Video Stream, (4) UDP URL में पोर्ट 5600।*

### लो लेटेंसी मोड

उन्हीं वीडियो सेटिंग्स में **Low Latency Mode** चालू करें। तब QGroundControl देर से आने वाले फ़्रेम बफ़र करने के बजाय छोड़ देता है, जिससे अच्छे लिंक पर देरी साफ़ कम होती है। कमज़ोर 4G लिंक पर इससे तस्वीर अटक सकती है। ऐसा हो तो इसे फिर से बंद करें।

## फ़ायरवॉल

- **Windows**: Windows पूछे तो QGroundControl को **Private** और **Public** दोनों नेटवर्क पर अनुमति दें। VPN एडैप्टर (ZeroTier, Tailscale) अक्सर Public माने जाते हैं। पोर्ट हाथ से खोलने के लिए देखें [Mission Planner: Windows फ़ायरवॉल](https://docs.uavmatrix.com/hi/uavcast-pro/ground-stations/mission-planner/#allow-mission-planner-through-the-windows-firewall)। वही नियम लागू होते हैं।
- **macOS**: macOS पूछे तो QGroundControl के लिए आने वाले कनेक्शन की अनुमति दें।
- **Linux**: अगर `ufw` चालू है, तो `sudo ufw allow 14550/udp` और `sudo ufw allow 5600:5602/udp` चलाएँ।

## दूसरा कैमरा और ऑडियो

QGroundControl एक वीडियो स्ट्रीम चलाता है। [डुअल स्ट्रीम](https://docs.uavmatrix.com/hi/uavcast-pro/camera/multi-camera/) चालू होने पर कैमरा 2 पोर्ट 5601 पर जाता है। उसे देखने के लिए UDP पोर्ट को `5601` करें, या कैमरा 2 को QGroundControl के साथ किसी GStreamer विंडो में खोलें ([Windows](https://docs.uavmatrix.com/hi/uavcast-pro/ground-stations/gstreamer-windows/), [Linux](https://docs.uavmatrix.com/hi/uavcast-pro/ground-stations/gstreamer-linux/), [macOS](https://docs.uavmatrix.com/hi/uavcast-pro/ground-stations/gstreamer-macos/))।

QGroundControl ऑडियो नज़रअंदाज़ करता है। उसे वीडियो पोर्ट + 2 (`5602`) पर GStreamer से चलाएँ।

## आम समस्याएँ

| लक्षण | कारण और समाधान |
| --- | --- |
| *Waiting For Vehicle Connection* | इस कंप्यूटर तक टेलीमेट्री नहीं पहुँच रही। डेस्टिनेशन IP (4G पर VPN IP), **टेलीमेट्री चालू करें** और फ़ायरवॉल जाँचें। |
| टेलीमेट्री चलती है, वीडियो विंडो कहती है कि वीडियो नहीं है | **वीडियो चालू करें** बंद है, कैमरा नहीं चल रहा, सोर्स **UDP h.264 Video Stream** नहीं है, या UDP 5600 ब्लॉक है। |
| 4G पर वीडियो आता है, फिर जम जाता है | पैकेट लॉस। ड्रोन पर बिटरेट कम करें, **स्ट्रीम रिकवरी दर** को 15–30 फ़्रेम पर सेट करें, और **Low Latency Mode** बंद करें। |
| वाहन दो बार दिखता है | दो डेस्टिनेशन इसी कंप्यूटर की तरफ़ हैं, या दूसरा लिंक ऑटो-कनेक्ट को दोहराता है। एक हटाएँ। |
| GStreamer टेस्ट शुरू करते ही वीडियो रुक जाता है | एक UDP पोर्ट पर एक समय में सिर्फ़ एक प्रोग्राम सुन सकता है। इनमें से एक बंद करें। |

और जाँच के लिए: [QGroundControl या Mission Planner में वीडियो नहीं](https://docs.uavmatrix.com/hi/troubleshooting/no-video-in-gcs/)।

Source: https://docs.uavmatrix.com/hi/uavcast-pro/ground-stations/qgroundcontrol/
