# macOS पर GStreamer

> Homebrew या आधिकारिक पैकेज से Mac पर GStreamer इंस्टॉल करें और gst-launch-1.0 से UAVcast-Pro का H.264 ड्रोन वीडियो और Opus ऑडियो चलाएँ, macOS फ़ायरवॉल प्रॉम्प्ट के साथ।

GStreamer Terminal से UAVcast-Pro का वीडियो स्ट्रीम एक विंडो में चलाता है। इसे वीडियो पथ जाँचने, QGroundControl के साथ दूसरा कैमरा देखने या ऑडियो सुनने के लिए इस्तेमाल करें। यह Apple silicon और Intel दोनों Mac पर चलता है।

## शुरू करने से पहले

ड्रोन पर [ग्राउंड स्टेशन](https://docs.uavmatrix.com/hi/uavcast-pro/ground-stations/) में इस Mac के IP एड्रेस (**System Settings → Network**; 4G पर VPN एड्रेस) वाला डेस्टिनेशन जोड़ें और **वीडियो चालू करें** चालू करें।

## GStreamer इंस्टॉल करें

**Homebrew**

```bash
brew install gstreamer
```

Homebrew फ़ॉर्मूला में base, good, bad, ugly और libav प्लगइन सेट शामिल हैं, इसलिए `avdec_h264` वहाँ है।

**आधिकारिक पैकेज**

1. [gstreamer.freedesktop.org/download](https://gstreamer.freedesktop.org/download/) से macOS का **runtime** पैकेज डाउनलोड करें और इंस्टॉल करें।

2. Terminal में इसे अपने PATH में जोड़ें:

   ```bash
   echo 'export PATH="/Library/Frameworks/GStreamer.framework/Versions/1.0/bin:$PATH"' >> ~/.zshrc
   source ~/.zshrc
   ```

`gst-launch-1.0 --version` से इंस्टॉल जाँचें, और `gst-inspect-1.0 avdec_h264` से H.264 डिकोडर (यह एलिमेंट का विवरण छापता है; *No such element or plugin* का मतलब है कि वह गायब है)।

## वीडियो चलाएँ

```bash
gst-launch-1.0 -v udpsrc port=5600 caps="application/x-rtp, media=(string)video, clock-rate=(int)90000, encoding-name=(string)H264, payload=(int)96" ! rtpjitterbuffer ! rtph264depay ! avdec_h264 ! videoconvert ! autovideosink sync=false
```

पहली बार macOS पूछता है कि क्या `gst-launch-1.0` आने वाले नेटवर्क कनेक्शन स्वीकार कर सकता है। **Allow** चुनें। पहला keyframe आते ही एक विंडो खुलती है। रोकने के लिए Terminal में **Ctrl+C** दबाएँ।

> **आपको क्या दिखना चाहिए**
>
> 1. टर्मिनल `Setting pipeline to PLAYING ...` छापता है और वीडियो का इंतज़ार करता है।
> 2. पहले पैकेट आने पर `-v` `caps = application/x-rtp` वाली लाइनें छापता है।
> 3. कैमरे की तस्वीर वाली विंडो खुलती है।
>
> अगर पहले चरण के बाद रुक जाए, तो इसका मतलब है कि इस कंप्यूटर तक कोई वीडियो नहीं पहुँच रहा। नीचे की समस्या तालिका देखें।

- **कैमरा 2** [डुअल स्ट्रीम](https://docs.uavmatrix.com/hi/uavcast-pro/camera/multi-camera/) में: `port=5601` के साथ फिर से चलाएँ।
- अच्छे लिंक पर **कम लेटेंसी**: `rtpjitterbuffer` को `rtpjitterbuffer latency=0` से बदलें।
- अगर पैकेट आ रहे हैं पर कोई विंडो नहीं आती, तो `autovideosink` को `osxvideosink` से बदलें।

## ऑडियो सुनें

```bash
gst-launch-1.0 udpsrc port=5602 caps="application/x-rtp, media=(string)audio, clock-rate=(int)48000, encoding-name=(string)OPUS, payload=(int)97" ! rtpjitterbuffer ! rtpopusdepay ! opusdec ! audioconvert ! autoaudiosink
```

ऑडियो **Format** [AAC](https://docs.uavmatrix.com/hi/uavcast-pro/camera/audio/#aac) पर हो, तो:

```bash
gst-launch-1.0 udpsrc port=5602 caps="application/x-rtp, media=(string)audio, clock-rate=(int)48000, encoding-name=(string)MPEG4-GENERIC, payload=(int)98, mode=(string)AAC-hbr, sizelength=(string)13, indexlength=(string)3, indexdeltalength=(string)3, config=(string)1190" ! rtpjitterbuffer ! rtpmp4gdepay ! decodebin ! audioconvert ! autoaudiosink
```

ऑडियो के लिए ड्रोन के **कैमरा** पेज पर **ऑडियो** और **ग्राउंड स्टेशनों को ऑडियो भेजें** चालू होने चाहिए।

## समस्या निवारण

| संदेश या लक्षण | समाधान |
| --- | --- |
| *command not found: gst-launch-1.0* | Homebrew: `brew doctor` चलाएँ। आधिकारिक पैकेज: ऊपर दिखाए अनुसार framework का `bin` फ़ोल्डर PATH में जोड़ें। |
| *no element "avdec_h264"* | libav प्लगइन गायब है। Homebrew से फिर इंस्टॉल करें, या पूरा आधिकारिक runtime पैकेज इंस्टॉल करें। |
| चलता है, पर विंडो नहीं | कुछ नहीं पहुँच रहा। डेस्टिनेशन IP, **वीडियो चालू करें** और यह जाँचें कि आने वाले कनेक्शन की अनुमति दी गई है (**System Settings → Network → Firewall → Options**)। |
| शुरू होते समय bind error | QGroundControl या कोई दूसरा GStreamer पहले से पोर्ट इस्तेमाल कर रहा है। उसे बंद करें। |

Source: https://docs.uavmatrix.com/hi/uavcast-pro/ground-stations/gstreamer-macos/
