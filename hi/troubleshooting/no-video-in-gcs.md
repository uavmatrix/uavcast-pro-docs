# QGroundControl या Mission Planner में वीडियो नहीं दिख रहा

> टेलीमेट्री आ रही है, पर QGroundControl या Mission Planner में वीडियो काला है? कैमरा, वीडियो चालू करें, गंतव्य IP, UDP 5600 और GCS जाँचें।

टेलीमेट्री आ रही है और ड्रोन मैप पर दिख रहा है, पर वीडियो वाला हिस्सा काला रहता है, या QGroundControl की वीडियो विंडो **WAITING FOR VIDEO** लिखती है। जाँच क्रम से करें। ज़्यादातर मामले जाँच 2 या 3 से सुलझ जाते हैं।

![ArduPilot वाहन से जुड़ा QGroundControl का Fly view: टूलबार में Not Ready और Stabilize, मैप पर पाँच वेपॉइंट का मिशन, वाहन के लिए No GPS Lock, और नीचे बाएँ कोने की वीडियो विंडो में WAITING FOR VIDEO](https://docs.uavmatrix.com/img/screenshots/gcs/qgroundcontrol--fly-view.webp)

*QGroundControl में लक्षण: टेलीमेट्री आ रही है (टूलबार में Not Ready और Stabilize; No GPS Lock, क्योंकि इस बेंच सेटअप में GPS नहीं है), पर नीचे बाएँ कोने की वीडियो विंडो में WAITING FOR VIDEO लिखा है।*

| आप क्या देखते हैं | संभावित कारण | यहाँ से शुरू करें |
| --- | --- | --- |
| GCS में और UAVcast-Pro के लाइव प्रीव्यू में वीडियो काला है | ड्रोन पर कैमरा नहीं चल रहा | [जाँच 1](https://docs.uavmatrix.com/hi/troubleshooting/no-video-in-gcs/#check-1) |
| लाइव प्रीव्यू चलता है, ग्राउंड स्टेशन काला रहता है | इस ग्राउंड स्टेशन के लिए वीडियो चालू करें बंद है, या IP गलत है | [जाँच 2](https://docs.uavmatrix.com/hi/troubleshooting/no-video-in-gcs/#check-2) |
| घर पर Wi-Fi पर चला, 4G पर काला | गंतव्य VPN IP की जगह लोकल IP इस्तेमाल करता है | [जाँच 2](https://docs.uavmatrix.com/hi/troubleshooting/no-video-in-gcs/#check-2) |
| सब कुछ सही लगता है, फिर भी Windows पर काला | फ़ायरवॉल UDP पोर्ट 5600 पर आने वाले ट्रैफ़िक को रोक रहा है | [जाँच 3](https://docs.uavmatrix.com/hi/troubleshooting/no-video-in-gcs/#check-3) |
| QGroundControl में वीडियो दिखता है, Mission Planner में नहीं | Mission Planner में कोई GStreamer सोर्स सेट नहीं है | [जाँच 4](https://docs.uavmatrix.com/hi/troubleshooting/no-video-in-gcs/#check-4) |

## जाँच 1: पक्का करें कि ड्रोन पर कैमरा स्ट्रीम कर रहा है

अगर ड्रोन वीडियो नहीं बना रहा, तो कोई भी ग्राउंड स्टेशन सेटिंग मदद नहीं करेगी।

1. UAVcast-Pro का वेब इंटरफ़ेस खोलें और **कैमरा → कैमरा सेटिंग्स** पर जाएँ।
2. जाँचें कि **कैमरा चालू करें?** **हाँ** पर है और **कैमरा चुनें** में एक कैमरा चुना हुआ है।
3. जाँचें कि कैमरा चल रहा है: डैशबोर्ड की **वीडियो** पंक्ति में **चल रहा है** लिखा होना चाहिए। अगर वह रुका है, तो कैमरा पेज पर **शुरू करें** दबाएँ (कैमरा चलते समय बटन पर **रीस्टार्ट करें** लिखा होता है)।
4. **लाइव प्रीव्यू चालू करें?** वाला विकल्प चालू करें और **लाइव प्रीव्यू** देखें। अगर तस्वीर दिखती है, तो कैमरा काम कर रहा है और आप जाँच 2 पर जा सकते हैं।
5. अगर **कैमरा चुनें** में **कोई कैमरा उपलब्ध नहीं** लिखा है, तो [कैमरा नहीं मिल रहा](https://docs.uavmatrix.com/hi/troubleshooting/camera-not-detected/) पर जाएँ।

![UAVcast-Pro का कैमरा सेटिंग्स पेज, CAM 1 चालू है और लाइव प्रीव्यू पैनल में No Video Available दिख रहा है](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/camera.webp)

*कैमरा → कैमरा सेटिंग्स, CAM 1 चालू है। जब तक लाइव प्रीव्यू चालू करें? चालू नहीं होता, लाइव प्रीव्यू में No Video Available दिखता है।*

> **प्रीव्यू ग्राउंड स्टेशन वाली स्ट्रीम नहीं है**
>
> ब्राउज़र प्रीव्यू बिल्ट-इन मीडिया सर्वर से होकर जाता है (पोर्ट 8889 पर WebRTC)। ग्राउंड स्टेशन को UDP पर एक अलग H.264 स्ट्रीम मिलती है। काम करता प्रीव्यू साबित करता है कि कैमरा चलता है, पर यह साबित नहीं करता कि UDP स्ट्रीम आपके लैपटॉप तक पहुँचती है।

अगर कैमरा पेज के **कार्रवाई लॉग** में लिखा हो कि कैमरा किसी रिज़ॉल्यूशन को *does not support* करता है, तो **रिज़ॉल्यूशन** में कोई दूसरी वैल्यू चुनें। UAVcast-Pro सबसे बड़ा समर्थित आकार ले लेता है और लॉग में लिखता है कि उसने कौन-सा इस्तेमाल किया।

## जाँच 2: ग्राउंड स्टेशन का गंतव्य जाँचें

UAVcast-Pro वीडियो सिर्फ़ उन गंतव्यों पर भेजता है जहाँ वीडियो चालू है। टेलीमेट्री और वीडियो के अलग स्विच हैं, और **नए गंतव्य पर दोनों बंद होते हैं**।

1. **ग्राउंड स्टेशन** पर जाएँ और उस कंप्यूटर का कार्ड ढूँढें जिस पर आपका ग्राउंड स्टेशन चलता है।
2. पक्का करें कि **एंडपॉइंट चालू करें** और **वीडियो चालू करें**, दोनों चालू हों।
3. **गंतव्य IP या होस्ट** जाँचें। यह ड्रोन से दिखने वाले ग्राउंड स्टेशन कंप्यूटर का IPv4 पता होना चाहिए। होस्टनेम स्वीकार नहीं होते।
4. जाँचें कि **वीडियो पोर्ट** `5600` है, या वह पोर्ट जिस पर आपका ग्राउंड स्टेशन सुनता है।
5. फ़ील्ड तब सहेजे जाते हैं जब आप उन्हें छोड़ते हैं या Enter दबाते हैं। हरा टिक सहेजने की पुष्टि करता है।

![वीडियो पोर्ट 5600 और वीडियो चालू करें स्विच चालू है](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/ground-control--video-enabled.webp)

*ग्राउंड स्टेशन: वीडियो चालू वाला गंतव्य, वीडियो पोर्ट 5600 के साथ।*

> **4G पर उड़ रहे हैं? VPN IP इस्तेमाल करें**
>
> मोबाइल लिंक पर ड्रोन आपके लैपटॉप का लोकल पता (जैसे `192.168.1.20`) नहीं पहुँच सकता। वह पता इस्तेमाल करें जो आपके लैपटॉप को VPN पर मिला है (Fleet Manager VPN, Tailscale या ZeroTier)। Windows पर `ipconfig` चलाएँ और Tailscale या ZeroTier एडैप्टर ढूँढें।

Fleet Manager इस्तेमाल कर रहे हैं? स्ट्रीम बाइंडिंग जोड़ने पर गंतव्य आपके लिए बन जाते हैं, और एक ही ग्राउंड स्टेशन पर हर अतिरिक्त ड्रोन को अपने पोर्ट मिलते हैं। बाइंडिंग पर दिखाया गया वीडियो पोर्ट देखें, 5600 नहीं। देखें [स्ट्रीम बाइंडिंग](https://docs.uavmatrix.com/hi/fleet-manager/network/stream-bindings/)।

## जाँच 3: फ़ायरवॉल में UDP 5600 की अनुमति दें

वीडियो आने वाले UDP ट्रैफ़िक के रूप में आता है। Windows पर यह डिफ़ॉल्ट रूप से ब्लॉक होता है, भले ही टेलीमेट्री पहुँच रही हो, क्योंकि ग्राउंड स्टेशन ने उसके लिए अपवाद माँगा था।

**Windows**

**PowerShell as Administrator** खोलें और यह चलाएँ:

```powershell
New-NetFirewallRule -DisplayName "UAV Video" -Direction Inbound -Protocol UDP -LocalPort 5600 -Action Allow
New-NetFirewallRule -DisplayName "MAVLink Telemetry" -Direction Inbound -Protocol UDP -LocalPort 14550 -Action Allow
```

ZeroTier और Tailscale एडैप्टर अक्सर *Public* नेटवर्क माने जाते हैं। इस तरह बनाया गया नियम सभी प्रोफ़ाइल पर लागू होता है।

**Linux**

```bash
sudo ufw allow 5600/udp comment 'UAV Video'
sudo ufw allow 14550/udp comment 'MAVLink Telemetry'
```

**macOS**

macOS फ़ायरवॉल उन ऐप्स के लिए आने वाले UDP ट्रैफ़िक की अनुमति देता है जिन्हें आप मंज़ूरी देते हैं। अगर QGroundControl के पहली बार शुरू होने पर आपने *मना करें* दबाया था, तो **System Settings → Network → Firewall → Options** में उसे दोबारा अनुमति दें।

## जाँच 4: ग्राउंड स्टेशन में वीडियो सेट करें

**QGroundControl**

1. **Q** आइकन पर क्लिक करें, फिर **Application Settings**।
2. वीडियो सेटिंग्स खोलें (**Video**, या पुराने वर्शन में **General → Video**)।
3. **Source** को **UDP h.264 Video Stream** पर सेट करें, और जाँचें कि UDP पता पोर्ट `5600` इस्तेमाल करता है (नए वर्शन में **UDP URL** `0.0.0.0:5600`, पुराने में **UDP Port** `5600`)।
4. Fly view पर लौटें। कुछ सेकंड में वीडियो टाइल पर तस्वीर दिखनी चाहिए।

**Mission Planner**

Mission Planner वीडियो HUD में दिखाता है। अगर वह काला रहता है, तो सोर्स हाथ से सेट करें:

1. HUD पर राइट-क्लिक करें और **Video → Set GStreamer Source** चुनें।
2. नीचे दी गई पाइपलाइन चिपकाएँ और पुष्टि करें:

```text
udpsrc port=5600 caps="application/x-rtp, media=video, clock-rate=90000, encoding-name=H264, payload=96" ! rtpjitterbuffer ! rtph264depay ! avdec_h264 ! videoconvert ! video/x-raw,format=BGRA ! appsink name=outsink
```

## जाँच 5: ग्राउंड स्टेशन के बिना स्ट्रीम जाँचें

इससे ग्राउंड स्टेशन सॉफ़्टवेयर बीच से हट जाता है। अगर वीडियो वाली विंडो खुलती है, तो ड्रोन, नेटवर्क और फ़ायरवॉल ठीक हैं, और समस्या GCS की सेटिंग में है।

```bash
gst-launch-1.0 -v udpsrc port=5600 caps="application/x-rtp, media=(string)video, clock-rate=(int)90000, encoding-name=(string)H264" ! rtpjitterbuffer ! rtph264depay ! avdec_h264 ! videoconvert ! autovideosink sync=false
```

> **Windows: Complete इंस्टॉलेशन चुनें**
>
> GStreamer (MSVC 64-bit runtime) इंस्टॉल करते समय **Complete** चुनें। Typical इंस्टॉलेशन में H.264 डिकोडर छूट जाता है और कमांड `no element "avdec_h264"` के साथ विफल हो जाता है।

ग्राउंड स्टेशन दोबारा खोलने से पहले यह जाँच बंद करें: एक समय में सिर्फ़ एक प्रोग्राम पोर्ट 5600 पर सुन सकता है। रिसीवर सेटअप के चरण-दर-चरण निर्देश: [Mission Planner](https://docs.uavmatrix.com/hi/uavcast-pro/ground-stations/mission-planner/), [QGroundControl](https://docs.uavmatrix.com/hi/uavcast-pro/ground-stations/qgroundcontrol/), और [Windows](https://docs.uavmatrix.com/hi/uavcast-pro/ground-stations/gstreamer-windows/), [Linux](https://docs.uavmatrix.com/hi/uavcast-pro/ground-stations/gstreamer-linux/) या [macOS](https://docs.uavmatrix.com/hi/uavcast-pro/ground-stations/gstreamer-macos/) पर GStreamer।

> **वीडियो अब आ रहा है, पर 4G पर झटके?**
>
> देखें [4G पर वीडियो में झटके, देरी या ग्रे धब्बे](https://docs.uavmatrix.com/hi/troubleshooting/choppy-or-delayed-video/)।

## अब भी वीडियो नहीं?

**कैमरा सर्वर** लॉग सूची में चुनकर [लॉग डाउनलोड करें](https://docs.uavmatrix.com/hi/troubleshooting/collect-logs/), और उन्हें अपने UAVcast-Pro वर्शन, कैमरा मॉडल और इस्तेमाल किए जा रहे ग्राउंड स्टेशन के साथ **[support@uavmatrix.com](mailto:support@uavmatrix.com)** पर भेजें।

संबंधित: [कैमरा सेटिंग्स](https://docs.uavmatrix.com/hi/uavcast-pro/camera/) · [ग्राउंड कंट्रोल स्टेशन](https://docs.uavmatrix.com/hi/uavcast-pro/ground-stations/)

Source: https://docs.uavmatrix.com/hi/troubleshooting/no-video-in-gcs/
