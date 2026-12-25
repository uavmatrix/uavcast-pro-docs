# कैमरा नहीं मिल रहा

> UAVcast-Pro में कोई कैमरा उपलब्ध नहीं दिख रहा? CSI रिबन केबल, rpicam-hello, Ubuntu पर कैमरा सपोर्ट और USB कैमरों के लिए v4l2-ctl जाँचें।

**कैमरा → कैमरा सेटिंग्स** में **कैमरा चुनें** के अंदर **कोई कैमरा उपलब्ध नहीं** दिखता है, या जो कैमरा आपको चाहिए वह सूची में नहीं है, या **कार्रवाई लॉग** में *No camera detected* लिखा है।

| आप क्या देखते हैं | संभावित कारण | यहाँ से शुरू करें |
| --- | --- | --- |
| Raspberry Pi का CSI कैमरा (रिबन केबल) नहीं मिल रहा | केबल, कनेक्टर या कैमरा स्टैक | [जाँच 1](https://docs.uavmatrix.com/hi/troubleshooting/camera-not-detected/#check-1) |
| Ubuntu पर CSI कैमरा | Ubuntu में डिफ़ॉल्ट रूप से Raspberry Pi का कैमरा स्टैक नहीं होता | [जाँच 2](https://docs.uavmatrix.com/hi/troubleshooting/camera-not-detected/#check-2) |
| USB कैमरा नहीं मिल रहा | Linux को दिख नहीं रहा, या वह वीडियो कैप्चर डिवाइस नहीं है | [जाँच 3](https://docs.uavmatrix.com/hi/troubleshooting/camera-not-detected/#check-3) |
| कैमरा सूची में है, पर वीडियो कभी शुरू नहीं होता | समर्थित न होने वाला रिज़ॉल्यूशन, या कोई दूसरा प्रोग्राम कैमरा पकड़े है | [जाँच 4](https://docs.uavmatrix.com/hi/troubleshooting/camera-not-detected/#check-4) |

## जाँच 1: Raspberry Pi CSI कैमरा

1. Pi बंद करें। रिबन केबल के दोनों सिरे दोबारा ठीक से लगाएँ, कॉन्टैक्ट सही दिशा में रहें, और कनेक्टर के लैच बंद करें। Pi 5 और Pi Zero 2 W को पतली 22-pin केबल चाहिए।

2. Pi चालू करें और उस पर यह चलाएँ:

   ```bash
   rpicam-hello --list-cameras
   ```

   पुराने Raspberry Pi OS इमेज पर कमांड `libcamera-hello --list-cameras` है।

3. अगर कैमरा यहाँ सूचीबद्ध नहीं है, तो Linux उसे देख नहीं पा रहा। UAVcast-Pro में कुछ बदलने से पहले दूसरी केबल या कैमरा आज़माएँ।

4. अगर यह सूचीबद्ध है, तो कैमरा पेज से कैमरा रीस्टार्ट करें (**Restart**, या **Stop** और फिर **Start**) और **कैमरा चुनें** दोबारा खोलें। हर CSI कैमरा अपनी अलग एंट्री के रूप में दिखता है, जैसे *CSI Camera 0 - imx708 (libcamera)*।

> **दो CSI कैमरे**
>
> दो कैमरों के लिए कैमरा ड्राइवर को ज़्यादा मेमोरी चाहिए। v6.2.2 से इंस्टॉलर मल्टी-कैमरा सेटअप के लिए `config.txt` में CMA मेमोरी अपने-आप बढ़ा देता है। अगर आपने दूसरा कैमरा बाद में जोड़ा है, तो इंस्टॉल के बाद रीबूट करें।

## जाँच 2: Ubuntu या Debian पर CSI कैमरा

UAVcast-Pro CSI कैमरों के लिए `rpicam-vid` इस्तेमाल करता है। इंस्टॉलर Raspberry Pi OS और Debian पर `rpicam-apps` (या `rpicam-apps-core`) इंस्टॉल करता है। Ubuntu पर Raspberry Pi का कैमरा स्टैक पैकेज के रूप में नहीं आता, और लॉग में यह लिखा होता है: *CSI camera not available: Ubuntu requires building libcamera from source. USB cameras are supported.*

CSI कैमरा चाहिए तो Raspberry Pi OS 64-bit इस्तेमाल करें। Ubuntu पर हैं, तो USB कैमरा इस्तेमाल करें।

## जाँच 3: USB कैमरा

1. कैमरा सीधे कंपेनियन कंप्यूटर में लगाएँ, बिना पावर वाले हब के ज़रिए नहीं।

2. चलाएँ:

   ```bash
   v4l2-ctl --list-devices
   ```

3. अगर कैमरा नहीं मिल रहा, तो Linux उसे नहीं देख रहा। `lsusb` जाँचें और दूसरा पोर्ट व केबल आज़माएँ।

4. अगर यह सूचीबद्ध है, तो कैमरा पेज पर **Restart** से कैमरा रीस्टार्ट करें और **कैमरा चुनें** दोबारा खोलें।

ज़्यादातर UVC वेबकैम काम करते हैं, जैसे Logitech C920 और C615। जो कैमरे सिर्फ़ ऐसा फ़ॉर्मेट देते हैं जिसे एन्कोडर न ले सके, या जो डिवाइस वीडियो कैप्चर डिवाइस नहीं हैं (कुछ कैप्चर कार्ड), वे सूची में नहीं आते।

## जाँच 4: सूची में है, पर वीडियो शुरू नहीं होता

- अगर लॉग में *Camera … does not support …x… - streaming at …x… instead* लिखा है, तो **रिज़ॉल्यूशन** में ऐसा रिज़ॉल्यूशन चुनें जिसे कैमरा सपोर्ट करता हो।
- कैमरा इस्तेमाल करने वाला कोई और प्रोग्राम बंद करें। एक समय में सिर्फ़ एक प्रोग्राम उसे खोल सकता है।
- अगर **कैमरा चालू करें?** में *Insufficient permissions* दिखे, तो v6.5.2 या उसके बाद के वर्शन पर अपडेट करें, जिसमें यह ठीक हो गया था।

## अब भी नहीं मिल रहा?

**All Logs** चुनकर [लॉग डाउनलोड करें](https://docs.uavmatrix.com/hi/troubleshooting/collect-logs/), उसमें `rpicam-hello --list-cameras` या `v4l2-ctl --list-devices` का आउटपुट जोड़ें, और सब कुछ **[support@uavmatrix.com](mailto:support@uavmatrix.com)** पर भेजें।

संबंधित: [कैमरा सेटिंग्स](https://docs.uavmatrix.com/hi/uavcast-pro/camera/) · [समर्थित हार्डवेयर](https://docs.uavmatrix.com/hi/reference/supported-hardware/)

Source: https://docs.uavmatrix.com/hi/troubleshooting/camera-not-detected/
