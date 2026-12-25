# Fleet Manager समस्या निवारण

> Fleet Manager की आम समस्याएँ ठीक करें: पेयरिंग की गड़बड़ियाँ, PAIRING या ऑफ़लाइन पर अटके ड्रोन, दोबारा पेयर करना ज़रूरी, स्ट्रीम न आना और विफल कमांड।

जो आप देख रहे हैं, वहीं से शुरू करें। हर पंक्ति नीचे दिए हुए हल से या साझा [समस्या निवारण](https://docs.uavmatrix.com/hi/troubleshooting/) पेजों में से किसी से जुड़ती है।

| आप क्या देख रहे हैं | संभावित कारण | कहाँ जाएँ |
| --- | --- | --- |
| **अमान्य पेयरिंग कोड**, **इस पेयरिंग कोड की समय-सीमा समाप्त हो चुकी है**, **यह पेयरिंग कोड पहले ही इस्तेमाल हो चुका है** | टाइपिंग की गलती, 5 मिनट से पुराना कोड, या कोड पहले ही इस्तेमाल हो चुका है | [पेयरिंग कोड अमान्य या समाप्त](https://docs.uavmatrix.com/hi/troubleshooting/pairing-code-invalid/) |
| **यह लाइसेंस इस संगठन के किसी सदस्य के पास नहीं है** | लाइसेंस ऐसे ईमेल से खरीदा गया जो सदस्य नहीं है | [दूसरे ईमेल से खरीदे लाइसेंस](https://docs.uavmatrix.com/hi/fleet-manager/licenses/#licenses-bought-with-another-email) |
| **यह UAV पहले से किसी संगठन के साथ पेयर है** | ड्रोन अभी भी किसी दूसरे संगठन से जुड़ा है | [ड्रोन ले जाएँ](https://docs.uavmatrix.com/hi/fleet-manager/fleet/remove-or-transfer/#move-a-drone-to-another-organization) |
| UAVcast-Pro में **कोई मान्य लाइसेंस नहीं मिला** या **अमान्य या निष्क्रिय लाइसेंस** दिखता है | लाइसेंस ड्रोन पर ऐक्टिवेट नहीं है, समाप्त हो गया या रिफ़ंड हो गया | [लाइसेंस ऐक्टिवेट नहीं हो रहा](https://docs.uavmatrix.com/hi/troubleshooting/license-activation-failed/) |
| कोई **डिवाइस पेयर करें** बटन नहीं | आप Viewer हैं | [भूमिकाएँ और अनुमतियाँ](https://docs.uavmatrix.com/hi/fleet-manager/team/roles-and-permissions/) |
| ड्रोन **PAIRING** पर अटका है | ड्रोन ने अभी ब्रोकर से कनेक्ट नहीं किया | [PAIRING पर अटका](https://docs.uavmatrix.com/hi/fleet-manager/troubleshooting/#stuck-on-pairing) |
| ड्रोन **OFFLINE** है | इंटरनेट नहीं, पोर्ट 8883 रुका है, या UAVcast-Pro नहीं चल रहा | [Fleet Manager में ड्रोन ऑफ़लाइन](https://docs.uavmatrix.com/hi/troubleshooting/drone-offline-fleet-manager/) |
| **दोबारा पेयर करना ज़रूरी** | पुराना कनेक्शन सर्टिफ़िकेट | [ड्रोन दोबारा पेयर करें](https://docs.uavmatrix.com/hi/fleet-manager/fleet/remove-or-transfer/#re-pair-a-drone) |
| मैप पर **NO MAVLINK** | UAVcast-Pro को फ़्लाइट कंट्रोलर से कोई डेटा नहीं मिल रहा | [कोई MAVLink हार्टबीट नहीं](https://docs.uavmatrix.com/hi/troubleshooting/no-mavlink-heartbeat/) |
| बाइंडिंग विफल: **डिवाइस पर कॉन्फ़िगरेशन नहीं भेजा जा सका - हो सकता है वह ऑफ़लाइन हो** | ड्रोन ऑफ़लाइन है, या 15 सेकंड में पुष्टि नहीं की | [बाइंडिंग सहेजी नहीं जा रही](https://docs.uavmatrix.com/hi/fleet-manager/troubleshooting/#binding-wont-save) |
| बाइंडिंग है, लेकिन ग्राउंड स्टेशन में टेलीमेट्री या वीडियो नहीं | फ़ायरवॉल, गलत पोर्ट, या स्ट्रीम बंद है | [ग्राउंड स्टेशन पर कोई स्ट्रीम नहीं](https://docs.uavmatrix.com/hi/fleet-manager/troubleshooting/#no-stream-at-the-ground-station) |
| ग्राउंड स्टेशन VPN से जुड़ा है, लेकिन ड्रोन तक नहीं पहुँच रहा | डिवाइस का प्रकार, ड्रोन VPN पर नहीं, या UDP रुका है | [VPN से जुड़ा है, लेकिन ड्रोन तक नहीं पहुँच पा रहे](https://docs.uavmatrix.com/hi/troubleshooting/vpn-cant-reach-drone/) |
| कमांड काम नहीं कर रहीं, **UAVcast अपग्रेड ज़रूरी है** | ड्रोन ऑफ़लाइन है, Viewer भूमिका है, या UAVcast-Pro पुराना है | [कमांड विफल होना](https://docs.uavmatrix.com/hi/fleet-manager/troubleshooting/#commands-fail) |
| दूर से UAVcast-Pro खोलते समय **अनुरोध का समय समाप्त हो गया। हो सकता है कि UAVcast तक पहुँच न हो।** | प्रॉक्सी के ज़रिए धीमा लिंक | [प्रॉक्सी धीमी या अधूरी है](https://docs.uavmatrix.com/hi/fleet-manager/troubleshooting/#proxy-is-slow-or-incomplete) |
| निमंत्रण ईमेल कभी नहीं आया | स्पैम फ़िल्टर, या गलत पता | [निमंत्रण नहीं मिला](https://docs.uavmatrix.com/hi/fleet-manager/troubleshooting/#invitation-not-received) |

## PAIRING पर अटका

**PAIRING** का मतलब है कि Fleet Manager ने कोड स्वीकार कर लिया है और ड्रोन की पहली MQTT हार्टबीट का इंतज़ार है।

1. UAVcast-Pro के **फ़्लीट प्रबंधन** पेज को देखें। अगर वहाँ अब भी **Manager के पेयरिंग की पुष्टि का इंतज़ार...** लिखा है, तो ड्रोन ने अभी सर्टिफ़िकेट नहीं लिया है। जाँचें कि उसके पास इंटरनेट है।

2. ड्रोन से TCP 8883 का आउटबाउंड कनेक्शन जाँचें:

   ```bash
   nc -vz fleet-manager.uavmatrix.com 8883
   ```

3. अगर आपने उसी ड्रोन का **पुराना** कोड डाला है (उदाहरण के लिए **Fleet Manager से कनेक्ट करें** दो बार चुनने के बाद), तो UAVcast-Pro वह कोड इंतज़ार नहीं कर रहा। अगर **Fleet से डिस्कनेक्ट करें** दिखे तो उसे चुनें, नया कोड लें और उसी संगठन में फिर से पेयर करें। ड्रोन अपना रिकॉर्ड रखता है।

कोड की समय-सीमा खत्म होने के बाद ड्रोन के पास सर्टिफ़िकेट लेने के लिए 15 मिनट होते हैं। उसके बाद फिर से पेयर करें।

## बाइंडिंग सहेजी नहीं जा रही

Fleet Manager बाइंडिंग तभी सहेजता है जब ड्रोन उसकी पुष्टि कर दे। जाँचें कि ड्रोन **ऑनलाइन** दिख रहा है, फिर दोबारा कोशिश करें। अगर ड्रोन ऑनलाइन है, फिर भी बाइंडिंग विफल हो रही है, तो हो सकता है ड्रोन VPN पर न हो: **नेटवर्क → कनेक्टेड डिवाइस** में उसका प्रकार **UAV** देखें, या **ड्रोन पर पुश करें** इस्तेमाल करें।

## ग्राउंड स्टेशन पर कोई स्ट्रीम नहीं

1. **नेटवर्क → स्ट्रीम बाइंडिंग** पर जाँचें कि **वीडियो** और **टेलीमेट्री** चालू हैं, और **पोर्ट** नोट करें।
2. जाँचें कि ग्राउंड स्टेशन सॉफ़्टवेयर उन्हीं पोर्ट पर सुन रहा है। लैपटॉप पर सिर्फ़ पहला ड्रोन 5600 / 14550 इस्तेमाल करता है; हर अगले ड्रोन के अपने पोर्ट होते हैं।
3. लैपटॉप के फ़ायरवॉल में उन पोर्ट पर इनबाउंड UDP की अनुमति दें। Windows पर QGroundControl या Mission Planner को **Private** और **Public** नेटवर्क दोनों पर अनुमति दें।
4. लैपटॉप पर `tailscale status` चलाएँ और जाँचें कि ड्रोन सूची में है।

अधिक जानकारी: [ग्राउंड स्टेशन में कोई टेलीमेट्री नहीं](https://docs.uavmatrix.com/hi/troubleshooting/no-telemetry-in-gcs/) और [ग्राउंड स्टेशन में कोई वीडियो नहीं](https://docs.uavmatrix.com/hi/troubleshooting/no-video-in-gcs/)।

## कमांड विफल होना

- ड्रोन **ऑनलाइन** होना चाहिए।
- सिर्फ़ Owner और Admin कमांड भेज सकते हैं। Viewer को कमांड बटन नहीं दिखते, और सर्वर उनकी कमांड स्वीकार नहीं करता।
- ARM, DISARM और उड़ान से पहले की कैलिब्रेशन के लिए UAVcast-Pro 6.3.0_rc13 या नया चाहिए। [UAVcast-Pro अपडेट करें](https://docs.uavmatrix.com/hi/get-started/updating/)।
- फ़्लाइट कंट्रोलर कमांड ठुकरा सकता है, जैसे उड़ान-पूर्व जाँच विफल होने पर ARM न होना। उसका संदेश मैप पॉपअप या **लॉग** टैब में पढ़ें।

## प्रॉक्सी धीमी या अधूरी है

**प्रॉक्सी से खोलें** हर पेज अनुरोध को ड्रोन के लिंक से भेजता है, हर अनुरोध के लिए 30 सेकंड की सीमा के साथ, और लाइव (WebSocket) सुविधाएँ नहीं चलातीं। कमज़ोर मोबाइल लिंक पर पेज पूरी तरह लोड होने का इंतज़ार करें, या VPN से जुड़कर **VPN से खोलें** इस्तेमाल करें। देखें [UAVcast-Pro दूर से खोलें](https://docs.uavmatrix.com/hi/fleet-manager/fleet/remote-uavcast/)।

## निमंत्रण नहीं मिला

व्यक्ति से स्पैम फ़ोल्डर जाँचने को कहें। **टीम** में **लंबित निमंत्रण** के तहत ईमेल देखें। अगर वह गलत है, तो उसे **निरस्त करें** और फिर से आमंत्रित करें। निमंत्रण 7 दिनों में समाप्त हो जाते हैं।

## फिर भी अटके हैं

सपोर्ट बटन से स्क्रीनशॉट के साथ टिकट खोलें, या [support@uavmatrix.com](mailto:support@uavmatrix.com) पर ईमेल करें। ड्रोन का नाम और डिवाइस ID (उसके UAV पेज पर) शामिल करें। UAVcast-Pro का लॉग बंडल (ZIP) [support@uavmatrix.com](mailto:support@uavmatrix.com) पर अपने टिकट नंबर के साथ ईमेल करें, क्योंकि टिकट सिर्फ़ इमेज लेता है। देखें [सपोर्ट](https://docs.uavmatrix.com/hi/fleet-manager/support/) और [लॉग इकट्ठा करें](https://docs.uavmatrix.com/hi/troubleshooting/collect-logs/)।

Source: https://docs.uavmatrix.com/hi/fleet-manager/troubleshooting/
