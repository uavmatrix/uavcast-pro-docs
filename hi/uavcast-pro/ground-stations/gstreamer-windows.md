# Windows पर GStreamer

> Windows पर GStreamer इंस्टॉल करें (MSVC 64-bit, Complete), PATH में जोड़ें और PowerShell या cmd में gst-launch-1.0 से UAVcast-Pro का H.264 वीडियो और Opus ऑडियो चलाएँ। फ़ायरवॉल और समाधान।

GStreamer ग्राउंड स्टेशन प्रोग्राम के बिना, अपनी विंडो में UAVcast-Pro का वीडियो स्ट्रीम चलाता है। इसे यह जाँचने के लिए इस्तेमाल करें कि PC तक वीडियो पहुँचता है या नहीं। इसे Mission Planner या QGroundControl के साथ दूसरा कैमरा देखने के लिए, या ऑडियो ट्रैक सुनने के लिए भी इस्तेमाल कर सकते हैं। इसे सेट करने में लगभग पाँच मिनट लगते हैं।

## शुरू करने से पहले

ड्रोन पर [ग्राउंड स्टेशन](https://docs.uavmatrix.com/hi/uavcast-pro/ground-stations/) में इस PC के IP एड्रेस (`ipconfig` से दिखता है; 4G पर VPN एड्रेस) वाला डेस्टिनेशन जोड़ें और **वीडियो चालू करें** चालू करें।

## चरण 1: GStreamer इंस्टॉल करें

1. [gstreamer.freedesktop.org/download](https://gstreamer.freedesktop.org/download/) पर जाएँ और Windows का **runtime** इंस्टॉलर **MSVC 64-bit** के लिए डाउनलोड करें (development इंस्टॉलर नहीं, और MinGW नहीं)।
2. उसे चलाएँ और इंस्टॉलेशन के प्रकार के लिए **Complete** चुनें।
3. इंस्टॉल फ़ोल्डर नोट करें। नए इंस्टॉलर `C:\Program Files\gstreamer\1.0\msvc_x86_64` इस्तेमाल करते हैं, पुराने `C:\gstreamer\1.0\msvc_x86_64`।

> **Typical नहीं, Complete चुनें**
>
> **Typical** इंस्टॉलेशन में H.264 डिकोडर (`avdec_h264`) छूट जाता है। तब नीचे का कमांड *no element "avdec_h264"* के साथ फ़ेल होता है। इंस्टॉलर फिर से चलाएँ और **Complete** चुनें।

## चरण 2: GStreamer को PATH में जोड़ें

ताकि आप `gst-launch-1.0` किसी भी फ़ोल्डर से चला सकें, इसका `bin` फ़ोल्डर अपने user PATH में जोड़ें। PowerShell में (administrator अधिकार की ज़रूरत नहीं), अपने इंस्टॉल फ़ोल्डर के साथ:

```powershell
$bin = "C:\Program Files\gstreamer\1.0\msvc_x86_64\bin"
$userPath = [Environment]::GetEnvironmentVariable("Path", "User")
[Environment]::SetEnvironmentVariable("Path", "$userPath;$bin", "User")
```

टर्मिनल बंद करके फिर खोलें, फिर जाँचें:

```powershell
gst-launch-1.0 --version
```

या Windows की सेटिंग्स से: खोज में **Edit environment variables for your account** लिखें, **Path** → **Edit** → **New** चुनें, और `bin` फ़ोल्डर चिपकाएँ।

## चरण 3: वीडियो चलाएँ

**PowerShell**

```powershell
gst-launch-1.0 -v udpsrc port=5600 'caps=application/x-rtp,media=video,clock-rate=90000,encoding-name=H264,payload=96' ! rtpjitterbuffer ! rtph264depay ! avdec_h264 ! videoconvert ! autovideosink sync=false
```

`caps=…` के चारों ओर के single quotes रखें। इनके बिना PowerShell कॉमा पर वैल्यू तोड़ देता है।

**Command Prompt (cmd)**

```bat
gst-launch-1.0 -v udpsrc port=5600 caps="application/x-rtp, media=(string)video, clock-rate=(int)90000, encoding-name=(string)H264, payload=(int)96" ! rtpjitterbuffer ! rtph264depay ! avdec_h264 ! videoconvert ! autovideosink sync=false
```

पहला keyframe आते ही एक विंडो खुलती है। उसे बंद करें, या टर्मिनल में **Ctrl+C** दबाएँ, रोकने के लिए।

> **आपको क्या दिखना चाहिए**
>
> 1. टर्मिनल `Setting pipeline to PLAYING ...` छापता है और वीडियो का इंतज़ार करता है।
> 2. पहले पैकेट आने पर `-v` `caps = application/x-rtp` वाली लाइनें छापता है।
> 3. कैमरे की तस्वीर वाली विंडो खुलती है।
>
> अगर पहले चरण के बाद रुक जाए, तो इसका मतलब है कि इस PC तक कोई वीडियो नहीं पहुँच रहा। नीचे की समस्या तालिका देखें।

कैमरा 2 के लिए [डुअल स्ट्रीम](https://docs.uavmatrix.com/hi/uavcast-pro/camera/multi-camera/) में, दूसरे टर्मिनल में `port=5601` के साथ वही कमांड चलाएँ।

### कम लेटेंसी वाला वैरिएंट

अच्छे लिंक पर जिटर बफ़र की देरी कम करें:

```powershell
gst-launch-1.0 udpsrc port=5600 'caps=application/x-rtp,media=video,clock-rate=90000,encoding-name=H264,payload=96' ! rtpjitterbuffer latency=0 ! rtph264depay ! avdec_h264 ! videoconvert ! autovideosink sync=false
```

4G पर डिफ़ॉल्ट जिटर बफ़र रखें (पहला कमांड)। वह देर से आने वाले पैकेट छिपा देता है।

### डबल-क्लिक शॉर्टकट

इसे डेस्कटॉप पर `uavcast-video.cmd` नाम से सेव करें और डबल-क्लिक करें:

```bat
@echo off
gst-launch-1.0 -v udpsrc port=5600 caps="application/x-rtp, media=(string)video, clock-rate=(int)90000, encoding-name=(string)H264, payload=(int)96" ! rtpjitterbuffer ! rtph264depay ! avdec_h264 ! videoconvert ! autovideosink sync=false
pause
```

अगर GStreamer PATH पर नहीं है, तो दूसरी लाइन के रूप में `cd /d "C:\Program Files\gstreamer\1.0\msvc_x86_64\bin"` जोड़ें।

## ऑडियो सुनें

ड्रोन के **Camera** पेज पर **Audio** और **Send audio to ground stations** चालू करें। ऑडियो वीडियो पोर्ट + 2 पर आता है:

```powershell
gst-launch-1.0 udpsrc port=5602 'caps=application/x-rtp,media=audio,encoding-name=OPUS,clock-rate=48000,payload=97' ! rtpjitterbuffer ! rtpopusdepay ! opusdec ! audioconvert ! autoaudiosink
```

ऑडियो **Format** [AAC](https://docs.uavmatrix.com/hi/uavcast-pro/camera/audio/#aac) पर सेट हो, तो:

```powershell
gst-launch-1.0 udpsrc port=5602 'caps=application/x-rtp,media=audio,clock-rate=48000,encoding-name=MPEG4-GENERIC,payload=98,mode=(string)AAC-hbr,sizelength=(string)13,indexlength=(string)3,indexdeltalength=(string)3,config=(string)1190' ! rtpjitterbuffer ! rtpmp4gdepay ! decodebin ! audioconvert ! autoaudiosink
```

## फ़ायरवॉल से अनुमति दें

पहली बार जब `gst-launch-1.0` सुनना शुरू करता है, तो Windows पूछता है कि अनुमति दें या नहीं। **Private** और **Public** दोनों पर टिक करें (VPN एडैप्टर अक्सर Public होते हैं)। किसी भी प्रोग्राम के लिए पोर्ट खोलने के लिए, administrator PowerShell में:

```powershell
New-NetFirewallRule -DisplayName "UAVcast-Pro video and audio" -Direction Inbound -Protocol UDP -LocalPort 5600-5602 -Action Allow
```

## समस्या निवारण

| संदेश या लक्षण | समाधान |
| --- | --- |
| *'gst-launch-1.0' is not recognized…* | GStreamer PATH पर नहीं है। चरण 2 करें और नया टर्मिनल खोलें, या `bin` फ़ोल्डर से चलाएँ। |
| *WARNING: erroneous pipeline: no element "avdec_h264"* | Typical इंस्टॉलेशन। **Complete** से फिर इंस्टॉल करें। |
| *no element "rtph264depay"* या *"udpsrc"* | कारण वही: प्लगइन सेट इंस्टॉल नहीं हुए। **Complete** से फिर इंस्टॉल करें। |
| चलता है, पर विंडो नहीं खुलती | कुछ नहीं पहुँच रहा। ड्रोन पर डेस्टिनेशन IP (4G पर VPN IP), **वीडियो चालू करें**, कैमरा और फ़ायरवॉल जाँचें। `-v` के साथ पैकेट आने पर `caps = application/x-rtp` वाली लाइन दिखती है। |
| *Could not get/set settings from/on resource* या bind error | कोई और प्रोग्राम (Mission Planner, QGroundControl, दूसरा GStreamer) उस पोर्ट को पहले से सुन रहा है। उसे बंद करें। |
| तस्वीर धूसर होती है या जम जाती है | पैकेट लॉस। ड्रोन पर बिटरेट कम करें और **स्ट्रीम रिकवरी दर** को 15–30 फ़्रेम पर सेट करें। |
| PowerShell में *erroneous pipeline: could not parse caps* | `caps=…` के आसपास quotes नहीं हैं, या डबल quotes हैं जिनमें स्पेस हैं। PowerShell कमांड बिल्कुल वैसे ही इस्तेमाल करें जैसा दिखाया गया है। |

Linux या Mac? देखें [Linux पर GStreamer](https://docs.uavmatrix.com/hi/uavcast-pro/ground-stations/gstreamer-linux/) या [macOS पर GStreamer](https://docs.uavmatrix.com/hi/uavcast-pro/ground-stations/gstreamer-macos/)।

Source: https://docs.uavmatrix.com/hi/uavcast-pro/ground-stations/gstreamer-windows/
