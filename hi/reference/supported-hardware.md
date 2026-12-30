# समर्थित हार्डवेयर

> बोर्ड, ऑपरेटिंग सिस्टम, फ़्लाइट कंट्रोलर, कैमरे, LTE मॉडेम और RTK रिसीवर जो UAVcast-Pro v6 के साथ चलते हैं: Raspberry Pi, Jetson और दूसरे arm64 बोर्ड, और x86 PC।

UAVcast-Pro v6 किसी भी 64-बिट Linux कंप्यूटर पर चलता है जिस पर Raspberry Pi OS, Debian या Ubuntu हो, **arm64** या **amd64** पर (Raspberry Pi के अलावा arm64 बोर्ड UAVcast-Pro 6.5.3 से)। नीचे की तालिकाओं में वह है जो पहचाना और जाँचा गया है। बिजली की आपूर्ति, वायरिंग और खरीदने की सलाह के लिए देखें [हार्डवेयर आवश्यकताएँ](https://docs.uavmatrix.com/hi/get-started/hardware-requirements/)।

## कम्पेनियन कंप्यूटर

| बोर्ड | आर्किटेक्चर | TELEM के लिए सीरियल पोर्ट | नोट्स |
| --- | --- | --- | --- |
| Raspberry Pi 5 | arm64 | GPIO UART (`uart0`) | सबसे अच्छा वीडियो प्रदर्शन। लगातार एन्कोडिंग के लिए एक्टिव कूलिंग चाहिए। |
| Raspberry Pi 4 | arm64 | GPIO UART | सबसे सुझाया गया, हर तरह के काम के लिए। |
| Raspberry Pi 3 | arm64 | GPIO UART | मध्यम सेटिंग पर टेलीमेट्री और एक कैमरे के लिए ठीक। |
| Raspberry Pi Zero 2 W | arm64 | GPIO UART | चलता है, पर इंस्टॉल धीमा है और वीडियो के लिए सीमित। एक कैमरा, कम रिज़ोल्यूशन। |
| Raspberry Pi Compute Module | arm64 | कैरियर बोर्ड पर निर्भर | इंस्टॉलर सपोर्ट v6.3.1 में ठीक हुआ। |
| NVIDIA Jetson (Nano, Orin Nano, Xavier NX, AGX, TX2) | arm64 | 40-पिन हेडर पर `ttyTHS*` | USB कैमरे। Jetson CSI कैमरे कैमरा सर्वर नहीं सँभालता; उनके लिए हाथ से लिखी **“कस्टम पाइपलाइन”** चाहिए। |
| Orange Pi (Zero, Zero 2, 3, 4, 5, Plus) | arm64 | `ttyS*`, मॉडल पर निर्भर | USB कैमरे। UART के लिए डिवाइस ट्री में उसे चालू करना पड़ सकता है। |
| Banana Pi और दूसरे arm64 बोर्ड | arm64 | मॉडल पर निर्भर | USB कैमरे। |
| x86 मिनी PC, Intel NUC, लैपटॉप | amd64 | USB-serial एडैप्टर | USB कैमरे। |

> **Raspberry Pi के अलावा arm64 बोर्ड**
>
> Jetson, Orange Pi, Banana Pi और दूसरे arm64 बोर्ड, जो Raspberry Pi नहीं हैं, उनके लिए UAVcast-Pro 6.5.3 या इसके बाद का वर्शन चाहिए। पुराने इंस्टॉलर उन पर *Device is not a Raspberry Pi* दिखाकर रुक जाते हैं।

**केवल Raspberry Pi:** CSI कैमरे (rpicam/libcamera) के लिए Raspberry Pi चाहिए, और Pi पर इंस्टॉलर UART चालू करता है, सीरियल कंसोल हटाता है और Pi 3/4/Zero 2 W पर Bluetooth बंद करता है, ताकि पूरा UART खाली रहे।

## ऑपरेटिंग सिस्टम

| OS | स्थिति |
| --- | --- |
| Raspberry Pi OS (64-bit) | Raspberry Pi पर सुझाया गया। CSI कैमरों के लिए ज़रूरी। |
| Debian (64-bit) | समर्थित। |
| Ubuntu (64-bit), Raspberry Pi के लिए Ubuntu सहित | समर्थित। Pi पर CSI कैमरे Ubuntu पर नहीं चलते, क्योंकि Raspberry Pi कैमरा स्टैक उसमें पैकेज नहीं है; USB कैमरे चलते हैं। |
| कोई भी 32-बिट OS | **समर्थित नहीं।** इंस्टॉलर *No installation candidate* दिखाकर रुक जाता है। |

## फ़्लाइट कंट्रोलर

UAVcast-Pro v6 USB या TELEM पोर्ट से किसी भी MAVLink फ़्लाइट कंट्रोलर के साथ काम करता है: ArduPilot (Copter, Plane, Rover, VTOL और दूसरे वाहन प्रकार) और PX4, Pixhawk और Cube परिवार के बोर्ड, Matek, Holybro, CUAV और दूसरों पर। फ़्लाइट मैप और Fleet Manager में फ़्लाइट मोड के नाम और मोड बटन ArduPilot के हिसाब से चलते हैं; PX4 के साथ मोड अपने ग्राउंड स्टेशन से बदलें।

## कैमरे

| प्रकार | उदाहरण | नोट्स |
| --- | --- | --- |
| Raspberry Pi CSI | Camera Module 2 और 3, HQ Camera, दूसरे libcamera सेंसर (imx219, imx708 …) | Raspberry Pi OS या Debian। दो कनेक्टर वाले बोर्ड पर दो CSI कैमरे (Pi 5, Compute Module)। |
| USB (UVC) | Logitech C920, C615 और ज़्यादातर UVC वेबकैम | कोई भी OS। |
| नेटवर्क कैमरे | IP कैमरे और RTSP वाले गिंबल (H.264, H.265, MJPEG) | [नेटवर्क कैमरा](https://docs.uavmatrix.com/hi/uavcast-pro/camera/network-camera/) के रूप में जोड़ें। |
| दूसरे स्रोत | HDMI कैप्चर | **कस्टम पाइपलाइन** के ज़रिए। |

दो कैमरे तक, बदले जा सकने वाले या एक साथ स्ट्रीम होने वाले। ऑडियो USB माइक्रोफ़ोन या कैमरे के बिल्ट-इन माइक्रोफ़ोन से।

## LTE / 4G मॉडेम

| प्रकार | कैसे काम करता है | उदाहरण |
| --- | --- | --- |
| **HiLink** | मॉडेम एक छोटा राउटर है और नेटवर्क एडैप्टर के रूप में दिखता है (ड्राइवर `cdc_ether`, `huawei_cdc_ncm`, `rndis_host`) | Huawei E3372h, E8372h |
| **Traditional (PPP)** | ModemManager से संचालित; UAVcast-Pro इसे कनेक्ट करता है, APN चुनता है और फिर से जोड़ता है | USB कैरियर पर Huawei E3372s, Quectel और Sierra Wireless मॉड्यूल |

Traditional मॉडेम ModemManager से सपोर्टेड होने चाहिए: देखें [ModemManager सपोर्टेड डिवाइस की सूची](https://www.freedesktop.org/wiki/Software/ModemManager/SupportedDevices/)। ऐसा मॉडल चुनें जिसके बैंड आपके कैरियर से मेल खाते हों।

## RTK GPS रिसीवर

NTRIP सुधार के लिए फ़्लाइट कंट्रोलर पर RTK-सक्षम (कैरियर-फ़ेज़) रिसीवर चाहिए, जैसे u-blox ZED-F9P आधारित मॉड्यूल, CubePilot Here3+ या Septentrio Mosaic। M8N, M9N या M10 जैसे सामान्य नेविगेशन मॉड्यूल RTK सुधार इस्तेमाल नहीं कर सकते।

Source: https://docs.uavmatrix.com/hi/reference/supported-hardware/
