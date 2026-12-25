# Linux पर GStreamer

> Ubuntu, Debian या Fedora पर GStreamer इंस्टॉल करें और gst-launch-1.0 से UAVcast-Pro का H.264 ड्रोन वीडियो और Opus ऑडियो चलाएँ, दूसरे कैमरे, कम लेटेंसी और ufw के साथ।

GStreamer एक कमांड से UAVcast-Pro का वीडियो स्ट्रीम एक विंडो में चलाता है। इसे वीडियो पथ जाँचने, दूसरा कैमरा देखने या ऑडियो सुनने के लिए इस्तेमाल करें। यह किसी भी डेस्कटॉप Linux पर चलता है, ग्राउंड स्टेशन के रूप में इस्तेमाल होने वाले Raspberry Pi समेत।

## शुरू करने से पहले

ड्रोन पर [ग्राउंड स्टेशन](https://docs.uavmatrix.com/hi/uavcast-pro/ground-stations/) में इस कंप्यूटर के IP एड्रेस (`ip -4 addr`; 4G पर VPN एड्रेस) वाला डेस्टिनेशन जोड़ें और **वीडियो चालू करें** चालू करें।

## GStreamer इंस्टॉल करें

**Ubuntu / Debian / Raspberry Pi OS**

```bash
sudo apt update
sudo apt install gstreamer1.0-tools gstreamer1.0-plugins-good gstreamer1.0-plugins-bad gstreamer1.0-libav
```

`gstreamer1.0-libav` H.264 डिकोडर (`avdec_h264`) देता है। इसके बिना नीचे का कमांड फ़ेल होता है।

**Fedora**

```bash
sudo dnf install gstreamer1 gstreamer1-plugins-good gstreamer1-plugins-bad-free gstreamer1-plugin-libav
```

Fedora के अपने रिपॉज़िटरी पेटेंट की वजह से ज़्यादातर H.264 सपोर्ट छोड़ते हैं। इसलिए इसके बाद भी `avdec_h264` गायब हो सकता है। अगर नीचे की जाँच फ़ेल हो, तो [RPM Fusion](https://rpmfusion.org/) चालू करें और उसकी multimedia गाइड के अनुसार पूरी codec लाइब्रेरी लें।

H.264 डिकोडर मौजूद है या नहीं, यह जाँचें:

```bash
gst-inspect-1.0 avdec_h264
```

यह एलिमेंट का विवरण छापता है। *No such element or plugin* का मतलब है कि डिकोडर गायब है।

## वीडियो चलाएँ

```bash
gst-launch-1.0 -v udpsrc port=5600 caps="application/x-rtp, media=(string)video, clock-rate=(int)90000, encoding-name=(string)H264, payload=(int)96" ! rtpjitterbuffer ! rtph264depay ! avdec_h264 ! videoconvert ! autovideosink sync=false
```

पहला keyframe आते ही एक विंडो खुलती है। रोकने के लिए **Ctrl+C** दबाएँ।

> **आपको क्या दिखना चाहिए**
>
> 1. टर्मिनल `Setting pipeline to PLAYING ...` छापता है और वीडियो का इंतज़ार करता है।
> 2. पहले पैकेट आने पर `-v` `caps = application/x-rtp` वाली लाइनें छापता है।
> 3. कैमरे की तस्वीर वाली विंडो खुलती है।
>
> अगर पहले चरण के बाद रुक जाए, तो इसका मतलब है कि इस कंप्यूटर तक कोई वीडियो नहीं पहुँच रहा। नीचे की समस्या तालिका देखें।

- **कैमरा 2** [डुअल स्ट्रीम](https://docs.uavmatrix.com/hi/uavcast-pro/camera/multi-camera/) में: `port=5601` के साथ फिर से चलाएँ।
- अच्छे लिंक पर **कम लेटेंसी**: `rtpjitterbuffer` को `rtpjitterbuffer latency=0` से बदलें। 4G पर डिफ़ॉल्ट रखें।

## ऑडियो सुनें

**ग्राउंड स्टेशनों को ऑडियो भेजें** चालू होने पर ऑडियो वीडियो पोर्ट + 2 पर आता है:

```bash
gst-launch-1.0 udpsrc port=5602 caps="application/x-rtp, media=(string)audio, clock-rate=(int)48000, encoding-name=(string)OPUS, payload=(int)97" ! rtpjitterbuffer ! rtpopusdepay ! opusdec ! audioconvert ! autoaudiosink
```

ऑडियो **Format** [AAC](https://docs.uavmatrix.com/hi/uavcast-pro/camera/audio/#aac) पर सेट हो, तो:

```bash
gst-launch-1.0 udpsrc port=5602 caps="application/x-rtp, media=(string)audio, clock-rate=(int)48000, encoding-name=(string)MPEG4-GENERIC, payload=(int)98, mode=(string)AAC-hbr, sizelength=(string)13, indexlength=(string)3, indexdeltalength=(string)3, config=(string)1190" ! rtpjitterbuffer ! rtpmp4gdepay ! decodebin ! audioconvert ! autoaudiosink
```

## फ़ायरवॉल

ज़्यादातर डेस्कटॉप डिस्ट्रीब्यूशन आने वाला UDP नहीं रोकते। अगर `ufw` चालू है:

```bash
sudo ufw allow 5600:5602/udp
sudo ufw allow 14550/udp
```

## समस्या निवारण

| संदेश या लक्षण | समाधान |
| --- | --- |
| *no element "avdec_h264"* | `gstreamer1.0-libav` इंस्टॉल करें। |
| *no element "rtph264depay"* | `gstreamer1.0-plugins-good` इंस्टॉल करें। |
| चलता है, पर विंडो नहीं खुलती | कुछ नहीं पहुँच रहा। ड्रोन पर डेस्टिनेशन IP, **वीडियो चालू करें** और फ़ायरवॉल जाँचें। `sudo tcpdump -ni any udp port 5600` से पता चलता है कि पैकेट कंप्यूटर तक पहुँचते हैं या नहीं। |
| शुरू होते समय bind error | कोई और प्रोग्राम (QGroundControl, कोई दूसरा GStreamer) इस पोर्ट को सुन रहा है। उसे बंद करें। |
| विंडो खुलती है, तस्वीर धूसर होकर बिगड़ती है | पैकेट लॉस। ड्रोन पर बिटरेट कम करें और **स्ट्रीम रिकवरी दर** को 15–30 फ़्रेम पर सेट करें। |

Source: https://docs.uavmatrix.com/hi/uavcast-pro/ground-stations/gstreamer-linux/
