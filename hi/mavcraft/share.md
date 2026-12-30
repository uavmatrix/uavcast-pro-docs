# शेयर लिंक और गोपनीयता

> MavCraft GCS शेयर लिंक कैसे काम करता है: आपके कंप्यूटर पर एंड-टू-एंड एन्क्रिप्शन, UAVmatrix रिले view.uavmatrix.com जो आपका डेटा नहीं पढ़ सकता, सिर्फ़ देखने वाले दर्शक, लिंक की समाप्ति, और क्या संग्रहीत होता है और क्या नहीं (GDPR)।

**शेयर** ड्रॉअर आपके मैप और चुने हुए वाहनों के लिए एक निजी वेब लिंक बनाता है। जिसे आप लिंक भेजते हैं, वह ब्राउज़र, फ़ोन या कंप्यूटर पर बिना कुछ इंस्टॉल किए लाइव देख सकता है। देखने वाला कोई भी कुछ नियंत्रित नहीं कर सकता।

यह पेज बताता है कि लिंक कैसे काम करता है, उस सर्वर को कौन चलाता है जिससे वह गुज़रता है, और ठीक-ठीक क्या संग्रहीत होता है और क्या नहीं।

## लिंक बनाना

उड़ान व्यू के दाएँ किनारे पर **शेयर** टैब खोलें और चुनें:

- **शीर्षक:** पेज के ऊपर दिखता है।
- **वाहन:** सभी वाहन, जिनमें बाद में कनेक्ट होने वाले भी, या सिर्फ़ वे जो आप चुनें।
- **क्या साझा करें:** स्थिति और ट्रैक, ऊँचाई और गति, स्टेटस, मिशन और फ़ेंस, वीडियो, और होम की स्थिति। होम डिफ़ॉल्ट रूप से बंद होता है। जो भी आप बंद छोड़ते हैं, वह कभी नहीं भेजा जाता।
- **वीडियो गुणवत्ता:** ऑटो, कम, मध्यम या उच्च।
- **लिंक इसके बाद खत्म होगा:** 1, 4, 8 या 24 घंटे। शेयर करते समय एक घंटा जोड़ सकते हैं, कुल 24 घंटे तक।
- **एक साथ देखने वाले लोग:** डिफ़ॉल्ट 25, अधिकतम 100।
- **MavCraft रीस्टार्ट होने के बाद भी शेयर करते रहें:** लिंक आपके कंप्यूटर की keychain में रखा जाता है, और MavCraft दोबारा शुरू होने पर लौट आता है। इसके बिना, MavCraft बंद होने के लगभग 10 मिनट बाद लिंक खत्म हो जाता है। इसके साथ, लगभग 1 घंटे बाद।

**शेयर करना शुरू करें** दबाएँ, फिर लिंक कॉपी करें या उसका QR कोड दिखाएँ। **शेयर करना बंद करें** सभी के लिए लिंक तुरंत खत्म कर देता है।

## यह कैसे काम करता है

![MavCraft आपके कंप्यूटर पर व्यू को एन्क्रिप्ट करता है और लॉक किया हुआ डेटा UAVmatrix रिले view.uavmatrix.com को भेजता है। रिले उसे उन ब्राउज़रों तक पहुँचाता है जो लिंक खोलते हैं। कुंजी सिर्फ़ उस लिंक के अंदर यात्रा करती है जिसे आप खुद भेजते हैं।](data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA4ODAgMzgwIiByb2xlPSJpbWciIGFyaWEtbGFiZWxsZWRieT0idCBkIiBmb250LWZhbWlseT0ic3lzdGVtLXVpLCAtYXBwbGUtc3lzdGVtLCBTZWdvZSBVSSwgUm9ib3RvLCBzYW5zLXNlcmlmIj4KICA8dGl0bGUgaWQ9InQiPkhvdyBhIE1hdkNyYWZ0IHNoYXJlIGxpbmsgd29ya3M8L3RpdGxlPgogIDxkZXNjIGlkPSJkIj5NYXZDcmFmdCBlbmNyeXB0cyB0aGUgdmlldyBvbiB5b3VyIGNvbXB1dGVyIGFuZCBzZW5kcyBvbmx5IGxvY2tlZCBkYXRhIHRvIHRoZSBVQVZtYXRyaXggcmVsYXkgYXQgdmlldy51YXZtYXRyaXguY29tLiBUaGUgcmVsYXkgcGFzc2VzIGl0IG9uIHRvIHRoZSBicm93c2VycyB0aGF0IG9wZW4gdGhlIGxpbmsuIFRoZSBrZXkgdHJhdmVscyBvbmx5IGluc2lkZSB0aGUgbGluayB5b3Ugc2VuZCB5b3Vyc2VsZiwgYWZ0ZXIgdGhlICMgc2lnbiwgYW5kIG5ldmVyIHJlYWNoZXMgdGhlIHJlbGF5LiBWaWV3ZXJzIGNhbiBvbmx5IHNlbmQgYSBrZWVwLWFsaXZlIHBpbmcgYmFjay48L2Rlc2M+CiAgPGRlZnM+CiAgICA8bWFya2VyIGlkPSJhIiB2aWV3Qm94PSIwIDAgMTAgMTAiIHJlZlg9IjkiIHJlZlk9IjUiIG1hcmtlcldpZHRoPSI3IiBtYXJrZXJIZWlnaHQ9IjciIG9yaWVudD0iYXV0by1zdGFydC1yZXZlcnNlIj48cGF0aCBkPSJNMCAwTDEwIDVMMCAxMHoiIGZpbGw9IiNmOTczMTYiLz48L21hcmtlcj4KICAgIDxtYXJrZXIgaWQ9ImciIHZpZXdCb3g9IjAgMCAxMCAxMCIgcmVmWD0iOSIgcmVmWT0iNSIgbWFya2VyV2lkdGg9IjciIG1hcmtlckhlaWdodD0iNyIgb3JpZW50PSJhdXRvLXN0YXJ0LXJldmVyc2UiPjxwYXRoIGQ9Ik0wIDBMMTAgNUwwIDEweiIgZmlsbD0iIzY0NzQ4YiIvPjwvbWFya2VyPgogICAgPG1hcmtlciBpZD0iayIgdmlld0JveD0iMCAwIDEwIDEwIiByZWZYPSI5IiByZWZZPSI1IiBtYXJrZXJXaWR0aD0iNyIgbWFya2VySGVpZ2h0PSI3IiBvcmllbnQ9ImF1dG8tc3RhcnQtcmV2ZXJzZSI+PHBhdGggZD0iTTAgMEwxMCA1TDAgMTB6IiBmaWxsPSIjMTZhMzRhIi8+PC9tYXJrZXI+CiAgPC9kZWZzPgogIDxyZWN0IHg9IjAiIHk9IjAiIHdpZHRoPSI4ODAiIGhlaWdodD0iMzgwIiByeD0iMTYiIGZpbGw9IiMwZjE3MmEiLz4KCiAgPCEtLSBNYXZDcmFmdCAtLT4KICA8cmVjdCB4PSIyNCIgeT0iOTYiIHdpZHRoPSIyMjAiIGhlaWdodD0iMTUwIiByeD0iMTIiIGZpbGw9IiMxZTI5M2IiIHN0cm9rZT0iI2Y5NzMxNiIgc3Ryb2tlLXdpZHRoPSIyIi8+CiAgPHRleHQgeD0iMTM0IiB5PSIxMjgiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiNmOGZhZmMiIGZvbnQtc2l6ZT0iMTgiIGZvbnQtd2VpZ2h0PSI3MDAiPk1hdkNyYWZ0PC90ZXh0PgogIDx0ZXh0IHg9IjEzNCIgeT0iMTUwIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmaWxsPSIjOTRhM2I4IiBmb250LXNpemU9IjEzIj5vbiB5b3VyIGNvbXB1dGVyPC90ZXh0PgogIDx0ZXh0IHg9IjEzNCIgeT0iMTg2IiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmaWxsPSIjZTJlOGYwIiBmb250LXNpemU9IjEzIj5NYWtlcyB0aGUgc2VjcmV0PC90ZXh0PgogIDx0ZXh0IHg9IjEzNCIgeT0iMjA2IiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmaWxsPSIjZTJlOGYwIiBmb250LXNpemU9IjEzIj5FbmNyeXB0cyBldmVyeXRoaW5nIGhlcmU8L3RleHQ+CiAgPHRleHQgeD0iMTM0IiB5PSIyMjYiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiNlMmU4ZjAiIGZvbnQtc2l6ZT0iMTMiPihBRVMtMjU2LUdDTSk8L3RleHQ+CgogIDwhLS0gUmVsYXkgLS0+CiAgPHJlY3QgeD0iMzMwIiB5PSI5NiIgd2lkdGg9IjIyMCIgaGVpZ2h0PSIxNTAiIHJ4PSIxMiIgZmlsbD0iIzFlMjkzYiIgc3Ryb2tlPSIjNjQ3NDhiIiBzdHJva2Utd2lkdGg9IjIiLz4KICA8dGV4dCB4PSI0NDAiIHk9IjEyOCIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZmlsbD0iI2Y4ZmFmYyIgZm9udC1zaXplPSIxOCIgZm9udC13ZWlnaHQ9IjcwMCI+VUFWbWF0cml4IHJlbGF5PC90ZXh0PgogIDx0ZXh0IHg9IjQ0MCIgeT0iMTUwIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmaWxsPSIjOTRhM2I4IiBmb250LXNpemU9IjEzIj52aWV3LnVhdm1hdHJpeC5jb208L3RleHQ+CiAgPHRleHQgeD0iNDQwIiB5PSIxODYiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiNlMmU4ZjAiIGZvbnQtc2l6ZT0iMTMiPlBhc3NlcyBvbiBsb2NrZWQgZGF0YTwvdGV4dD4KICA8dGV4dCB4PSI0NDAiIHk9IjIwNiIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZmlsbD0iI2UyZThmMCIgZm9udC1zaXplPSIxMyI+SGFzIG5vIGtleSwgY2FuJ3QgcmVhZCBpdDwvdGV4dD4KICA8dGV4dCB4PSI0NDAiIHk9IjIyNiIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZmlsbD0iI2UyZThmMCIgZm9udC1zaXplPSIxMyI+RW5kcyB0aGUgbGluayBvbiB0aW1lPC90ZXh0PgoKICA8IS0tIFZpZXdlcnMgLS0+CiAgPHJlY3QgeD0iNjM2IiB5PSI5NiIgd2lkdGg9IjIyMCIgaGVpZ2h0PSIxNTAiIHJ4PSIxMiIgZmlsbD0iIzFlMjkzYiIgc3Ryb2tlPSIjMTZhMzRhIiBzdHJva2Utd2lkdGg9IjIiLz4KICA8dGV4dCB4PSI3NDYiIHk9IjEyOCIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZmlsbD0iI2Y4ZmFmYyIgZm9udC1zaXplPSIxOCIgZm9udC13ZWlnaHQ9IjcwMCI+UGVvcGxlIHdhdGNoaW5nPC90ZXh0PgogIDx0ZXh0IHg9Ijc0NiIgeT0iMTUwIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmaWxsPSIjOTRhM2I4IiBmb250LXNpemU9IjEzIj5hbnkgd2ViIGJyb3dzZXI8L3RleHQ+CiAgPHRleHQgeD0iNzQ2IiB5PSIxODYiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiNlMmU4ZjAiIGZvbnQtc2l6ZT0iMTMiPlVubG9jayB3aXRoIHRoZSBrZXk8L3RleHQ+CiAgPHRleHQgeD0iNzQ2IiB5PSIyMDYiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiNlMmU4ZjAiIGZvbnQtc2l6ZT0iMTMiPmZyb20gdGhlIGxpbms8L3RleHQ+CiAgPHRleHQgeD0iNzQ2IiB5PSIyMjYiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiNlMmU4ZjAiIGZvbnQtc2l6ZT0iMTMiPlZpZXcgb25seSwgbm8gY29udHJvbHM8L3RleHQ+CgogIDwhLS0gZGF0YSBhcnJvd3MgLS0+CiAgPGxpbmUgeDE9IjI0OCIgeTE9IjE1MCIgeDI9IjMyNCIgeTI9IjE1MCIgc3Ryb2tlPSIjZjk3MzE2IiBzdHJva2Utd2lkdGg9IjMiIG1hcmtlci1lbmQ9InVybCgjYSkiLz4KICA8dGV4dCB4PSIyODYiIHk9IjE0MCIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZmlsbD0iI2ZkYmE3NCIgZm9udC1zaXplPSIxMiI+bG9ja2VkPC90ZXh0PgogIDxsaW5lIHgxPSI1NTQiIHkxPSIxNTAiIHgyPSI2MzAiIHkyPSIxNTAiIHN0cm9rZT0iI2Y5NzMxNiIgc3Ryb2tlLXdpZHRoPSIzIiBtYXJrZXItZW5kPSJ1cmwoI2EpIi8+CiAgPHRleHQgeD0iNTkyIiB5PSIxNDAiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiNmZGJhNzQiIGZvbnQtc2l6ZT0iMTIiPmxvY2tlZDwvdGV4dD4KICA8bGluZSB4MT0iNjMwIiB5MT0iMjAwIiB4Mj0iNTU0IiB5Mj0iMjAwIiBzdHJva2U9IiM2NDc0OGIiIHN0cm9rZS13aWR0aD0iMiIgc3Ryb2tlLWRhc2hhcnJheT0iNSA0IiBtYXJrZXItZW5kPSJ1cmwoI2cpIi8+CiAgPHRleHQgeD0iNTkyIiB5PSIyMjAiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiM5NGEzYjgiIGZvbnQtc2l6ZT0iMTIiPnBpbmcgb25seTwvdGV4dD4KCiAgPCEtLSBrZXkgcGF0aCAtLT4KICA8cGF0aCBkPSJNMTM0IDI1MCBWMzE2IEg3NDYgVjI1MCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjMTZhMzRhIiBzdHJva2Utd2lkdGg9IjIuNSIgc3Ryb2tlLWRhc2hhcnJheT0iNyA1IiBtYXJrZXItZW5kPSJ1cmwoI2spIi8+CiAgPHJlY3QgeD0iMjUwIiB5PSIzMDAiIHdpZHRoPSIzODAiIGhlaWdodD0iMzIiIHJ4PSIxNiIgZmlsbD0iIzA1MmUxNiIgc3Ryb2tlPSIjMTZhMzRhIi8+CiAgPHRleHQgeD0iNDQwIiB5PSIzMjEiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiNiYmY3ZDAiIGZvbnQtc2l6ZT0iMTMiPllvdSBzZW5kIHRoZSBsaW5rIHlvdXJzZWxmOiB2aWV3LnVhdm1hdHJpeC5jb20vIzx0c3BhbiBmb250LXdlaWdodD0iNzAwIj5rZXk8L3RzcGFuPjwvdGV4dD4KICA8dGV4dCB4PSI0NDAiIHk9IjM1NiIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZmlsbD0iIzk0YTNiOCIgZm9udC1zaXplPSIxMiI+QnJvd3NlcnMgbmV2ZXIgc2VuZCB0aGUgcGFydCBhZnRlciAjIHRvIGEgc2VydmVyLCBzbyB0aGUga2V5IG5ldmVyIHJlYWNoZXMgdGhlIHJlbGF5LjwvdGV4dD4KCiAgPHRleHQgeD0iNDQwIiB5PSI0OCIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZmlsbD0iI2Y4ZmFmYyIgZm9udC1zaXplPSIyMCIgZm9udC13ZWlnaHQ9IjcwMCI+SG93IGEgc2hhcmUgbGluayB3b3JrczwvdGV4dD4KICA8dGV4dCB4PSI0NDAiIHk9IjcyIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmaWxsPSIjOTRhM2I4IiBmb250LXNpemU9IjEzIj5DbG91ZGZsYXJlIHNpdHMgaW4gZnJvbnQgb2YgdGhlIHJlbGF5IGFuZCwgbGlrZSB0aGUgcmVsYXksIG9ubHkgZXZlciBzZWVzIGxvY2tlZCBkYXRhLjwvdGV4dD4KPC9zdmc+Cg==)

1. **MavCraft एक सीक्रेट बनाता है** आपके कंप्यूटर पर: 22 रैंडम अक्षर। उससे MavCraft दो चीज़ें निकालता है: एक **चैनल ID**, जो रिले को बताता है कि यह कौन सा लिंक है, और एक **AES-256-GCM key**, जो डेटा को लॉक करती है।
2. **MavCraft आपके कंप्यूटर पर सब कुछ एन्क्रिप्ट करता है**, वाहन, मिशन, फ़ेंस और वीडियो, उससे पहले कि कुछ भी उसे छोड़े।
3. **लॉक किया हुआ डेटा UAVmatrix रिले को जाता है** `view.uavmatrix.com` पर, जो उसे उस लिंक को देखने वाले सभी तक पहुँचाता है। रिले के पास सिर्फ़ चैनल ID होता है। उसके पास कुंजी कभी नहीं होती, इसलिए वह स्थितियाँ, नाम, वीडियो या कुछ भी और जो आप शेयर करते हैं, नहीं पढ़ सकता।
4. **लिंक आप खुद भेजते हैं**, चैट, ईमेल या QR कोड से। यह `https://view.uavmatrix.com/#…` जैसा दिखता है। key `#` के बाद वाले हिस्से में है। ब्राउज़र वह हिस्सा कभी सर्वर को नहीं भेजते, इसलिए key रिले, Cloudflare या बीच में किसी और तक नहीं पहुँचती।
5. **ब्राउज़र लिंक की key से डेटा खोलता है** और मैप, वाहन और वीडियो दिखाता है।

### सिर्फ़ देखना

देखने वाले का ब्राउज़र सिर्फ़ एक चीज़ वापस भेज सकता है: एक keep-alive पिंग। शेयर लिंक से कमांड भेजने, सेटिंग्स बदलने या वाहन तक पहुँचने का कोई तरीका नहीं है। MavCraft खुद सिर्फ़ इतना सुनता है कि कितने लोग देख रहे हैं और लिंक कब खत्म होता है।

### लिंक खत्म होना

लिंक तब खत्म होता है जब आप **शेयर करना बंद करें** दबाते हैं, जब उसका समय पूरा हो जाए (अधिकतम 24 घंटे), या जब MavCraft 10 मिनट तक बंद रहे (**MavCraft रीस्टार्ट होने के बाद भी शेयर करते रहें** के साथ 1 घंटा)। उसके बाद पेज बताता है कि लिंक खत्म हो गया है। खत्म हुए लिंक को कोई दोबारा नहीं खोल सकता या वापस नहीं ला सकता, इसलिए फिर से शेयर करना हो तो नया लिंक बनाएँ।

### रिले कौन चलाता है

रिले को **UAVmatrix** चलाता है, जिसे **Kodea Solutions Egeland ENK** (नॉर्वे, org. nr. 911 782 162) संचालित करती है। यह **Hetzner Online GmbH** से किराए पर लिए गए सर्वर पर चलता है, जिसके सामने हमलों से बचाव के लिए **Cloudflare** है। Cloudflare और Hetzner को भी सिर्फ़ एन्क्रिप्टेड शेयर डेटा दिखता है, रिले की तरह ही।

रिले UAVmatrix सेवा का हिस्सा है। MavCraft खुद मुफ़्त और ओपन सोर्स है, और एन्क्रिप्शन का कोड सार्वजनिक [MavCraft रिपॉज़िटरी](https://github.com/uavmatrix/mavcraft) में है (`crates/mavcraft-share`)।

## गोपनीयता और GDPR

हमने शेयर लिंक ऐसे बनाया है कि हम **यह नहीं देख सकते कि आप क्या शेयर करते हैं**। शेयर करने वाले या देखने वालों के बारे में हम कोई निजी डेटा नहीं रखते। सेवा चलाने और उसे दुरुपयोग से बचाने के लिए रिले थोड़ा तकनीकी डेटा ज़रूर संभालता है, जिसकी पूरी सूची यहाँ है।

### रिले क्या नहीं देख सकता

- वाहन की स्थितियाँ, ट्रैक, ऊँचाइयाँ, नाम, मिशन, फ़ेंस, होम की स्थिति या वीडियो। ये एक ऐसी key से एन्क्रिप्टेड हैं जो हमारे पास कभी नहीं होती।
- लिंक की key या पूरा लिंक।
- शेयर का शीर्षक।

### लिंक खुला रहने तक रिले क्या रखता है

- हर खुले लिंक का **चैनल ID**, गुप्त टोकन का एक हैश जिससे MavCraft उसे संभालता है, कब बना, कब खत्म होता है, और दर्शकों की सीमा। यह सर्वर की डिस्क पर (`shares.json`) सिर्फ़ इसलिए सहेजा जाता है ताकि रिले के रीस्टार्ट होने पर भी खुले लिंक काम करते रहें। इसमें कोई key नहीं होती और आपके बारे में कुछ नहीं होता। लिंक खत्म होने पर यह हट जाता है।
- खत्म हो चुके लिंक का **ID** खत्म होने के बाद 25 घंटे तक, ताकि कोई उसी ID से नया लिंक न खोल सके। फिर वह मिटा दिया जाता है।
- हर प्रकार का **सबसे नया एन्क्रिप्टेड फ़्रेम** (वाहन, मिशन, ट्रैक), सिर्फ़ मेमोरी में, ताकि लिंक खोलने वाला तुरंत मैप देख सके। वह अब भी एन्क्रिप्टेड है, और लिंक खत्म होते ही गायब हो जाता है।
- **IP पते, सिर्फ़ मेमोरी में,** ताकि एक पता एक घंटे में कितने लिंक बना सके और एक पता कितने व्यू खुले रख सके, इसकी सीमा रहे। इन्हें कभी डिस्क या लॉग में नहीं लिखा जाता, और व्यू बंद होने पर या एक घंटे बाद भूल दिए जाते हैं।

### गुमनाम उपयोग गिनती

रिले **हर दिन की गिनती** रखता है, जिसमें किसी व्यक्ति, लिंक या IP पते की पहचान करने वाली कोई चीज़ नहीं होती। इनसे हम देख पाते हैं कि यह सुविधा इस्तेमाल होती है और ठीक चलती है या नहीं:

- बने लिंक, देखे गए लिंक, लिंक खोले जाने की बार, एक साथ सबसे ज़्यादा लोग जो देख रहे थे, और लिंक कितने समय तक चले।
- लिंक कैसे खत्म हुए (रोके गए, समय पूरा हुआ, या MavCraft बंद)।
- भेजने वाले का MavCraft वर्शन और ऑपरेटिंग सिस्टम (जैसे `0.2.30`, `windows`)।
- भेजने वाले और हर देखने वाले का **देश**, दो अक्षरों में (जैसे `NO`)। यह Cloudflare के country header से आता है। IP पता खुद संग्रहीत नहीं होता।
- देखने वाले का **डिवाइस प्रकार** (फ़ोन, टैबलेट या डेस्कटॉप) और **ब्राउज़र** (Chrome, Edge, Safari, Firefox या दूसरा), जो ब्राउज़र के User-Agent से पढ़ा जाता है। User-Agent खुद संग्रहीत नहीं होता।
- वीडियो शेयर और देखा गया या नहीं, और कितना एन्क्रिप्टेड डेटा आगे भेजा गया।

ये गिनतियाँ **400 दिन** तक रखी जाती हैं, फिर मिटा दी जाती हैं। चूँकि ये सिर्फ़ रोज़ के कुल आँकड़े हैं, इन्हें आपके या किसी लिंक तक वापस नहीं खोजा जा सकता।

### क्या नहीं रखा जाता

- **कोई एक्सेस लॉग नहीं।** `view.uavmatrix.com` के लिए वेब सर्वर का एक्सेस लॉग बंद है।
- **देखने वाले पेज पर कोई कुकी और कोई ट्रैकिंग स्क्रिप्ट नहीं।** यह सिर्फ़ आपके अपने ब्राउज़र (local storage) में मैप का हल्का या गहरा रूप चुनने की आपकी पसंद याद रखता है।
- **कोई अकाउंट नहीं।** शेयर करने या देखने के लिए आपको साइन इन नहीं करना होता।

### अन्य शामिल सेवाएँ

- **Cloudflare** `view.uavmatrix.com` से कनेक्शन संभालता है और विज़िटर का IP पता देखता है, जैसे किसी भी ऐसी वेबसाइट में जो Cloudflare के पीछे हो। वह सिर्फ़ एन्क्रिप्टेड शेयर डेटा देखता है। देखें [Cloudflare की गोपनीयता नीति](https://www.cloudflare.com/privacypolicy/)।
- देखने वाले पेज पर **मैप टाइल** [OpenFreeMap](https://openfreemap.org/) से लोड होते हैं, सीधे देखने वाले के ब्राउज़र द्वारा। किसी भी मैप सेवा की तरह, वह देखने वाले का IP पता और कौन सा मैप क्षेत्र दिख रहा है, यह देखती है।

### आपके अधिकार

ऊपर के तकनीकी डेटा का कानूनी आधार एक कार्यरत, सुरक्षित सेवा चलाने में हमारा वैध हित है (GDPR अनुच्छेद 6(1)(f))। चूँकि हम भेजने वालों या देखने वालों का निजी डेटा नहीं रखते, आमतौर पर आपके बारे में ऐसा कुछ नहीं होता जिसे हम खोज सकें, सुधार सकें या मिटा सकें। अगर आपके कोई सवाल हैं, तो [uavmatrix@uavmatrix.com](mailto:uavmatrix@uavmatrix.com) पर संपर्क करें, या [UAVmatrix गोपनीयता नीति](https://uavmatrix.com/privacy-policy) पढ़ें।

### अपना लिंक निजी रखें

जिसके पास भी लिंक है, वह लिंक खत्म होने तक देख सकता है, इसलिए उसे सिर्फ़ भरोसेमंद लोगों के साथ शेयर करें। अगर लिंक गलत व्यक्ति तक पहुँच जाए, तो **शेयर करना बंद करें** दबाएँ और नया लिंक बनाएँ।

Source: https://docs.uavmatrix.com/hi/mavcraft/share/
