# VPN कनेक्ट है, पर ड्रोन तक नहीं पहुँच पा रहे

> Tailscale या ZeroTier कनेक्ट दिखाता है, पर ड्रोन को ping नहीं कर पा रहे? अधिकृत होना, नेटवर्क या tailnet, इंटरनेट और GCS का IP जाँचें।

ड्रोन और आपका लैपटॉप, दोनों कहते हैं कि वे VPN पर हैं, पर ड्रोन के VPN पते पर `ping` टाइमआउट हो जाता है, VPN पर वेब इंटरफ़ेस नहीं खुलता, या टेलीमेट्री और वीडियो नहीं पहुँचते।

| आप क्या देखते हैं | संभावित कारण | यहाँ से शुरू करें |
| --- | --- | --- |
| ZeroTier नेटवर्क ACCESS_DENIED दिखाता है, या कोई IP पता नहीं | ड्रोन इस नेटवर्क पर अधिकृत नहीं है | [जाँच 1](https://docs.uavmatrix.com/hi/troubleshooting/vpn-cant-reach-drone/#check-1) |
| ड्रोन ठीक है, पर लैपटॉप को कोई पता नहीं मिलता या गलत पता मिलता है | लैपटॉप किसी और नेटवर्क या tailnet में जुड़ गया है | [जाँच 2](https://docs.uavmatrix.com/hi/troubleshooting/vpn-cant-reach-drone/#check-2) |
| Tailscale कुछ हफ़्तों तक चला, फिर बंद हो गया | डिवाइस की key समाप्त हो गई | [जाँच 3](https://docs.uavmatrix.com/hi/troubleshooting/vpn-cant-reach-drone/#check-3) |
| ड्रोन पर VPN फ़ील्ड में कभी कनेक्ट नहीं होता | मॉडेम पर ड्रोन के पास इंटरनेट नहीं है | [जाँच 4](https://docs.uavmatrix.com/hi/troubleshooting/vpn-cant-reach-drone/#check-4) |
| Ping चलता है, पर टेलीमेट्री या वीडियो नहीं | ग्राउंड स्टेशन गंतव्य गलत IP इस्तेमाल करता है | [जाँच 5](https://docs.uavmatrix.com/hi/troubleshooting/vpn-cant-reach-drone/#check-5) |

## जाँच 1: ड्रोन को नेटवर्क पर अधिकृत करें

**ZeroTier:**

1. UAVcast-Pro में **वर्चुअल प्राइवेट नेटवर्क** खोलें। जाँचें कि **VPN चालू करें** **हाँ** पर है, **सेवाएँ** **ZeroTier** है, और **नेटवर्क ID** वही है जो आपके ZeroTier कंट्रोलर से मिला है।
2. **जुड़े नेटवर्क** में अपना नेटवर्क देखें। अगर उसके स्टेटस बैज पर **ACCESS_DENIED** लिखा है, तो ड्रोन जुड़ गया है, पर अधिकृत नहीं है।
3. अपने ZeroTier कंट्रोलर में नेटवर्क खोलें और ड्रोन की node ID वाले सदस्य को अधिकृत करें।
4. UAVcast-Pro में वापस जाकर तब तक रुकें जब तक नेटवर्क की स्थिति `OK` और एक IP पता न दिखाए। वही पता आप लैपटॉप से इस्तेमाल करते हैं।

निजी ZeroTier नेटवर्क पर हर डिवाइस जो जुड़ता है (ड्रोन, लैपटॉप, टैबलेट), पता पाने से पहले कंट्रोलर में एक बार अधिकृत होना चाहिए। (UAVnet नेटवर्क भी निजी हैं; UAVnet बंद किया जा रहा है, इसलिए अपने Tailscale या ZeroTier नेटवर्क पर चले जाएँ।)

**Tailscale:** जब ड्रोन अंदर होता है, तो वह **IPv4 पते** (100.x.y.z) के साथ **कनेक्ट है** दिखाता है। अगर वह **कनेक्ट नहीं है** कहे, तो **वेब लॉगिन → लॉगिन URL बनाएँ** इस्तेमाल करें, या Tailscale एडमिन कंसोल की key के साथ **Auth Key** टैब।

## जाँच 2: लैपटॉप को उसी नेटवर्क पर रखें

दोनों सिरे एक ही ZeroTier नेटवर्क या एक ही tailnet पर होने चाहिए।

- **ZeroTier**: लैपटॉप पर वही Network ID जॉइन करें और लैपटॉप को भी अपने कंट्रोलर में अधिकृत करें। Windows पर ZeroTier ट्रे आइकन देखें; Linux पर `sudo zerotier-cli listnetworks` चलाएँ। स्थिति `OK` होनी चाहिए।
- **Tailscale**: एक समय में Tailscale क्लाइंट एक tailnet पर होता है। लैपटॉप पर `tailscale status` चलाएँ। ड्रोन सूची में होना चाहिए। न हो, तो लैपटॉप किसी दूसरे अकाउंट या tailnet में लॉगिन है।

> **पेयर किए गए ड्रोन को ग्राउंड स्टेशन से उड़ा रहे हैं?**
>
> Fleet Manager अब अपना VPN नहीं चलाता। पेयर किए गए ड्रोन को MavCraft, QGroundControl या Mission Planner से उड़ाने के लिए देखें [ग्राउंड स्टेशन को Fleet Manager से जोड़ें](https://docs.uavmatrix.com/hi/fleet-manager/connect-gcs/)।

## जाँच 3: Tailscale की समाप्त key

Tailscale डिवाइस की keys समाप्त हो जाती हैं। जब ड्रोन की key समाप्त होती है, तो वह tailnet से हट जाता है, जब तक वह फिर से लॉगिन न करे। **वर्चुअल प्राइवेट नेटवर्क** पेज पर **समाप्ति** फ़ील्ड तारीख दिखाता है। Tailscale एडमिन कंसोल में आप ड्रोन के लिए key की समाप्ति बंद कर सकते हैं, ताकि वह किसी प्रोजेक्ट के बीच में न हटे।

## जाँच 4: ड्रोन को पहले इंटरनेट चाहिए

VPN ड्रोन के अपने इंटरनेट कनेक्शन पर चलता है। अगर मॉडेम के पास इंटरनेट नहीं है, तो VPN डिस्कनेक्ट दिखता है या कभी पता नहीं पाता। पहले कनेक्शन ठीक करें: [मॉडेम कनेक्ट है, पर इंटरनेट नहीं](https://docs.uavmatrix.com/hi/troubleshooting/modem-no-internet/)।

## जाँच 5: पहुँच है, पर डेटा नहीं

अगर `ping <drone-vpn-ip>` चलता है:

- **वेब इंटरफ़ेस**: `http://<drone-vpn-ip>/` खोलें। लाइव प्रीव्यू के लिए VPN पर पोर्ट 8889 भी पहुँच में होना चाहिए।
- **टेलीमेट्री और वीडियो**: ये ड्रोन *से* उस पते पर भेजे जाते हैं जो **ग्राउंड स्टेशन → गंतव्य IP या होस्ट** में है। यह लैपटॉप का VPN पता होना चाहिए, ड्रोन का नहीं, और लैपटॉप का Wi-Fi पता भी नहीं। फिर देखें [ग्राउंड स्टेशन पर टेलीमेट्री नहीं दिख रही](https://docs.uavmatrix.com/hi/troubleshooting/no-telemetry-in-gcs/) या [ग्राउंड स्टेशन पर वीडियो नहीं दिख रहा](https://docs.uavmatrix.com/hi/troubleshooting/no-video-in-gcs/)।
- **धीमा, पर चलता है**: Tailscale में **रिले** दिखता है कि कनेक्शन रिले से चल रहा है। रिले वाला कनेक्शन काम करता है, पर देरी जोड़ता है। कुछ मोबाइल नेटवर्क सीधे कनेक्शन की अनुमति नहीं देते, इसलिए उस ऑपरेटर पर रिले ही शायद सबसे अच्छा विकल्प हो।

## अब भी पहुँच नहीं?

**VPN Manager** चुनकर [लॉग डाउनलोड करें](https://docs.uavmatrix.com/hi/troubleshooting/collect-logs/) और उन्हें **[support@uavmatrix.com](mailto:support@uavmatrix.com)** पर भेजें, साथ में ड्रोन और लैपटॉप दोनों से `zerotier-cli listnetworks` या `tailscale status` का आउटपुट।

संबंधित: [VPN सेटिंग्स](https://docs.uavmatrix.com/hi/uavcast-pro/connectivity/vpn/) · [ग्राउंड स्टेशन को Fleet Manager से जोड़ें](https://docs.uavmatrix.com/hi/fleet-manager/connect-gcs/)

Source: https://docs.uavmatrix.com/hi/troubleshooting/vpn-cant-reach-drone/
