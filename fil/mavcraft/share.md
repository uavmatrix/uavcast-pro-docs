# Link ng pagbabahagi at privacy

> Paano gumagana ang MavCraft GCS link ng pagbabahagi: end-to-end encryption sa iyong computer, ang UAVmatrix relay sa view.uavmatrix.com na hindi mababasa ang data mo, view-only na viewer, pag-expire ng link, at eksaktong ano ang naka-store at hindi (GDPR).

Gumagawa ang **Ibahagi** drawer ng pribadong web link papunta sa iyong mapa at sa mga sasakyang pipiliin mo. Sinumang padalhan mo ng link ay makakapanood nang live sa browser, sa telepono o computer, nang walang kailangang i-install. Walang makakapanood na makakapagkontrol ng kahit ano.

Ipinapaliwanag ng pahinang ito kung paano gumagana ang link, sino ang nagpapatakbo ng server na dinadaanan nito, at eksaktong ano ang naka-store at hindi.

## Gumawa ng link

Buksan ang **Ibahagi** tab sa kanang gilid ng Fly view at piliin ang:

- **Pamagat:** ipinapakita sa itaas ng page.
- **Mga sasakyan:** lahat ng sasakyan, pati ang mga kumokonekta sa ibang pagkakataon, o ang mga pipiliin mo lang.
- **Ano ang ibabahagi:** posisyon at track, altitude at bilis, status, mission at fence, video, at home position. Naka-off ang home bilang default. Ang anumang iniwan mong naka-off ay hindi kailanman ipinapadala.
- **Kalidad ng video:** Auto, Low, Medium o High.
- **Matatapos ang link pagkalipas ng:** 1, 4, 8 o 24 na oras. Puwede kang magdagdag ng isang oras habang nagbabahagi, hanggang 24 na oras sa kabuuan.
- **Mga nanonood nang sabay:** 25 bilang default, pinakamarami na 100.
- **Ipagpatuloy ang pagbabahagi pagkatapos mag-restart ang MavCraft:** nakatago ang link sa keychain ng iyong computer at babalik kapag nagsimula ulit ang MavCraft. Kung wala ito, matatapos ang link mga 10 minuto pagkasara ng MavCraft. Kapag meron, mga 1 oras.

Pindutin ang **Simulan ang pagbabahagi**, saka kopyahin ang link o ipakita ang QR code nito. Ang **Itigil ang pagbabahagi** ay agad na tinatapos ang link para sa lahat.

## Paano ito gumagana

![Ini-encrypt ng MavCraft ang view sa iyong computer at ipinapadala ang naka-lock na data sa UAVmatrix relay sa view.uavmatrix.com. Ipinapasa ito ng relay sa mga browser na nagbubukas ng link. Napupunta ang key lamang sa loob ng link na ikaw mismo ang nagpadala.](data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA4ODAgMzgwIiByb2xlPSJpbWciIGFyaWEtbGFiZWxsZWRieT0idCBkIiBmb250LWZhbWlseT0ic3lzdGVtLXVpLCAtYXBwbGUtc3lzdGVtLCBTZWdvZSBVSSwgUm9ib3RvLCBzYW5zLXNlcmlmIj4KICA8dGl0bGUgaWQ9InQiPkhvdyBhIE1hdkNyYWZ0IHNoYXJlIGxpbmsgd29ya3M8L3RpdGxlPgogIDxkZXNjIGlkPSJkIj5NYXZDcmFmdCBlbmNyeXB0cyB0aGUgdmlldyBvbiB5b3VyIGNvbXB1dGVyIGFuZCBzZW5kcyBvbmx5IGxvY2tlZCBkYXRhIHRvIHRoZSBVQVZtYXRyaXggcmVsYXkgYXQgdmlldy51YXZtYXRyaXguY29tLiBUaGUgcmVsYXkgcGFzc2VzIGl0IG9uIHRvIHRoZSBicm93c2VycyB0aGF0IG9wZW4gdGhlIGxpbmsuIFRoZSBrZXkgdHJhdmVscyBvbmx5IGluc2lkZSB0aGUgbGluayB5b3Ugc2VuZCB5b3Vyc2VsZiwgYWZ0ZXIgdGhlICMgc2lnbiwgYW5kIG5ldmVyIHJlYWNoZXMgdGhlIHJlbGF5LiBWaWV3ZXJzIGNhbiBvbmx5IHNlbmQgYSBrZWVwLWFsaXZlIHBpbmcgYmFjay48L2Rlc2M+CiAgPGRlZnM+CiAgICA8bWFya2VyIGlkPSJhIiB2aWV3Qm94PSIwIDAgMTAgMTAiIHJlZlg9IjkiIHJlZlk9IjUiIG1hcmtlcldpZHRoPSI3IiBtYXJrZXJIZWlnaHQ9IjciIG9yaWVudD0iYXV0by1zdGFydC1yZXZlcnNlIj48cGF0aCBkPSJNMCAwTDEwIDVMMCAxMHoiIGZpbGw9IiNmOTczMTYiLz48L21hcmtlcj4KICAgIDxtYXJrZXIgaWQ9ImciIHZpZXdCb3g9IjAgMCAxMCAxMCIgcmVmWD0iOSIgcmVmWT0iNSIgbWFya2VyV2lkdGg9IjciIG1hcmtlckhlaWdodD0iNyIgb3JpZW50PSJhdXRvLXN0YXJ0LXJldmVyc2UiPjxwYXRoIGQ9Ik0wIDBMMTAgNUwwIDEweiIgZmlsbD0iIzY0NzQ4YiIvPjwvbWFya2VyPgogICAgPG1hcmtlciBpZD0iayIgdmlld0JveD0iMCAwIDEwIDEwIiByZWZYPSI5IiByZWZZPSI1IiBtYXJrZXJXaWR0aD0iNyIgbWFya2VySGVpZ2h0PSI3IiBvcmllbnQ9ImF1dG8tc3RhcnQtcmV2ZXJzZSI+PHBhdGggZD0iTTAgMEwxMCA1TDAgMTB6IiBmaWxsPSIjMTZhMzRhIi8+PC9tYXJrZXI+CiAgPC9kZWZzPgogIDxyZWN0IHg9IjAiIHk9IjAiIHdpZHRoPSI4ODAiIGhlaWdodD0iMzgwIiByeD0iMTYiIGZpbGw9IiMwZjE3MmEiLz4KCiAgPCEtLSBNYXZDcmFmdCAtLT4KICA8cmVjdCB4PSIyNCIgeT0iOTYiIHdpZHRoPSIyMjAiIGhlaWdodD0iMTUwIiByeD0iMTIiIGZpbGw9IiMxZTI5M2IiIHN0cm9rZT0iI2Y5NzMxNiIgc3Ryb2tlLXdpZHRoPSIyIi8+CiAgPHRleHQgeD0iMTM0IiB5PSIxMjgiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiNmOGZhZmMiIGZvbnQtc2l6ZT0iMTgiIGZvbnQtd2VpZ2h0PSI3MDAiPk1hdkNyYWZ0PC90ZXh0PgogIDx0ZXh0IHg9IjEzNCIgeT0iMTUwIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmaWxsPSIjOTRhM2I4IiBmb250LXNpemU9IjEzIj5vbiB5b3VyIGNvbXB1dGVyPC90ZXh0PgogIDx0ZXh0IHg9IjEzNCIgeT0iMTg2IiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmaWxsPSIjZTJlOGYwIiBmb250LXNpemU9IjEzIj5NYWtlcyB0aGUgc2VjcmV0PC90ZXh0PgogIDx0ZXh0IHg9IjEzNCIgeT0iMjA2IiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmaWxsPSIjZTJlOGYwIiBmb250LXNpemU9IjEzIj5FbmNyeXB0cyBldmVyeXRoaW5nIGhlcmU8L3RleHQ+CiAgPHRleHQgeD0iMTM0IiB5PSIyMjYiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiNlMmU4ZjAiIGZvbnQtc2l6ZT0iMTMiPihBRVMtMjU2LUdDTSk8L3RleHQ+CgogIDwhLS0gUmVsYXkgLS0+CiAgPHJlY3QgeD0iMzMwIiB5PSI5NiIgd2lkdGg9IjIyMCIgaGVpZ2h0PSIxNTAiIHJ4PSIxMiIgZmlsbD0iIzFlMjkzYiIgc3Ryb2tlPSIjNjQ3NDhiIiBzdHJva2Utd2lkdGg9IjIiLz4KICA8dGV4dCB4PSI0NDAiIHk9IjEyOCIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZmlsbD0iI2Y4ZmFmYyIgZm9udC1zaXplPSIxOCIgZm9udC13ZWlnaHQ9IjcwMCI+VUFWbWF0cml4IHJlbGF5PC90ZXh0PgogIDx0ZXh0IHg9IjQ0MCIgeT0iMTUwIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmaWxsPSIjOTRhM2I4IiBmb250LXNpemU9IjEzIj52aWV3LnVhdm1hdHJpeC5jb208L3RleHQ+CiAgPHRleHQgeD0iNDQwIiB5PSIxODYiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiNlMmU4ZjAiIGZvbnQtc2l6ZT0iMTMiPlBhc3NlcyBvbiBsb2NrZWQgZGF0YTwvdGV4dD4KICA8dGV4dCB4PSI0NDAiIHk9IjIwNiIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZmlsbD0iI2UyZThmMCIgZm9udC1zaXplPSIxMyI+SGFzIG5vIGtleSwgY2FuJ3QgcmVhZCBpdDwvdGV4dD4KICA8dGV4dCB4PSI0NDAiIHk9IjIyNiIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZmlsbD0iI2UyZThmMCIgZm9udC1zaXplPSIxMyI+RW5kcyB0aGUgbGluayBvbiB0aW1lPC90ZXh0PgoKICA8IS0tIFZpZXdlcnMgLS0+CiAgPHJlY3QgeD0iNjM2IiB5PSI5NiIgd2lkdGg9IjIyMCIgaGVpZ2h0PSIxNTAiIHJ4PSIxMiIgZmlsbD0iIzFlMjkzYiIgc3Ryb2tlPSIjMTZhMzRhIiBzdHJva2Utd2lkdGg9IjIiLz4KICA8dGV4dCB4PSI3NDYiIHk9IjEyOCIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZmlsbD0iI2Y4ZmFmYyIgZm9udC1zaXplPSIxOCIgZm9udC13ZWlnaHQ9IjcwMCI+UGVvcGxlIHdhdGNoaW5nPC90ZXh0PgogIDx0ZXh0IHg9Ijc0NiIgeT0iMTUwIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmaWxsPSIjOTRhM2I4IiBmb250LXNpemU9IjEzIj5hbnkgd2ViIGJyb3dzZXI8L3RleHQ+CiAgPHRleHQgeD0iNzQ2IiB5PSIxODYiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiNlMmU4ZjAiIGZvbnQtc2l6ZT0iMTMiPlVubG9jayB3aXRoIHRoZSBrZXk8L3RleHQ+CiAgPHRleHQgeD0iNzQ2IiB5PSIyMDYiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiNlMmU4ZjAiIGZvbnQtc2l6ZT0iMTMiPmZyb20gdGhlIGxpbms8L3RleHQ+CiAgPHRleHQgeD0iNzQ2IiB5PSIyMjYiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiNlMmU4ZjAiIGZvbnQtc2l6ZT0iMTMiPlZpZXcgb25seSwgbm8gY29udHJvbHM8L3RleHQ+CgogIDwhLS0gZGF0YSBhcnJvd3MgLS0+CiAgPGxpbmUgeDE9IjI0OCIgeTE9IjE1MCIgeDI9IjMyNCIgeTI9IjE1MCIgc3Ryb2tlPSIjZjk3MzE2IiBzdHJva2Utd2lkdGg9IjMiIG1hcmtlci1lbmQ9InVybCgjYSkiLz4KICA8dGV4dCB4PSIyODYiIHk9IjE0MCIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZmlsbD0iI2ZkYmE3NCIgZm9udC1zaXplPSIxMiI+bG9ja2VkPC90ZXh0PgogIDxsaW5lIHgxPSI1NTQiIHkxPSIxNTAiIHgyPSI2MzAiIHkyPSIxNTAiIHN0cm9rZT0iI2Y5NzMxNiIgc3Ryb2tlLXdpZHRoPSIzIiBtYXJrZXItZW5kPSJ1cmwoI2EpIi8+CiAgPHRleHQgeD0iNTkyIiB5PSIxNDAiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiNmZGJhNzQiIGZvbnQtc2l6ZT0iMTIiPmxvY2tlZDwvdGV4dD4KICA8bGluZSB4MT0iNjMwIiB5MT0iMjAwIiB4Mj0iNTU0IiB5Mj0iMjAwIiBzdHJva2U9IiM2NDc0OGIiIHN0cm9rZS13aWR0aD0iMiIgc3Ryb2tlLWRhc2hhcnJheT0iNSA0IiBtYXJrZXItZW5kPSJ1cmwoI2cpIi8+CiAgPHRleHQgeD0iNTkyIiB5PSIyMjAiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiM5NGEzYjgiIGZvbnQtc2l6ZT0iMTIiPnBpbmcgb25seTwvdGV4dD4KCiAgPCEtLSBrZXkgcGF0aCAtLT4KICA8cGF0aCBkPSJNMTM0IDI1MCBWMzE2IEg3NDYgVjI1MCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjMTZhMzRhIiBzdHJva2Utd2lkdGg9IjIuNSIgc3Ryb2tlLWRhc2hhcnJheT0iNyA1IiBtYXJrZXItZW5kPSJ1cmwoI2spIi8+CiAgPHJlY3QgeD0iMjUwIiB5PSIzMDAiIHdpZHRoPSIzODAiIGhlaWdodD0iMzIiIHJ4PSIxNiIgZmlsbD0iIzA1MmUxNiIgc3Ryb2tlPSIjMTZhMzRhIi8+CiAgPHRleHQgeD0iNDQwIiB5PSIzMjEiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiNiYmY3ZDAiIGZvbnQtc2l6ZT0iMTMiPllvdSBzZW5kIHRoZSBsaW5rIHlvdXJzZWxmOiB2aWV3LnVhdm1hdHJpeC5jb20vIzx0c3BhbiBmb250LXdlaWdodD0iNzAwIj5rZXk8L3RzcGFuPjwvdGV4dD4KICA8dGV4dCB4PSI0NDAiIHk9IjM1NiIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZmlsbD0iIzk0YTNiOCIgZm9udC1zaXplPSIxMiI+QnJvd3NlcnMgbmV2ZXIgc2VuZCB0aGUgcGFydCBhZnRlciAjIHRvIGEgc2VydmVyLCBzbyB0aGUga2V5IG5ldmVyIHJlYWNoZXMgdGhlIHJlbGF5LjwvdGV4dD4KCiAgPHRleHQgeD0iNDQwIiB5PSI0OCIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZmlsbD0iI2Y4ZmFmYyIgZm9udC1zaXplPSIyMCIgZm9udC13ZWlnaHQ9IjcwMCI+SG93IGEgc2hhcmUgbGluayB3b3JrczwvdGV4dD4KICA8dGV4dCB4PSI0NDAiIHk9IjcyIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmaWxsPSIjOTRhM2I4IiBmb250LXNpemU9IjEzIj5DbG91ZGZsYXJlIHNpdHMgaW4gZnJvbnQgb2YgdGhlIHJlbGF5IGFuZCwgbGlrZSB0aGUgcmVsYXksIG9ubHkgZXZlciBzZWVzIGxvY2tlZCBkYXRhLjwvdGV4dD4KPC9zdmc+Cg==)

1. **Gumagawa ang MavCraft ng lihim** sa iyong computer: 22 random na character. Mula dito, kumukuha ang MavCraft ng dalawang bagay: isang **channel id**, na nagsasabi sa relay kung aling link ito, at isang **AES-256-GCM key**, na nagla-lock ng data.
2. **Ini-encrypt ng MavCraft ang lahat sa iyong computer**, ang mga sasakyan, mission, fence at video, bago pa ito makaalis dito.
3. **Ang naka-lock na data ay napupunta sa UAVmatrix relay** sa `view.uavmatrix.com`, na ipinapasa ito sa lahat ng nanonood sa link na iyon. Channel id lang ang alam ng relay. Wala itong hawak na key, kaya hindi nito mabasa ang mga posisyon, pangalan, video o anumang iba pang ibinabahagi mo.
4. **Ikaw mismo ang magpadala ng link**, sa chat, e-mail o QR code. Ganito ang itsura: `https://view.uavmatrix.com/#…`. Nasa bahaging pagkatapos ng `#` ang key. Hindi kailanman ipinapadala ng browser ang bahaging iyon sa server, kaya hindi umaabot ang key sa relay, sa Cloudflare o kaninuman sa pagitan.
5. **Ina-unlock ng browser ang data** gamit ang key mula sa link, at ipinapakita ang mapa, mga sasakyan at video.

### View lang

Isang bagay lang ang maipapadala pabalik ng browser ng viewer: isang keep-alive ping. Walang paraan para magpadala ng command, magpalit ng setting, o maabot ang sasakyan sa pamamagitan ng share link. Ang MavCraft mismo ay nakakaalam lang kung ilan ang nanonood at kung kailan matatapos ang link.

### Pagtatapos ng link

Natatapos ang link kapag pinindot mo ang **Itigil ang pagbabahagi**, kapag naubos na ang oras nito (24 na oras ang pinakamatagal), o kapag nawala na ang MavCraft nang 10 minuto (1 oras kapag may **Ipagpatuloy ang pagbabahagi pagkatapos mag-restart ang MavCraft**). Pagkatapos nito, sinasabi ng page na natapos na ang link. Hindi na mabubuksan o maibabalik ng kaninuman ang natapos na link, kaya gumawa ng bagong link kung gusto mong magbahagi ulit.

### Sino ang nagpapatakbo ng relay

Pinapatakbo ng **UAVmatrix** ang relay, na pinatatakbo ng **Kodea Solutions Egeland ENK** (Norway, org. nr. 911 782 162). Tumatakbo ito sa server na inuupahan mula sa **Hetzner Online GmbH**, na may **Cloudflare** sa harap nito bilang proteksyon laban sa mga atake. Ang Cloudflare at Hetzner ay nakakakita lang ng naka-encrypt na data ng pagbabahagi, gaya ng relay.

Bahagi ang relay ng serbisyo ng UAVmatrix. Libre at open source ang MavCraft mismo, at nasa pampublikong [MavCraft repository](https://github.com/uavmatrix/mavcraft) (`crates/mavcraft-share`) ang encryption code.

## Privacy at GDPR

Ginawa ang share link para **hindi namin makita** kung ano ang ibinabahagi mo. Wala kaming iniingatang personal na data tungkol sa taong nagbabahagi o sa mga nanonood. Para mapatakbo ang serbisyo at maprotektahan laban sa pang-aabuso, humahawak ang relay ng kaunting teknikal na data, na nakalista rito nang buo.

### Ang hindi nakikita ng relay

- Posisyon ng sasakyan, track, altitude, pangalan, mission, fence, home position o video. Naka-encrypt ang mga ito gamit ang key na hindi kailanman hawak namin.
- Ang key ng link o ang buong link.
- Ang pamagat ng pagbabahagi.

### Ang itinatago ng relay habang bukas ang link

- **Ang channel id** ng bawat bukas na link, hash ng lihim na token na ginagamit ng MavCraft para pamahalaan ito, kung kailan ito ginawa, kung kailan ito matatapos, at ang limitasyon ng viewer. Sine-save ito sa disk ng server (`shares.json`) para patuloy na gumana ang mga bukas na link kapag nag-restart ang relay. Walang key dito at walang impormasyon tungkol sa iyo. Inaalis ito kapag natapos ang link.
- **Ang ID ng natapos na link** hanggang 25 oras pagkatapos nitong matapos, para walang makapagbukas ng bagong link na may parehong ID. Pagkatapos, nabubura ito.
- **Ang pinakabagong naka-encrypt na frame** ng bawat uri (mga sasakyan, mission, track), nasa memory lang, para agad makita ng nagbukas ng link ang mapa. Naka-encrypt pa rin ito, at nawawala kapag natapos ang link.
- **IP address, nasa memory lang,** para limitahan kung ilang link ang magagawa ng isang address kada oras at kung ilang view ang maaaring bukas ng isang address. Hindi kailanman isinusulat sa disk o sa mga log, at nakakalimutan kapag nagsara ang view o pagkalipas ng isang oras.

### Hindi nagpapakilalang bilang ng paggamit

Nagtatago ang relay ng **mga counter kada araw**, na walang nagpapakilala sa tao, link o IP address. Nakakatulong ang mga ito para makita kung ginagamit ang feature at kung maayos ang takbo nito:

- Mga link na nagawa, mga link na napanood, bilang ng beses na binuksan ang isang link, pinakamaraming nanonood nang sabay, at kung gaano katagal tumagal ang mga link.
- Paano natapos ang mga link (itinigil, nag-expire, o nawala ang MavCraft).
- Ang bersyon ng MavCraft ng nagbabahagi at ang operating system nito (halimbawa `0.2.30`, `windows`).
- **Bansa** ng nagbabahagi at ng bawat viewer, bilang dalawang letra (halimbawa `NO`). Galing ito sa country header ng Cloudflare. Hindi naka-store ang mismong IP address.
- **Uri ng device** ng viewer (telepono, tablet o desktop) at **browser** (Chrome, Edge, Safari, Firefox o iba pa), na binabasa mula sa User-Agent ng browser. Hindi naka-store ang mismong User-Agent.
- Kung may ibinahaging video at kung may nanood nito, at kung gaano karaming naka-encrypt na data ang naipasa.

Itinatago ang mga counter na ito nang **400 araw**, saka binubura. Dahil kabuuan lang kada araw ang mga ito, hindi ito maibabalik sa iyo o sa isang link.

### Ang hindi itinatago

- **Walang access log.** Naka-off ang pag-log ng access ng web server para sa `view.uavmatrix.com`.
- **Walang cookie at walang tracking script** sa viewer page. Tanging ang pagpili mo ng light o dark na mapa ang naaalala nito sa sarili mong browser (local storage).
- **Walang account.** Hindi ka nag-si-sign in para magbahagi o manood.

### Iba pang serbisyong kasangkot

- **Cloudflare** ang humahawak ng koneksyon papunta sa `view.uavmatrix.com` at nakikita ang IP address ng bisita, gaya ng anumang website na nasa likod ng Cloudflare. Naka-encrypt na share data lang ang nakikita nito. Tingnan ang [patakaran sa privacy ng Cloudflare](https://www.cloudflare.com/privacypolicy/).
- **Map tiles** sa viewer page ay kinukuha mula sa [OpenFreeMap](https://openfreemap.org/), direkta ng browser ng viewer. Gaya ng anumang map service, nakikita nito ang IP address ng viewer at kung aling bahagi ng mapa ang ipinapakita.

### Iyong mga karapatan

Ang legal na batayan ng teknikal na data sa itaas ay ang lehitimong interes namin sa pagpapatakbo ng gumaganang, ligtas na serbisyo (GDPR article 6(1)(f)). Dahil wala kaming iniingatang personal na data tungkol sa mga nagbabahagi o nanonood, kadalasang walang maaari naming hanapin, itama o burahin tungkol sa iyo. Kung may tanong ka, makipag-ugnayan sa [uavmatrix@uavmatrix.com](mailto:uavmatrix@uavmatrix.com) o basahin ang [patakaran sa privacy ng UAVmatrix](https://uavmatrix.com/privacy-policy).

### Panatilihing pribado ang iyong link

Sinumang may link ay makakapanood hanggang matapos ito, kaya ibahagi lang ito sa mga taong pinagkakatiwalaan mo. Kung napunta ang link sa maling tao, pindutin ang **Itigil ang pagbabahagi** at gumawa ng bago.

Source: https://docs.uavmatrix.com/fil/mavcraft/share/
