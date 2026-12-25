# लाइव जाएं

> YouTube की स्ट्रीम कुंजी कहाँ मिलती है, MavCraft GCS में कहाँ चिपकाएँ, और HUD के साथ लाइव कैसे जाएँ। Twitch, Facebook, कोई भी RTMP सर्वर और SRT भी।

**लाइव जाएं** ड्रोन का वीडियो, उस पर बना HUD सहित, सीधे MavCraft से YouTube, Twitch, Facebook, आपके अपने सर्वर या किसी ब्रॉडकास्ट रिसीवर पर भेजता है। आपको OBS या कोई और प्रोग्राम नहीं चाहिए।

दाईं ओर का **वीडियो** टैब खोलें और **लाइव जाएं** सेक्शन खोलें।

## YouTube पर स्ट्रीम करना

YouTube से आपको एक चीज़ चाहिए: आपकी **स्ट्रीम कुंजी**। यह YouTube को बताती है कि वीडियो किस चैनल का है।

### 1. स्ट्रीम कुंजी कॉपी करें

*YouTube Studio का चित्र: 1 ऊपर दाएँ Create बटन, जिसके मेन्यू में Go live; 2 बाएँ मेन्यू में Stream; 3 Stream key फ़ील्ड, उसके बगल में Copy बटन।*

*चित्र YouTube Studio में स्ट्रीम कुंजी कहाँ है।*

1. MavCraft में **लाइव जाएं** सेक्शन के **YouTube Studio खोलें** पर क्लिक करें, और अपने चैनल में साइन इन करें।
2. ऊपर दाईं ओर **बनाएँ** पर क्लिक करें, फिर **Go live**।
3. बाईं ओर के मेन्यू में **स्ट्रीम** पर क्लिक करें। पहली बार **Create stream** पर क्लिक करें और उसे एक शीर्षक दें।
4. **स्ट्रीम कुंजी** के बगल में **कॉपी करें** पर क्लिक करें।

उस पेज पर स्ट्रीम URL की ज़रूरत नहीं। MavCraft YouTube का पता पहले से जानता है और वीडियो एन्क्रिप्टेड भेजता है।

> **इस चैनल पर पहली बार?**
>
> YouTube लाइव स्ट्रीमिंग चालू करने में **24 घंटे तक** ले सकता है, और चैनल का सत्यापन होना चाहिए। इसे उस दिन से एक दिन पहले कर लें जब आपको ज़रूरत हो। YouTube Help में देखें [लाइव स्ट्रीमिंग शुरू करें](https://support.google.com/youtube/answer/2474026)।

### 2. MavCraft में चिपकाएँ और लाइव जाएँ

![लाइव जाएं सेक्शन, पाँच नंबर वाले निशानों के साथ: इस पर स्ट्रीम करें को YouTube पर सेट, स्ट्रीम कुंजी का खाना बिंदुओं से भरा, भेजें को वीडियो + HUD पर सेट, बिटरेट, और नारंगी लाइव जाएं बटन](https://docs.uavmatrix.com/hi/img/mavcraft/settings/golive-youtube.webp)

1. **इस पर स्ट्रीम करें** को **YouTube** पर सेट करें।
2. **स्ट्रीम कुंजी** में कुंजी चिपकाएँ और **Enter** दबाएँ। यह इस कंप्यूटर की की-चेन में सहेजी जाती है, इसलिए यह आप एक बार ही करते हैं।
3. चुनें कि **भेजें** में क्या जाए। **वीडियो + HUD** आमतौर पर यही होता है।
4. पहली बार के लिए आकार और बिटरेट वैसे ही रहने दें। देखें [तस्वीर की गुणवत्ता](https://docs.uavmatrix.com/hi/mavcraft/settings/go-live/#quality)।
5. **लाइव जाएं** पर क्लिक करें।

### 3. जाँचें कि आप लाइव हैं

![स्ट्रीम के दौरान लाइव जाएं सेक्शन का निचला हिस्सा: स्ट्रीमिंग रोकें बटन, और लाल बिंदु वाली एक पंक्ति: लाइव, 1280×720, 30 fps, 4.1 Mbit/s, GPU एन्कोडर, ध्वनि चालू](https://docs.uavmatrix.com/hi/img/mavcraft/settings/golive-live.webp)

बटन के नीचे की पंक्ति **लाइव** दिखाती है, जब YouTube वीडियो स्वीकार कर ले। इसमें कुछ सेकंड लगते हैं।

हर पेज पर ऊपरी पट्टी में लाल **LIVE** चिप, प्रसारण के समय के साथ, रहता है, ताकि आप भूलें नहीं कि स्ट्रीम चालू है। उस पर क्लिक करके इन सेटिंग्स पर वापस जाएँ।

![प्रसारण के समय के साथ ऊपरी पट्टी में LIVE चिप](data:image/webp;base64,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)

YouTube Studio में तस्वीर कुछ सेकंड बाद दिखती है। अगर आपकी स्ट्रीम के लिए **auto-start** बंद है, तो YouTube Studio में भी **Go live** दबाएँ।

काम पूरा होने पर MavCraft में **स्ट्रीमिंग रोकें** पर क्लिक करें।

> **पहले निजी में आज़माएँ**
>
> परीक्षण से पहले YouTube Studio में स्ट्रीम को **निजी** या **असूचीबद्ध** पर सेट करें। दर्शक वह सब देखते हैं जो HUD दिखाता है।

> **स्ट्रीम कुंजी गुप्त रखें**
>
> जिसके पास आपकी कुंजी हो, वह आपके चैनल पर स्ट्रीम कर सकता है। MavCraft कभी सहेजी हुई कुंजी नहीं दिखाता, और वह सेटिंग्स फ़ाइलों या लॉग में कभी नहीं लिखी जाती। अगर कुंजी लीक हो गई हो, उदाहरण के लिए किसी स्क्रीनशॉट में, तो YouTube Studio में उसके बगल में **रीसेट** पर क्लिक करें और नई कुंजी MavCraft में चिपकाएँ।

## Twitch, Facebook और दूसरे RTMP सर्वर

![लाइव जाएं सेक्शन, इस पर स्ट्रीम करें RTMP पर सेट, rtmps://live.example.com/app से शुरू होने वाला सर्वर पता, और बिंदुओं के रूप में दिखती स्ट्रीम कुंजी](https://docs.uavmatrix.com/hi/img/mavcraft/settings/golive-rtmp.webp)

1. **इस पर स्ट्रीम करें** को **RTMP** पर सेट करें।
2. नीचे की तालिका से **सर्वर** का पता टाइप करें।
3. **स्ट्रीम कुंजी** चिपकाएँ और **Enter** दबाएँ।
4. **लाइव जाएं** पर क्लिक करें।

अगर आपको एक लंबा पता मिला है जिसके अंत में कुंजी है, तो पूरा पता **सर्वर** में चिपकाएँ। MavCraft कुंजी को उसके अपने खाने में ले जाता है।

| सेवा | सर्वर | कुंजी कहाँ मिलती है |
| --- | --- | --- |
| Twitch | `rtmp://live.twitch.tv/app` | Creator Dashboard › Settings › Stream, **Primary Stream key** |
| Facebook | कुंजी के बगल में दिखाया गया **Server URL** | Live Producer › Streaming software |
| Vimeo, Wowza और दूसरे | इवेंट की सेटिंग्स में RTMP या RTMPS पता | वही पेज |
| आपका अपना MediaMTX या nginx-rtmp सर्वर | `rtmp://192.168.1.10/live` | जो नाम चाहें, जैसे `drone` |

जब सेवा देती हो, तो `rtmps://` से शुरू होने वाला पता चुनें। तब वीडियो रास्ते में एन्क्रिप्टेड रहता है।

## SRT, कमांड सेंटर या ब्रॉडकास्टर के लिए

SRT खोए हुए वीडियो को फिर से भेजता है, इसलिए खराब नेटवर्क को RTMP से बेहतर संभालता है। जब रिसीवर इसे माँगे, तब इसे इस्तेमाल करें।

![लाइव जाएं सेक्शन, इस पर स्ट्रीम करें SRT पर सेट: सर्वर 203.0.113.5:9000, स्ट्रीम ID और पासफ़्रेज़ बिंदुओं के रूप में, और 200 ms की विलंब](https://docs.uavmatrix.com/hi/img/mavcraft/settings/golive-srt.webp)

1. **इस पर स्ट्रीम करें** को **SRT** पर सेट करें।
2. **सर्वर** में रिसीवर का होस्ट और पोर्ट टाइप करें, जैसे `203.0.113.5:9000`।
3. अगर दिए गए हों, तो **Stream ID** और **पासफ़्रेज़** भरें। पासफ़्रेज़ में 10 से 79 अक्षर होते हैं और वह स्ट्रीम को एन्क्रिप्ट करता है।
4. **विलंब** सेट करें। रिसीवर तक राउंड-ट्रिप समय का लगभग चार गुना लें, और खराब नेटवर्क पर इससे ज़्यादा। 200 ms एक अच्छी शुरुआत है।
5. **लाइव जाएं** पर क्लिक करें।

आप **सर्वर** में पूरा SRT पता भी चिपका सकते हैं। MavCraft उससे बाकी खाने भर देता है:

```text
srt://203.0.113.5:9000?streamid=drone1&passphrase=your-passphrase&latency=200
```

अपने नेटवर्क पर [MediaMTX](https://mediamtx.org/) से परखने के लिए सर्वर `192.168.1.10:8890` और स्ट्रीम ID `publish:drone` इस्तेमाल करें। फिर देखने के लिए ब्राउज़र में `http://192.168.1.10:8888/drone` खोलें।

## तस्वीर की गुणवत्ता

| आपका इंटरनेट कनेक्शन | आकार | फ़्रेम दर | बिटरेट |
| --- | --- | --- | --- |
| कमज़ोर 4G, लगभग 3 Mbit/s अपलोड | 480p | 25 | 1500 kbit/s |
| सामान्य 4G या 5G, 6 Mbit/s अपलोड या ज़्यादा | 720p | 30 | 4000 kbit/s (डिफ़ॉल्ट) |
| तेज़, 12 Mbit/s अपलोड या ज़्यादा | 1080p | 30 | 8000 kbit/s |

ये अच्छे शुरुआती मान हैं। आपकी अपलोड गति बिटरेट के लगभग डेढ़ गुना होनी चाहिए, क्योंकि कनेक्शन कभी स्थिर नहीं रहता। YouTube की अपनी [सुझाई गई बिटरेट](https://support.google.com/youtube/answer/2853702) की सूची है।

- **भेजें:** **वीडियो + HUD** वीडियो पर इंस्ट्रूमेंट बनाता है। **केवल HUD** कैमरे की तस्वीर के बिना केवल इंस्ट्रूमेंट भेजता है। **केवल वीडियो** कैमरे की अपनी स्ट्रीम को जैसी है वैसे आगे भेजता है, जिसमें लगभग कोई CPU नहीं लगता।
- **HUD:** स्ट्रीम में **पूर्ण** या **न्यूनतम** इंस्ट्रूमेंट। इससे आपकी अपनी स्क्रीन नहीं बदलती।
- **ध्वनि:** मुख्य वीडियो की आवाज़ भेजता है, भले ही आपके अपने स्पीकर बंद हों। लाइव रहते हुए आप इसे बदल सकते हैं।

लाइव रहते हुए बाकी सेटिंग्स बंद रहती हैं। उन्हें बदलने के लिए स्ट्रीम रोकें।

## काम न करे तो

| संदेश | क्या करें |
| --- | --- |
| **वीडियो की प्रतीक्षा** | मुख्य वीडियो अभी नहीं चल रहा। उसे [वीडियो › स्रोत](https://docs.uavmatrix.com/hi/mavcraft/settings/video/#source) के तहत शुरू करें। |
| **सर्वर ने स्ट्रीम स्वीकार नहीं की। स्ट्रीम कुंजी जांचें** | कुंजी फिर से कॉपी करें। पक्का करें कि वह इसी चैनल की है और रीसेट नहीं हुई। |
| **सर्वर बार-बार कनेक्शन बंद कर रहा है** | कुंजी गलत है, या चैनल पर लाइव स्ट्रीमिंग अभी चालू नहीं है। |
| **सर्वर का नाम नहीं मिला** या **सर्वर तक पहुंच नहीं हो पा रही** | सर्वर का पता और इस कंप्यूटर का इंटरनेट कनेक्शन जाँचें। कुछ कंपनी नेटवर्क पोर्ट 1935 (RTMP) रोकते हैं। `rtmps://` पता आज़माएँ। |
| **इंटरनेट कनेक्शन साथ नहीं दे पा रहा** | पहले **बिटरेट**, फिर **आकार** कम करें। |
| **यह कंप्यूटर स्ट्रीम को इतनी तेज़ी से नहीं बना पा रहा** | **आकार** या **फ़्रेम दर** कम करें, या **केवल वीडियो** इस्तेमाल करें। |
| **रिसीवर जवाब नहीं दे रहा** (SRT) | पता जाँचें, और यह कि रिसीवर चल रहा है और उस UDP पोर्ट पर सुन रहा है। |
| **गलत पासफ़्रेज़, या केवल एक तरफ़ पासफ़्रेज़ लगा है** (SRT) | दोनों तरफ़ एक ही पासफ़्रेज़ लिखें, या दोनों तरफ़ खाली छोड़ें। |
| **फिर से कनेक्ट हो रहा है** | कनेक्शन टूट गया था। MavCraft अपने आप कोशिश करता रहता है। |

जब आप [डेमो](https://docs.uavmatrix.com/hi/mavcraft/connections/#demo) स्ट्रीम करते हैं, तो HUD पर **DEMO** की मुहर होती है, ताकि कोई इसे असली उड़ान न समझे।

इसकी जगह तस्वीर अपने नेटवर्क के किसी प्रोग्राम को भेजने के लिए देखें [HUD आउटपुट](https://docs.uavmatrix.com/hi/mavcraft/settings/hud-output/)।

Source: https://docs.uavmatrix.com/hi/mavcraft/settings/go-live/
