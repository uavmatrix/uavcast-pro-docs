# VLC और RTSP

> SDP फ़ाइल से VLC में UAVcast-Pro का H.264 RTP वीडियो चलाएँ, या रिकॉर्डिंग PC, वीडियो वॉल या तीसरे पक्ष के सॉफ़्टवेयर के लिए पोर्ट 8554 पर RTSP से ड्रोन का कैमरा लें।

VLC UAVcast-Pro का स्ट्रीम एक छोटी SDP फ़ाइल से चला सकता है, जो उस स्ट्रीम का विवरण देती है। अगर आप चाहते हैं कि वीडियो ड्रोन से आपके पास भेजे जाने के बजाय आप ड्रोन से खींचें, तो ड्रोन का मीडिया सर्वर हर कैमरा RTSP पर भी देता है। दोनों तरीकों में QGroundControl, Mission Planner या GStreamer से ज़्यादा देरी होती है। इसलिए इन्हें देखने और रिकॉर्ड करने के लिए इस्तेमाल करें, उड़ाने के लिए नहीं।

## VLC में UDP स्ट्रीम चलाएँ

1. ड्रोन पर [ग्राउंड स्टेशन](https://docs.uavmatrix.com/hi/uavcast-pro/ground-stations/) में इस कंप्यूटर के IP वाला डेस्टिनेशन जोड़ें और **वीडियो चालू करें** चालू करें।

2. इसे `uavcast.sdp` के नाम से सेव करें:

   ```text
   v=0
   o=- 0 0 IN IP4 127.0.0.1
   s=UAVcast-Pro
   c=IN IP4 0.0.0.0
   t=0 0
   m=video 5600 RTP/AVP 96
   a=rtpmap:96 H264/90000
   ```

3. इसे VLC में **Media → Open File** से खोलें।

डुअल स्ट्रीम में कैमरा 2 के लिए इसकी एक कॉपी बनाएँ, जिसमें `m=video 5601` हो। ऑडियो ट्रैक जोड़ने के लिए यह जोड़ें:

```text
m=audio 5602 RTP/AVP 97
a=rtpmap:97 opus/48000/2
```

ऑडियो **Format** [AAC](https://docs.uavmatrix.com/hi/uavcast-pro/camera/audio/#aac) पर हो, तो इसके बजाय यह जोड़ें:

```text
m=audio 5602 RTP/AVP 98
a=rtpmap:98 MPEG4-GENERIC/48000/2
a=fmtp:98 streamtype=5;profile-level-id=1;mode=AAC-hbr;sizelength=13;indexlength=3;indexdeltalength=3;config=1190
```

देरी कम करने के लिए VLC में **Network caching** कम करें (**Tools → Preferences → Show settings: All → Input / Codecs**)। वैसे भी इसमें GStreamer से ज़्यादा देरी होगी।

## RTSP से ड्रोन का वीडियो खींचें

जब कैमरा **लाइव प्रीव्यू चालू करें?** टिक के साथ चल रहा हो, या कैमरा रिकॉर्डिंग चालू हो, तब ड्रोन का मीडिया सर्वर हर कैमरा पोर्ट 8554 पर RTSP (सिर्फ़ TCP) से प्रकाशित करता है:

```text
rtsp://<drone-ip>:8554/camera     # कैमरा 1
rtsp://<drone-ip>:8554/camera2    # कैमरा 2 (डुअल स्ट्रीम)
```

**Audio** चालू हो, तो आवाज़ उसी स्ट्रीम में होती है, [आपके चुने फ़ॉर्मेट](https://docs.uavmatrix.com/hi/uavcast-pro/camera/audio/#aac) में।

इसे VLC में (**Media → Open Network Stream**), किसी वीडियो मैनेजमेंट सिस्टम में, या GStreamer से खोलें:

```bash
gst-launch-1.0 rtspsrc location=rtsp://192.168.1.50:8554/camera latency=100 ! rtph264depay ! avdec_h264 ! videoconvert ! autovideosink sync=false
```

इसे लोकल नेटवर्क पर या VPN के ज़रिए इस्तेमाल करें। पोर्ट 8554 को इंटरनेट पर फ़ॉरवर्ड न करें, क्योंकि इस स्ट्रीम में कोई पासवर्ड नहीं है।

## कौन-सा तरीका इस्तेमाल करूँ?

| आपको चाहिए | इस्तेमाल करें |
| --- | --- |
| वीडियो के साथ उड़ाना | [QGroundControl](https://docs.uavmatrix.com/hi/uavcast-pro/ground-stations/qgroundcontrol/) या [Mission Planner](https://docs.uavmatrix.com/hi/uavcast-pro/ground-stations/mission-planner/) |
| जल्दी का टेस्ट, दूसरी कैमरा विंडो, या ऑडियो | [Windows](https://docs.uavmatrix.com/hi/uavcast-pro/ground-stations/gstreamer-windows/), [Linux](https://docs.uavmatrix.com/hi/uavcast-pro/ground-stations/gstreamer-linux/) या [macOS](https://docs.uavmatrix.com/hi/uavcast-pro/ground-stations/gstreamer-macos/) पर GStreamer |
| VLC, क्योंकि वह पहले से इंस्टॉल है | ऊपर की SDP फ़ाइल |
| एक PC या सिस्टम जो वीडियो खुद खींचे | RTSP |

Source: https://docs.uavmatrix.com/hi/uavcast-pro/ground-stations/vlc-and-rtsp/
