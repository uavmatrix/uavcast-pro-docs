# इंस्टॉल विफल हो रहा है

> UAVcast-Pro इंस्टॉलर की त्रुटियाँ ठीक करें, जैसे No installation candidate found या failed dependencies: 64-bit OS, इंटरनेट, डिस्क और इंस्टॉलर लॉग जाँचें।

आपने `curl -fsSL https://install.uavmatrix.com | sudo bash` चलाया और वह किसी त्रुटि पर रुक गया, अटक गया, या बिना काम करने वाले वेब इंटरफ़ेस के साथ पूरा हो गया।

| आप क्या देखते हैं | संभावित कारण | यहाँ से शुरू करें |
| --- | --- | --- |
| No installation candidate for … found! | 32-bit OS या असमर्थित आर्किटेक्चर | [जाँच 1](https://docs.uavmatrix.com/hi/troubleshooting/installation-fails/#check-1) |
| Failed to update package lists, or Failed to install dependencies | इंटरनेट नहीं, या खराब apt सेटअप | [जाँच 2](https://docs.uavmatrix.com/hi/troubleshooting/installation-fails/#check-2) |
| Pi Zero 2 W पर देर तक अटका रहता है | कम मेमोरी और धीमा स्टोरेज | [जाँच 3](https://docs.uavmatrix.com/hi/troubleshooting/installation-fails/#check-3) |
| Service failed to start | इंस्टॉल के बाद कोई कंपोनेंट शुरू नहीं हो सका | [जाँच 4](https://docs.uavmatrix.com/hi/troubleshooting/installation-fails/#check-4) |

## जाँच 1: 64-bit OS

UAVcast-Pro v6 को 64-bit OS चाहिए: arm64 या amd64 (x86 PC)। arm64 पर, Raspberry Pi के अलावा बाकी बोर्ड (Jetson और दूसरे ARM बोर्ड) के लिए UAVcast-Pro 6.5.3 या उसके बाद का वर्शन चाहिए। पुराने इंस्टॉलर *Device is not a Raspberry Pi* पर रुक जाते हैं।

```bash
dpkg --print-architecture   # arm64 या amd64 छपना चाहिए
uname -m                    # aarch64 या x86_64
```

अगर `armhf`, `armv7l` या `i686` दिखे, तो आप 32-bit OS पर हैं। **Raspberry Pi OS (64-bit)** को Raspberry Pi Imager से फ़्लैश करें और दोबारा इंस्टॉल करें। समर्थित सिस्टम Raspberry Pi OS, Debian और Ubuntu हैं; देखें [समर्थित हार्डवेयर](https://docs.uavmatrix.com/hi/reference/supported-hardware/)।

## जाँच 2: इंटरनेट और apt

इंस्टॉलर UAVcast-Pro और सिस्टम पैकेज डाउनलोड करता है, और ZeroTier व Tailscale इंस्टॉल करता है।

1. इंटरनेट जाँचें: `curl -I https://install.uavmatrix.com`।
2. `sudo apt update` खुद चलाएँ और जो त्रुटियाँ दिखें उन्हें ठीक करें, जैसे किसी थर्ड-पार्टी रिपॉज़िटरी की एक्सपायर हो चुकी key।
3. इंस्टॉलर दोबारा चलाएँ। उसे एक से ज़्यादा बार चलाना सुरक्षित है।

## जाँच 3: कम पावर वाले बोर्ड

Raspberry Pi Zero 2 W पर इंस्टॉल, Pi 4 या 5 की तुलना में कहीं ज़्यादा समय लेता है, और इंस्टॉलर समय का अनुमान दिखाता है। उसे पूरा होने दें। तेज़ SD कार्ड और स्थिर बिजली आपूर्ति इस्तेमाल करें: इंस्टॉल के दौरान वोल्टेज कम होने से रीसेट हो जाए, तो इंस्टॉल अधूरा रह जाता है।

## जाँच 4: इंस्टॉलर लॉग पढ़ें

इंस्टॉलर सब कुछ `/opt/uavcast-pro/installer.log` में लिखता है।

```bash
sudo tail -n 100 /opt/uavcast-pro/installer.log
```

आख़िरी त्रुटि वाली पंक्तियाँ देखें। अगर इंस्टॉलर `/opt/uavcast-pro` बनाने से पहले ही विफल हो जाए, तो लॉग `/tmp/uavcast-installer.log` में होता है।

## कोई खास वर्शन इंस्टॉल करें

अपने आर्किटेक्चर के लिए उपलब्ध वर्शन की सूची देखने के लिए, या उनमें से कोई एक इंस्टॉल करने के लिए:

```bash
curl -fsSL https://install.uavmatrix.com | bash -s -- -l          # वर्शन की सूची
curl -fsSL https://install.uavmatrix.com | sudo bash -s -- -b 6.5.2  # 6.5.2 इंस्टॉल करें
```

## अब भी विफल हो रहा है?

`/opt/uavcast-pro/installer.log`, `cat /etc/os-release` और `dpkg --print-architecture` का आउटपुट, और अपने बोर्ड का मॉडल **[support@uavmatrix.com](mailto:support@uavmatrix.com)** पर भेजें।

संबंधित: [UAVcast-Pro इंस्टॉल करें](https://docs.uavmatrix.com/hi/get-started/installation/)

Source: https://docs.uavmatrix.com/hi/troubleshooting/installation-fails/
