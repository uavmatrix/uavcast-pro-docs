# वेब इंटरफ़ेस नहीं खुल रहा

> इंस्टॉल के बाद http://device-ip पर UAVcast-Pro नहीं खुल रहा? सही पता खोजें, uavcast-web सर्विस, सर्वर पोर्ट और पोर्ट 80 जाँचें।

इंस्टॉलर पूरा हो गया, पर `http://<device-ip>/` टाइमआउट हो जाता है, कनेक्शन अस्वीकार करता है, या किसी दूसरे प्रोग्राम का पेज दिखाता है।

| आप क्या देखते हैं | संभावित कारण | यहाँ से शुरू करें |
| --- | --- | --- |
| टाइमआउट, या पेज कभी लोड नहीं होता | गलत पता, या आपका कंप्यूटर किसी दूसरे नेटवर्क पर है | [जाँच 1](https://docs.uavmatrix.com/hi/troubleshooting/web-interface-wont-open/#check-1) |
| Connection refused | वेब सर्विस नहीं चल रही | [जाँच 2](https://docs.uavmatrix.com/hi/troubleshooting/web-interface-wont-open/#check-2) |
| कोई दूसरा वेब पेज, जैसे nginx या Apache | कोई और चीज़ पोर्ट 80 इस्तेमाल कर रही है | [जाँच 3](https://docs.uavmatrix.com/hi/troubleshooting/web-interface-wont-open/#check-3) |
| पहले चलता था, सेटिंग बदलने के बाद बंद हो गया | सर्वर पोर्ट बदला गया था | [जाँच 4](https://docs.uavmatrix.com/hi/troubleshooting/web-interface-wont-open/#check-4) |
| लोड होता है, पर हर पेज ऐप्लिकेशन पर चला जाता है | डिवाइस पर अभी कोई सक्रिय लाइसेंस नहीं है | [जाँच 5](https://docs.uavmatrix.com/hi/troubleshooting/web-interface-wont-open/#check-5) |

## जाँच 1: सही पता इस्तेमाल करें

वेब इंटरफ़ेस डिफ़ॉल्ट रूप से **पोर्ट 80** पर चलता है, इसलिए पता सिर्फ़ `http://<device-ip>/` है।

1. डिवाइस का IP पता खोजें। इंस्टॉलर अंत में उसे दिखाता है। डिवाइस पर `hostname -I` भी चला सकते हैं।
2. डिफ़ॉल्ट hostname वाले Raspberry Pi पर `http://raspberrypi.local/` आज़माएँ।
3. `http://` इस्तेमाल करें, `https://` नहीं। वेब इंटरफ़ेस HTTPS नहीं देता।
4. पक्का करें कि आपका कंप्यूटर डिवाइस के उसी नेटवर्क पर है, या उसी VPN पर। 4G पर आपको ड्रोन का VPN पता इस्तेमाल करना होगा।

## जाँच 2: क्या वेब सर्विस चल रही है?

डिवाइस पर चलाएँ:

```bash
sudo systemctl status uavcast-web
```

इसमें **active (running)** लिखा होना चाहिए। न हो, तो उसे शुरू करें और पढ़ें कि वह क्यों रुकी:

```bash
sudo systemctl restart uavcast-web
journalctl -u uavcast-web --since "1 hour ago"
```

वेब इंटरफ़ेस को बैकग्राउंड सर्विस की भी ज़रूरत है। उन्हें भी इसी तरह जाँचें: `uavcast-factory`, `mavlink-manager`, `uavcast-camera` और `redis-server`। पूरी सूची [सर्विस और फ़ाइलें](https://docs.uavmatrix.com/hi/reference/services-and-files/) में है।

## जाँच 3: पोर्ट 80 पहले से इस्तेमाल में है

अगर डिवाइस पर कोई दूसरा वेब सर्वर इंस्टॉल है, तो वह पोर्ट 80 पकड़ सकता है। पता करें कि कौन सुन रहा है:

```bash
sudo ss -ltnp | grep ':80 '
```

दूसरे सर्वर को बंद और डिसेबल करें (जैसे `sudo systemctl disable --now nginx`), फिर `uavcast-web` रीस्टार्ट करें।

## जाँच 4: सर्वर पोर्ट बदला गया था

**ऐप्लिकेशन → सेटिंग्स → सर्वर पोर्ट** वेब इंटरफ़ेस को दूसरे पोर्ट पर ले जाता है, और पता `http://<device-ip>:<port>/` हो जाता है। अगर आपको पोर्ट याद नहीं, तो डिवाइस पर पढ़ें:

```bash
grep SERVER_PORT /etc/systemd/system/uavcast-web.service
```

## जाँच 5: हर पेज ऐप्लिकेशन पर चला जाता है

डिवाइस पर सक्रिय लाइसेंस आने तक यह उम्मीद के मुताबिक है। इसे **ऐप्लिकेशन → लाइसेंस प्रबंधन** में सक्रिय करें। न हो, तो देखें [UAVcast-Pro का लाइसेंस सक्रिय नहीं हो रहा](https://docs.uavmatrix.com/hi/troubleshooting/license-activation-failed/)।

## जाँच 6: इंस्टॉलर पूरा नहीं हुआ

अगर `uavcast-web` मौजूद नहीं है (`Unit uavcast-web.service could not be found`), तो इंस्टॉल जल्दी रुक गया था। देखें [इंस्टॉल विफल हो रहा है](https://docs.uavmatrix.com/hi/troubleshooting/installation-fails/)।

## अब भी कोई फ़ायदा नहीं?

`systemctl status uavcast-web` और `journalctl -u uavcast-web --since yesterday` का आउटपुट, साथ में `/opt/uavcast-pro/installer.log`, **[support@uavmatrix.com](mailto:support@uavmatrix.com)** पर भेजें।

संबंधित: [UAVcast-Pro इंस्टॉल करें](https://docs.uavmatrix.com/hi/get-started/installation/) · [ऐप्लिकेशन सेटिंग्स](https://docs.uavmatrix.com/hi/uavcast-pro/application-settings/)

Source: https://docs.uavmatrix.com/hi/troubleshooting/web-interface-wont-open/
