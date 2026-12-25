# UAVcast-Pro इंस्टॉल करें

> 64-बिट Raspberry Pi OS, Debian या Ubuntu (arm64 या amd64) पर एक कमांड से UAVcast-Pro इंस्टॉल करें, फिर वेब इंटरफ़ेस खोलें और एडमिन उपयोगकर्ता बनाएँ।

एक कमांड में इंस्टॉल करें

```bash
curl -fsSL https://install.uavmatrix.com | sudo bash
```

इसे कम्पेनियन कंप्यूटर पर चलाएँ (64-bit Raspberry Pi OS, Debian या Ubuntu, इंटरनेट के साथ)। नीचे के चरण बताते हैं कि यह क्या करता है और डिवाइस कैसे तैयार करें।

> ड्रोन को ऐक्टिवेट करने के लिए UAVcast-Pro लाइसेंस चाहिए। UAVmatrix स्टोर से एक खरीदें।
>
> [UAVcast-Pro खरीदें](https://uavmatrix.com/hi/checkout) · [प्लान और कीमतें देखें](https://uavmatrix.com/hi/products)

UAVcast-Pro किसी भी 64-बिट, Debian-आधारित Linux सिस्टम पर एक कमांड से इंस्टॉल होता है: Raspberry Pi OS, Debian या Ubuntu, arm64 या amd64 पर। इंस्टॉलर नवीनतम रिलीज़ डाउनलोड करता है, उसकी डिपेंडेंसी और सर्विस इंस्टॉल करता है, और पूरा होने पर वेब इंटरफ़ेस का पता दिखाता है। इसमें लगभग 10 मिनट लगते हैं, Raspberry Pi Zero 2 W, 2 या 3 पर लगभग 30 मिनट।

## शुरू करने से पहले

- कम्पेनियन कंप्यूटर पर 64-बिट OS। `uname -m` से जाँचें: इसमें `aarch64` या `x86_64` दिखना चाहिए।
- रूट डिस्क पर कम से कम 500 MB खाली (`df -h /`)।
- इंस्टॉल के दौरान डिवाइस पर इंटरनेट कनेक्शन।
- डिवाइस पर SSH, या कीबोर्ड और स्क्रीन, और `sudo` अधिकार वाला उपयोगकर्ता।

## चरण 1: ऑपरेटिंग सिस्टम फ़्लैश करें

**Raspberry Pi**

1. [Raspberry Pi Imager](https://www.raspberrypi.com/software/) खोलें और अपना Pi मॉडल चुनें।
2. **Raspberry Pi OS (64-bit)** चुनें। **Lite** वर्शन काफ़ी है और वीडियो के लिए ज़्यादा CPU बचाता है।
3. OS कस्टमाइज़ेशन सेटिंग्स खोलें। होस्टनेम, उपयोगकर्ता नाम और पासवर्ड, अपना Wi-Fi नेटवर्क और देश सेट करें, और SSH चालू करें।
4. कार्ड में इमेज लिखें, उसे Pi में लगाएँ और उसे चालू करें।

Ubuntu Server 64-bit for Raspberry Pi भी चलता है।

**अन्य arm64 बोर्ड**

विक्रेता की 64-बिट Ubuntu या Debian इमेज इस्तेमाल करें (जैसे NVIDIA Jetson के लिए JetPack का Ubuntu), पहली बार की सेटअप पूरी करें और SSH चालू करें।

Raspberry Pi के अलावा arm64 बोर्ड के लिए UAVcast-Pro 6.5.3 या इसके बाद का वर्शन चाहिए; पुराने इंस्टॉलर *Device is not a Raspberry Pi* दिखाकर रुक जाते हैं।

**x86-64 PC**

64-बिट Debian या Ubuntu (Server या Desktop) इंस्टॉल करें। इंस्टॉलर रिलीज़ का वर्शन नहीं जाँचता, इसलिए कोई मौजूदा और समर्थित रिलीज़ लें, जैसे Ubuntu 22.04 LTS या इसके बाद का।

फिर SSH से लॉगिन करें और सिस्टम अपडेट करें:

```bash
sudo apt update && sudo apt full-upgrade -y
```

## चरण 2: इंस्टॉलर चलाएँ

ड्रोन पर:

```bash
curl -fsSL https://install.uavmatrix.com | sudo bash
```

इंस्टॉलर यह करता है:

1. आर्किटेक्चर पहचानता है और मेल खाता रिलीज़ `/opt/uavcast-pro` पर डाउनलोड करता है।
2. जिन सिस्टम पैकेज की उसे ज़रूरत है वे इंस्टॉल करता है: NetworkManager, ModemManager, GStreamer, v4l-utils, Redis, Python और भी कुछ।
3. Raspberry Pi पर फ़्लाइट कंट्रोलर के लिए GPIO UART खाली करता है (`cmdline.txt` से सीरियल कंसोल हटाता है, Bluetooth को UART से हटाता है) और दो कैमरों वाले सेटअप के लिए कैमरा मेमोरी पूल बढ़ाता है। आपकी मूल `config.txt` और `cmdline.txt` पहले बैकअप ले ली जाती हैं।
4. ZeroTier, Tailscale, mavlink-router और MediaMTX इंस्टॉल करता है।
5. UAVcast-Pro की सर्विस इंस्टॉल करके शुरू करता है।
6. ज़रूरी टूल मौजूद हैं या नहीं, यह जाँचता है और वेब पता दिखाता है।

पूरा होने पर यह दिखता है:

```text
✅ Installation completed successfully!

Please reboot your device to complete the installation.

To access the UAVcast-Pro web interface, open your browser and navigate to:
http://192.168.1.50
```

UART और कैमरे के बदलाव लागू करने के लिए रीबूट करें:

```bash
sudo reboot
```

> **धीमे बोर्ड को पूरा होने दें**
>
> Pi Zero 2 W पर प्रोग्रेस बार कई मिनट तक रुका हुआ दिख सकता है, क्योंकि apt काम कर रहा होता है। दूसरा इंस्टॉल शुरू न करें: इंस्टॉलर दो बार नहीं चलता, और दूसरी कॉपी पहली को सिर्फ़ धीमा करेगी। पूरा लॉग `/opt/uavcast-pro/installer.log` में है।

### कोई खास वर्शन इंस्टॉल करना

अपने आर्किटेक्चर के लिए उपलब्ध वर्शन की सूची देखें:

```bash
curl -fsSL https://install.uavmatrix.com | bash -s -- -l
```

इनमें से कोई एक `-b` के साथ इंस्टॉल करें:

```bash
curl -fsSL https://install.uavmatrix.com | sudo bash -s -- -b 6.5.2
```

बाद में वेब इंटरफ़ेस से भी वर्शन बदल सकते हैं। देखें [UAVcast-Pro अपडेट करना](https://docs.uavmatrix.com/hi/get-started/updating/)।

## चरण 3: वेब इंटरफ़ेस खोलें

उसी नेटवर्क के किसी कंप्यूटर पर ब्राउज़र खोलें और इंस्टॉलर द्वारा दिखाया गया पता डालें, जैसे `http://192.168.1.50`। वेब इंटरफ़ेस पोर्ट **80** पर चलता है।

अगर आपको पता नहीं है:

- Raspberry Pi Imager में सेट किया होस्टनेम आज़माएँ, जैसे `http://raspberrypi.local`। इसके लिए mDNS चाहिए, जो ज़्यादातर घरेलू नेटवर्क पर, macOS, Linux और Windows 10 या इसके बाद के वर्शन पर चलता है।
- अपने राउटर की कनेक्टेड क्लाइंट की सूची में डिवाइस ढूँढें।
- डिवाइस पर `hostname -I` चलाएँ।

जो पहला पेज दिखता है वह **“ऐप्लिकेशन”** है, क्योंकि UAVcast-Pro के पास अभी लाइसेंस नहीं है। डिवाइस लाइसेंस होने तक साइडबार धूसर रहता है (*इस फ़ीचर के लिए लाइसेंस चाहिए*)।

## चरण 4: लाइसेंस ऐक्टिवेट करें

**“ऐप्लिकेशन → लाइसेंस प्रबंधन”** पर जाएँ, अपनी कुंजी **“लाइसेंस कुंजी दर्ज करें”** में चिपकाएँ और **“सत्यापित करें”** चुनें। इसके लिए डिवाइस पर इंटरनेट चाहिए। पूरी प्रक्रिया, डिवाइस स्लॉट और लाइसेंस को दूसरी जगह ले जाने की जानकारी [लाइसेंसिंग और ऐक्टिवेशन](https://docs.uavmatrix.com/hi/get-started/license-activation/) में है।

## चरण 5: एडमिन उपयोगकर्ता बनाएँ

नए इंस्टॉल में **कोई उपयोगकर्ता और कोई लॉगिन नहीं होता**: वेब इंटरफ़ेस तक जिस किसी की पहुँच है, उसे पूरा एडमिन अधिकार मिल जाता है। ड्रोन को किसी साझा नेटवर्क या इंटरनेट पर डालने से पहले एडमिन खाता बनाएँ।

1. साइडबार में **“उपयोगकर्ता”** पर जाएँ (**“प्रबंधन”** के नीचे)।
2. **“उपयोगकर्ता जोड़ें”** चुनें।
3. **“उपयोगकर्ता नाम”** (कम से कम 3 अक्षर) और **“पासवर्ड”** (कम से कम 6 अक्षर) भरें। पहला उपयोगकर्ता हमेशा **Admin** होता है।
4. **“उपयोगकर्ता बनाएँ”** चुनें।

इसके बाद वेब इंटरफ़ेस लॉगिन माँगेगा। सेशन 7 दिन चलते हैं। केवल-पढ़ने वाले खातों के लिए देखें [उपयोगकर्ता और पहुँच](https://docs.uavmatrix.com/hi/uavcast-pro/users/)।

## क्या इंस्टॉल होता है

| आइटम | स्थान |
| --- | --- |
| ऐप्लिकेशन, बाइनरी, डेटाबेस (`uavcast.db`), लॉग | `/opt/uavcast-pro` |
| इंस्टॉलर लॉग | `/opt/uavcast-pro/installer.log` |
| systemd सर्विस | `uavcast-web`, `uavcast-factory`, `mavlink-manager`, `uavcast-camera`, `uavcast-ntrip`, `uavcast-dns`, `mediamtx`, `internet-check` |
| MAVLink राउटर की कॉन्फ़िगरेशन | `/etc/mavlink-router/main.conf` (UAVcast-Pro इसे बनाता है, इसे हाथ से न बदलें) |

जाँचें कि वेब सर्विस चल रही है:

```bash
sudo systemctl status uavcast-web
```

## अनइंस्टॉल करना

इंस्टॉलर बाइनरी में अनइंस्टॉल मोड है। यह UAVcast-Pro की सभी सर्विस रोककर हटाता है, सेटिंग्स का डेटाबेस और `/opt/uavcast-pro` में प्रोग्राम फ़ाइलें हटाता है, और अगर UAVcast-Pro ने ZeroTier, Tailscale और Redis इंस्टॉल किए थे तो उन्हें भी पूरी तरह हटाता है। NetworkManager, ModemManager और GStreamer जैसे सामान्य पैकेज रहते हैं।

```bash
sudo /opt/uavcast-pro/factory/ApplicationInstaller --uninstall
```

UAVcast-Pro 6.5.3 से `/opt/uavcast-pro/recordings` की फ़्लाइट रिकॉर्डिंग बनी रहती हैं। उन्हें भी हटाने के लिए `--delete-recordings` जोड़ें, या जो ZeroTier, Tailscale और Redis UAVcast-Pro से पहले इंस्टॉल थे उन्हें भी हटाने के लिए `--purge-deps`। पुराने वर्शन पर अनइंस्टॉल करने से पूरा `/opt/uavcast-pro` फ़ोल्डर हट जाता है, रिकॉर्डिंग समेत, इसलिए जो रिकॉर्डिंग रखनी हों पहले उनकी कॉपी ले लें।

> **पहले लाइसेंस अपंजीकृत करें**
>
> अनइंस्टॉल करने से लाइसेंस की स्लॉट खाली नहीं होती। डिवाइस मिटाने से पहले **“ऐप्लिकेशन → लाइसेंस प्रबंधन”** पर उसे अपंजीकृत करें, वरना किसी दूसरे डिवाइस के बिना स्लॉट खाली नहीं होगी। देखें [लाइसेंसिंग और ऐक्टिवेशन](https://docs.uavmatrix.com/hi/get-started/license-activation/#unregister-a-device)।

## UAVcast-Pro 4.x या 5.x से अपग्रेड करना

वर्शन 6 पूरी तरह नया लिखा गया है और 4.x या 5.x की सेटिंग्स आयात नहीं कर सकता। अपने ग्राउंड स्टेशन, कैमरा और मॉडेम की सेटिंग्स लिख लें, नया 64-बिट OS फ़्लैश करें और वर्शन 6 इंस्टॉल करें।

अगर इंस्टॉलर *An older version of UAVcast-Pro has been detected at /opt/UAVcast-Pro* दिखाए, तो पहले पुराना वर्शन हटाएँ। इससे पुरानी सेटिंग्स मिट जाती हैं:

```bash
sudo rm -rf /opt/UAVcast-Pro
```

## अगर इंस्टॉल विफल हो

| संदेश या लक्षण | समाधान |
| --- | --- |
| *No installation candidate for … found!* | OS 32-बिट है या आर्किटेक्चर समर्थित नहीं है। `uname -m` जाँचें और 64-बिट इमेज से फिर फ़्लैश करें। |
| *Not enough free space. … need 500MB* | जगह खाली करें या बड़ा कार्ड लें। |
| *Another process is currently using the system package manager* | कोई अपने-आप वाला अपडेट चल रहा है। कुछ मिनट इंतज़ार करें और इंस्टॉलर फिर चलाएँ। |
| *Another installer is already running* | पहले वाले को पूरा होने दें। |
| लाल ✗ के साथ *Installation completed with errors* | इंस्टॉलर फिर चलाएँ। अगर फिर यही आए, तो `/opt/uavcast-pro/installer.log` को [support@uavmatrix.com](mailto:support@uavmatrix.com) पर भेजें। |
| वेब पेज नहीं खुलता | `sudo systemctl status uavcast-web` जाँचें, होस्टनेम की जगह IP आज़माएँ, और देखें कि पोर्ट 80 पर कोई और प्रोग्राम तो नहीं चल रहा। |

और समाधान: [इंस्टॉलेशन विफल](https://docs.uavmatrix.com/hi/troubleshooting/installation-fails/) और [वेब इंटरफ़ेस नहीं खुलता](https://docs.uavmatrix.com/hi/troubleshooting/web-interface-wont-open/)।

Source: https://docs.uavmatrix.com/hi/get-started/installation/
