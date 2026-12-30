# पेयरिंग कोड अमान्य या समाप्त

> Fleet Manager में UAV पेयर करते समय अमान्य पेयरिंग कोड, समाप्त समय-सीमा और इस संगठन के किसी सदस्य के पास न होने वाले लाइसेंस की त्रुटियाँ ठीक करें।

आपने UAVcast-Pro का कोड Fleet Manager के **डिवाइस पेयर करें** विज़ार्ड में डाला, और उसे अस्वीकार कर दिया गया।

पेयरिंग इस दिशा में काम करता है: **UAVcast-Pro कोड दिखाता है, आप उसे Fleet Manager में टाइप करते हैं**। कोड 8 अंकों का होता है और 5 मिनट तक वैध रहता है।

![Fleet Manager का Connect a drone विज़ार्ड, जिसमें त्रुटि टोस्ट दिख रहा है: This pairing code has expired](https://docs.uavmatrix.com/img/screenshots/fleet-manager/pair-device--code-expired.webp)

*Fleet Manager कोड अस्वीकार कर रहा है: त्रुटि पेयरिंग कोड चरण पर टोस्ट के रूप में दिखती है, यहाँ This pairing code has expired।*

| Fleet Manager में त्रुटि | कारण | समाधान |
| --- | --- | --- |
| **पेयरिंग कोड 8 अंकों का होना चाहिए** / **कृपया 8 अंकों का मान्य कोड डालें** | बहुत कम अंक, या अक्षर | [जाँच 1](https://docs.uavmatrix.com/hi/troubleshooting/pairing-code-invalid/#check-1) |
| **अमान्य पेयरिंग कोड** | टाइपिंग की गलती, या ऐसा कोड जो कभी था ही नहीं | [जाँच 1](https://docs.uavmatrix.com/hi/troubleshooting/pairing-code-invalid/#check-1) |
| **इस पेयरिंग कोड की समय-सीमा समाप्त हो चुकी है** | 5 मिनट से ज़्यादा बीत चुके | [जाँच 2](https://docs.uavmatrix.com/hi/troubleshooting/pairing-code-invalid/#check-2) |
| **यह पेयरिंग कोड पहले ही इस्तेमाल हो चुका है** | कोड एक बार इस्तेमाल हो चुका था | [जाँच 2](https://docs.uavmatrix.com/hi/troubleshooting/pairing-code-invalid/#check-2) |
| **यह लाइसेंस इस संगठन के किसी सदस्य के पास नहीं है** | ड्रोन का लाइसेंस संगठन के बाहर के अकाउंट का है | [जाँच 3](https://docs.uavmatrix.com/hi/troubleshooting/pairing-code-invalid/#check-3) |
| **अमान्य लाइसेंस कुंजी** / **लाइसेंस की अवधि समाप्त हो चुकी है** / **लाइसेंस का रिफ़ंड हो चुका है** | ड्रोन का लाइसेंस स्टोर में मान्य नहीं है | [जाँच 4](https://docs.uavmatrix.com/hi/troubleshooting/pairing-code-invalid/#check-4) |
| **यह UAV पहले से किसी संगठन के साथ पेयर है** | किसी दूसरे संगठन के साथ पेयर है | [जाँच 5](https://docs.uavmatrix.com/hi/troubleshooting/pairing-code-invalid/#check-5) |
| **बहुत ज़्यादा प्रयास। कृपया एक मिनट रुककर फिर कोशिश करें।** | बार-बार कोशिश करने पर रेट लिमिट | एक मिनट रुकें |

## जाँच 1: अभी का कोड टाइप करें

1. UAVcast-Pro में **फ़्लीट मैनेजमेंट** पर जाएँ और **Fleet Manager से कनेक्ट करें** दबाएँ।
2. **पेयरिंग कोड** के नीचे दिखाए गए 8 अंक कॉपी करें।
3. Fleet Manager में **फ़्लीट → डिवाइस पेयर करें** पर जाएँ, संगठन चुनें और **पेयरिंग कोड डालें** के नीचे कोड डालें।

## जाँच 2: नया कोड लें

कोड 5 मिनट तक वैध रहता है और सिर्फ़ एक बार काम करता है। जब **समाप्ति में** शून्य पर पहुँचे, तो UAVcast-Pro में **Fleet Manager से कनेक्ट करें** फिर दबाएँ, नया कोड मिलेगा। अगर UAVcast-Pro को कोई कोड मिल ही न पाए, तो वह दिखाता है: *Unable to connect to Fleet Manager. Please check your internet connection.* पहले ड्रोन का इंटरनेट ठीक करें।

## जाँच 3: लाइसेंस संगठन के बाहर किसी के पास है

Fleet Manager सिर्फ़ उस ड्रोन को स्वीकार करता है जिसका UAVcast-Pro लाइसेंस उसी संगठन के किसी सदस्य ने खरीदा हो, जिसमें आप पेयर कर रहे हैं। मिलान उस स्टोर अकाउंट के ईमेल पते से होता है जिसके पास लाइसेंस है।

इनमें से किसी एक तरीके से ठीक करें:

- जिस अकाउंट ने लाइसेंस खरीदा है, उसे संगठन में (**टीम**) आमंत्रित करें, फिर दोबारा पेयर करें।
- ऐसे संगठन में पेयर करें जहाँ लाइसेंस का मालिक सदस्य हो।
- अगर लाइसेंस आपके किसी दूसरे ईमेल पते से खरीदा गया था, तो **[support@uavmatrix.com](mailto:support@uavmatrix.com)** से कहें कि वह पता आपके Fleet Manager यूज़र में लाइसेंस ईमेल के रूप में जोड़ दें।

देखें [Fleet Manager में लाइसेंस](https://docs.uavmatrix.com/hi/fleet-manager/licenses/)।

## जाँच 4: लाइसेंस मान्य नहीं है

ड्रोन पर **ऐप्लिकेशन → लाइसेंस प्रबंधन** खोलें और **लाइसेंस स्थिति** जाँचें। समाप्त या रिफ़ंड हुए लाइसेंस को [uavmatrix.com](https://uavmatrix.com/) पर रिन्यू करना होगा। अगर UAVcast-Pro के पास खुद कोई सक्रिय लाइसेंस नहीं है, तो वह कोई कोड नहीं माँग सकता (*No valid license found. Please activate your license first.*): देखें [UAVcast-Pro का लाइसेंस सक्रिय नहीं हो रहा](https://docs.uavmatrix.com/hi/troubleshooting/license-activation-failed/)।

## जाँच 5: किसी और जगह पहले से पेयर है

एक UAV एक ही संगठन का होता है। उसे दूसरे में ले जाने के लिए पहले पुराने संगठन से हटाएँ। उसी संगठन में दोबारा पेयर करना मान्य है और UAV का इतिहास बना रहता है। देखें [UAV हटाएँ या ट्रांसफ़र करें](https://docs.uavmatrix.com/hi/fleet-manager/fleet/remove-or-transfer/)।

## अब भी अस्वीकार हो रहा है?

ठीक त्रुटि का टेक्स्ट, UAV का होस्टनेम और संगठन का नाम **[support@uavmatrix.com](mailto:support@uavmatrix.com)** पर भेजें।

संबंधित: [UAVcast-Pro में Fleet Manager पेयरिंग](https://docs.uavmatrix.com/hi/uavcast-pro/fleet-pairing/) · [पहला UAV पेयर करें](https://docs.uavmatrix.com/hi/fleet-manager/pair-uav/)

Source: https://docs.uavmatrix.com/hi/troubleshooting/pairing-code-invalid/
