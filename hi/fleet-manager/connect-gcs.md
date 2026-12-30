# ग्राउंड स्टेशन कनेक्ट करें

> पेयरिंग के बाद Fleet Manager आपके ड्रोन को बिना VPN और बिना किसी सेटअप के दिखाता है। MavCraft से ड्रोन के डायरेक्ट लिंक पर उड़ाएँ, या QGroundControl या Mission Planner से ड्रोन के अपने VPN पर।

एक बार ड्रोन [पेयर](https://docs.uavmatrix.com/hi/fleet-manager/pair-uav/) हो जाए, तो Fleet Manager उसे पहले से लाइव मैप पर दिखाता है, उसकी टेलीमेट्री भेजता है और आपको उसे नियंत्रित करने देता है, और इसके लिए न VPN चाहिए न कोई सेटअप। यह कनेक्शन ड्रोन के अपने एन्क्रिप्टेड लिंक पर चलता है, इसलिए ज़्यादातर टीमों के लिए **यहाँ और कुछ करने को नहीं है**: ब्राउज़र में Fleet Manager ही आपका ग्राउंड स्टेशन है।

इस पेज का बाक़ी हिस्सा तभी चाहिए जब आप अपने कंप्यूटर पर अलग ग्राउंड कंट्रोल सॉफ़्टवेयर से भी ड्रोन उड़ाना चाहते हैं।

> **Fleet Manager VPN अब बंद हो चुका है**
>
> Fleet Manager अब आपके संगठन के लिए कोई निजी VPN नहीं चलाता। ड्रोन अपने एन्क्रिप्टेड कनेक्शन से Fleet Manager तक पहुँचते हैं, और ग्राउंड स्टेशन नीचे बताए अनुसार या तो ड्रोन के डायरेक्ट लिंक से, या ड्रोन के अपने VPN से जुड़ता है। UAVcast-Pro में सेट किया गया ड्रोन का अपना Tailscale या ZeroTier नेटवर्क अब भी काम करता है।

## MavCraft से उड़ाएँ

[MavCraft](https://docs.uavmatrix.com/hi/mavcraft/) UAVmatrix का ग्राउंड कंट्रोल ऐप है, जो Windows, macOS और Linux पर चलता है। यह ड्रोन के **Direct link** से सीधे ड्रोन से जुड़ता है, इसके लिए न VPN चाहिए, न पोर्ट फ़ॉरवर्डिंग, और राउटर में कुछ खोलना भी नहीं पड़ता।

1. **ड्रोन का Connect ID कॉपी करें।** Fleet Manager में साइडबार का **Connect GCS** खोलें। आपके हर ड्रोन के सामने एक **Connect ID** दिखता है, जो उसके डायरेक्ट लिंक की पहचान है। जिस ड्रोन को उड़ाना है, उसका Connect ID कॉपी करें।
2. **MavCraft में कनेक्शन जोड़ें।** MavCraft में कनेक्शन जोड़ें और Connect ID चिपकाएँ। (Fleet Manager में ड्रोन के **Open in MavCraft** कार्ड को खोलने पर Connect ID अपने आप भर जाता है।)
3. **ड्रोन पर ग्राउंड स्टेशन को मंज़ूरी दें।** UAVcast-Pro खोलें, **Ground Control Stations** पर जाएँ, और **Direct link** के अंतर्गत इंतज़ार कर रहे ग्राउंड स्टेशन के लिए **Allow** चुनें। MavCraft पर दिखने वाला 6 अंकों का कोड पुष्टि करें।

अब MavCraft डायरेक्ट लिंक से ड्रोन का वीडियो और टेलीमेट्री पाता है। हर ग्राउंड स्टेशन को ड्रोन-दर-ड्रोन मंज़ूरी मिलती है, इसलिए कोई एक ऑपरेटर किसी दूसरे ऑपरेटर के ड्रोन तक नहीं पहुँचता।

## QGroundControl या Mission Planner से उड़ाएँ

QGroundControl और Mission Planner डायरेक्ट लिंक के बजाय एक निजी नेटवर्क के ज़रिए ड्रोन तक पहुँचते हैं। यह नेटवर्क Fleet Manager अब नहीं देता, इसलिए ड्रोन का **अपना VPN** इस्तेमाल करें:

1. **UAVcast-Pro में VPN चालू करें।** ड्रोन पर UAVcast-Pro खोलें और VPN सेटिंग्स में **Tailscale** या **ZeroTier** चालू करें। देखें [4G पर VPN से ड्रोन तक पहुँचें](https://docs.uavmatrix.com/hi/uavcast-pro/connectivity/vpn/)।

2. **ग्राउंड स्टेशन को उसी नेटवर्क पर लाएँ।** QGroundControl या Mission Planner वाले लैपटॉप को उसी Tailscale tailnet या ZeroTier नेटवर्क से जोड़ें, ताकि उसे ड्रोन के साथ एक निजी पता मिले।

3. **स्ट्रीम उसी पर भेजें।** UAVcast-Pro में **Ground Control Stations** खोलें और लैपटॉप का VPN पता उसके टेलीमेट्री और वीडियो पोर्ट के साथ एक डेस्टिनेशन के रूप में जोड़ें। देखें [ग्राउंड स्टेशन पर टेलीमेट्री और वीडियो भेजें](https://docs.uavmatrix.com/hi/uavcast-pro/ground-stations/)।

4. **ग्राउंड कंट्रोल सॉफ़्टवेयर कनेक्ट करें।**

   - **QGroundControl:** UDP 14550 की टेलीमेट्री अपने आप जुड़ती है। वीडियो के लिए **Application Settings → Video** खोलें, **Source** को **UDP h.264 Video Stream** पर सेट करें और UDP पोर्ट वही डालें जो आपने UAVcast-Pro में सेट किया है।
   - **Mission Planner:** कनेक्शन ड्रॉप-डाउन में **UDP** चुनें, **Connect** चुनें और टेलीमेट्री पोर्ट डालें।

एक लैपटॉप पर कई ड्रोन और पोर्ट के लेआउट के लिए देखें [कई ग्राउंड स्टेशनों पर स्ट्रीम करें](https://docs.uavmatrix.com/hi/guides/multiple-ground-stations/)।

Source: https://docs.uavmatrix.com/hi/fleet-manager/connect-gcs/
