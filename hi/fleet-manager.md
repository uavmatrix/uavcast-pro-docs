# Fleet Manager

> UAVmatrix Fleet Manager हर UAVcast-Pro ड्रोन को एक लाइव मैप पर दिखाता है, साथ में रिमोट कंट्रोल, मिशन, ग्राउंड स्टेशन कनेक्शन और टीम की भूमिकाएँ।

UAVmatrix Fleet Manager एक वेब ऐप है, जो [fleet-manager.uavmatrix.com](https://fleet-manager.uavmatrix.com/) पर है। इसकी मदद से एक ही जगह से कई ड्रोन चलाए जा सकते हैं। UAVcast-Pro चलाने वाला हर ड्रोन आपके संगठन से पेयर किया जा सकता है। उसके बाद आप उसे एक लाइव मैप पर देखते हैं, उसका टर्मिनल खोलते हैं, कमांड भेजते हैं, मिशन अपलोड करते हैं, और उसका वीडियो व टेलीमेट्री उन ग्राउंड स्टेशनों पर भेजते हैं जिन्हें आपके पायलट इस्तेमाल करते हैं।

![Fleet Manager डैशबोर्ड, जिसमें आँकड़ों के कार्ड, UAV स्थिति सूची और हाल की गतिविधि है](https://docs.uavmatrix.com/img/screenshots/fleet-manager/dashboard.webp)

*डैशबोर्ड: आँकड़ों के कार्ड, UAV स्थिति सूची और कई टीम सदस्यों की हाल की गतिविधि।*

## आप इससे क्या कर सकते हैं

[अपना पहला ड्रोन जोड़ें8 अंकों के कोड से एक UAVcast-Pro ड्रोन को लगभग दो मिनट में पेयर करें।](https://docs.uavmatrix.com/hi/fleet-manager/pair-uav/)[फ़्लीट को लाइव ट्रैक करेंसभी ड्रोन एक मैप पर, स्थिति रिंग, 5 मिनट के ट्रेल और फ़ॉलो मोड के साथ।](https://docs.uavmatrix.com/hi/fleet-manager/map/)[ड्रोन रिमोटली कंट्रोल करेंब्राउज़र से फ़्लाइट मोड, ARM और DISARM, मिशन और उड़ान से पहले की कैलिब्रेशन।](https://docs.uavmatrix.com/hi/fleet-manager/fleet/remote-control/)[ग्राउंड स्टेशन कनेक्ट करेंMavCraft से ड्रोन के डायरेक्ट लिंक पर उड़ाएँ, या अपने VPN पर QGroundControl या Mission Planner से।](https://docs.uavmatrix.com/hi/fleet-manager/connect-gcs/)[अपनी टीम को आमंत्रित करेंहर संगठन के लिए Owner, Admin और Viewer भूमिकाएँ।](https://docs.uavmatrix.com/hi/fleet-manager/team/)[मिशन प्लान करेंवेपॉइंट बनाएँ, संगठन के लिए मिशन सहेजें और उन्हें किसी भी ऑनलाइन ड्रोन पर अपलोड करें।](https://docs.uavmatrix.com/hi/fleet-manager/missions/)

## यह कैसे काम करता है

Fleet Manager सीधे फ़्लाइट कंट्रोलर से बात नहीं करता। यह काम ड्रोन के कम्पेनियन कंप्यूटर पर चलने वाला UAVcast-Pro करता है, और Fleet Manager से एक एन्क्रिप्टेड कनेक्शन रखता है:

1. **पेयरिंग।** UAVcast-Pro Fleet Manager से एक पेयरिंग कोड माँगता है। आप वह कोड Fleet Manager में डालते हैं। फिर Fleet Manager ड्रोन को उसका अपना क्लाइंट सर्टिफ़िकेट देता है।
2. **कंट्रोल चैनल।** ड्रोन TLS के ज़रिए पोर्ट **8883** पर Fleet Manager के MQTT ब्रोकर से जुड़ता है, और उसी सर्टिफ़िकेट से खुद को प्रमाणित करता है। टेलीमेट्री, हार्टबीट, कमांड, टर्मिनल सेशन और UAVcast-Pro वेब इंटरफ़ेस तक रिमोट एक्सेस, सब इसी कनेक्शन से गुज़रते हैं। यह NAT और मोबाइल नेटवर्क के पीछे भी काम करता है, क्योंकि ड्रोन हमेशा बाहर की ओर जुड़ता है।
3. **ग्राउंड कंट्रोल सॉफ़्टवेयर (वैकल्पिक)।** अपने कंप्यूटर के सॉफ़्टवेयर से भी ड्रोन उड़ाने के लिए MavCraft ड्रोन के डायरेक्ट लिंक से जुड़ता है, और QGroundControl या Mission Planner ड्रोन के अपने VPN से। ड्रोन को दिखाने और नियंत्रित करने के लिए Fleet Manager को इनमें से किसी की ज़रूरत नहीं है। देखें [ग्राउंड स्टेशन कनेक्ट करें](https://docs.uavmatrix.com/hi/fleet-manager/connect-gcs/)।

## अवधारणाएँ

| शब्द | Fleet Manager में इसका मतलब |
| --- | --- |
| **संगठन** | आपकी कंपनी या टीम। ड्रोन, मिशन और सदस्य एक संगठन के होते हैं। हर उपयोगकर्ता एक संगठन का मालिक हो सकता है और किसी भी संख्या के दूसरे संगठनों का सदस्य हो सकता है। |
| **UAV** | एक ड्रोन (या रोवर, बोट या कोई और वाहन) जिस पर UAVcast-Pro चलता है, और जो एक समय में एक ही संगठन से पेयर होता है। Fleet Manager उसे एक डिवाइस ID से पहचानता है, जिसे UAVcast-Pro कम्पेनियन कंप्यूटर के CPU सीरियल और बूट डिस्क से बनाता है। इसलिए रीबूट या नेटवर्क बदलने पर भी उसकी पहचान वही रहती है। |
| **पेयरिंग** | UAVcast-Pro द्वारा दिखाए गए 8 अंकों के कोड से UAV को एक संगठन से जोड़ना। कोड 5 मिनट तक मान्य रहता है। |
| **ग्राउंड स्टेशन (GCS)** | MavCraft, QGroundControl, Mission Planner या ऐसा ही सॉफ़्टवेयर चलाने वाला लैपटॉप या PC, जो ड्रोन का वीडियो और टेलीमेट्री पाता है। देखें [ग्राउंड स्टेशन कनेक्ट करें](https://docs.uavmatrix.com/hi/fleet-manager/connect-gcs/)। |
| **Connect ID** | उस ड्रोन के डायरेक्ट लिंक की पहचान। इसे MavCraft में चिपकाएँ, तो VPN के बिना ड्रोन उड़ाया जा सकता है। |
| **भूमिकाएँ** | **Owner**, **Admin** या **Viewer**, जो हर संगठन के लिए अलग से तय होती हैं। Viewer देख सकते हैं; Owner और Admin पेयर, कंट्रोल और कॉन्फ़िगर कर सकते हैं। देखें [भूमिकाएँ और अनुमतियाँ](https://docs.uavmatrix.com/hi/fleet-manager/team/roles-and-permissions/)। |
| **लाइसेंस और सीटें** | हर पेयर किए UAV को संगठन के किसी सदस्य के नाम का सक्रिय UAVcast-Pro लाइसेंस चाहिए। टीम के सदस्य सीट नहीं लेते। देखें [लाइसेंस](https://docs.uavmatrix.com/hi/fleet-manager/licenses/)। |
| **स्थिति और अलर्ट** | मैप और फ़्लीट सूची पर ऑनलाइन, ऑफ़लाइन, NO MAVLINK और GPS की चेतावनियाँ, साथ में सिस्टम घोषणाएँ। देखें [स्थिति संकेतक और सूचनाएँ](https://docs.uavmatrix.com/hi/fleet-manager/alerts-and-status/)। |

## आपको क्या चाहिए

Fleet Manager आपके UAVcast-Pro लाइसेंस में शामिल है: इसकी अलग सदस्यता नहीं है, और अतिरिक्त सीटें भी नहीं लगतीं।

> Fleet Manager, UAVcast-Pro लाइसेंस के साथ शामिल है। जोड़े गए हर ड्रोन को एक लाइसेंस चाहिए।
>
> [UAVcast-Pro खरीदें](https://uavmatrix.com/hi/checkout) · [प्लान और कीमतें देखें](https://uavmatrix.com/hi/products)

- एक UAVmatrix अकाउंट (वही जिससे आप [uavmatrix.com](https://uavmatrix.com/) पर लाइसेंस खरीदते हैं)।
- कम से कम एक कम्पेनियन कंप्यूटर, जिस पर UAVcast-Pro इंस्टॉल हो और उसका लाइसेंस ऐक्टिवेट हो। देखें [इंस्टॉलेशन](https://docs.uavmatrix.com/hi/get-started/installation/) और [अपना लाइसेंस ऐक्टिवेट करें](https://docs.uavmatrix.com/hi/get-started/license-activation/)।
- ड्रोन पर इंटरनेट, जिसमें आउटबाउंड HTTPS (443) और TCP **8883** खुले हों।

## शुरुआत यहाँ से

1. [अपना संगठन सेट करें](https://docs.uavmatrix.com/hi/fleet-manager/set-up-organization/)
2. [अपना पहला ड्रोन जोड़ें](https://docs.uavmatrix.com/hi/fleet-manager/pair-uav/)
3. [ग्राउंड स्टेशन कनेक्ट करें](https://docs.uavmatrix.com/hi/fleet-manager/connect-gcs/)
4. [अपनी टीम को आमंत्रित करें](https://docs.uavmatrix.com/hi/fleet-manager/team/)

Source: https://docs.uavmatrix.com/hi/fleet-manager/
