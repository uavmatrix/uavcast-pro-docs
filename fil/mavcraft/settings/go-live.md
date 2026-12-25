# Mag-live

> Saan hahanapin ang iyong YouTube stream key, saan ito ipe-paste sa MavCraft GCS, at paano mag-live na may HUD sa ibabaw ng video. Kasama rin ang Twitch, Facebook, anumang RTMP server at SRT.

Ipinapadala ng **Mag-live** ang video ng drone, kasama ang HUD na nakaguhit dito, diretso mula sa MavCraft papunta sa YouTube, Twitch, Facebook, sa sarili mong server, o sa broadcast receiver. Hindi mo kailangan ang OBS o alinmang ibang program.

Buksan ang tab na **Video** sa kanang gilid at buksan ang seksyong **Mag-live**.

## I-stream sa YouTube

Isa lang ang kailangan mo mula sa YouTube: ang iyong **stream key**. Sinasabi nito sa YouTube kung aling channel ang pag-aari ng video.

### 1. Kopyahin ang stream key

*Larawan ng YouTube Studio: 1 ang button na Create sa kanang itaas na may Go live sa menu nito, 2 ang Stream sa menu sa kaliwa, 3 ang field na Stream key na may button na Copy sa tabi.*

*Larawan Kung nasaan ang stream key sa YouTube Studio.*

1. Sa MavCraft, i-click ang **Buksan ang YouTube Studio** sa seksyong Mag-live, at mag-sign in sa channel mo.
2. I-click ang **Create** sa kanang itaas, saka ang **Go live**.
3. I-click ang **Stream** sa menu sa kaliwa. Sa unang pagkakataon, i-click ang **Create stream** at bigyan ito ng pamagat.
4. Sa tabi ng **Stream key**, i-click ang **Copy**.

Hindi mo kailangan ang stream URL sa page na iyon. Alam na ng MavCraft ang address ng YouTube at ipinapadala ang video nang naka-encrypt.

> **Unang beses sa channel na ito?**
>
> Puwedeng abutin ng **hanggang 24 na oras** bago buksan ng YouTube ang live streaming, at dapat na-verify ang channel. Gawin ito isang araw bago mo kailanganin. Tingnan ang [Get started with live streaming](https://support.google.com/youtube/answer/2474026) sa YouTube Help.

### 2. I-paste sa MavCraft at mag-live

![Ang seksyong Mag-live na may limang numerong marka: nakatakda ang I-stream sa sa YouTube, puno ng tuldok ang field na Stream key, nakatakda ang Ipadala sa Video + HUD, ang bitrate, at ang orange na button na Mag-live](https://docs.uavmatrix.com/fil/img/mavcraft/settings/golive-youtube.webp)

1. Itakda ang **I-stream sa** sa **YouTube**.
2. I-paste ang key sa **Stream key** at pindutin ang **Enter**. Naka-save ito sa keychain ng computer na ito, kaya isang beses mo lang ito gagawin.
3. Piliin kung ano ang **Ipadala**. Ang **Video + HUD** ang karaniwan.
4. Panatilihin ang laki at bitrate gaya ng nasa default para sa unang subok. Tingnan ang [Kalidad ng larawan](https://docs.uavmatrix.com/fil/mavcraft/settings/go-live/#quality).
5. I-click ang **Mag-live**.

### 3. Tingnan kung live ka na

![Ang ibaba ng seksyong Mag-live habang nag-i-stream: button na Itigil ang stream at isang linya na may pulang tuldok, Live, 1280×720, 30 fps, 4.1 Mbit/s, GPU encoder, naka-on ang tunog](https://docs.uavmatrix.com/fil/img/mavcraft/settings/golive-live.webp)

Ang linyang nasa ilalim ng button ay nagpapakitang **Live** kapag tinanggap na ng YouTube ang video. Tumatagal ito nang ilang segundo.

Nananatili sa top bar sa bawat page ang pulang chip na **LIVE** na may oras ng pag-ere, para hindi mo makalimutang naka-on ito. I-click ito para bumalik sa mga setting na ito.

![Ang chip na LIVE na may oras ng pag-ere sa top bar](data:image/webp;base64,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)

Ipinapakita ng YouTube Studio ang larawan ilang segundo pagkatapos. Kung naka-off ang **auto-start** para sa stream mo, pindutin din ang **Go live** sa YouTube Studio.

I-click ang **Itigil ang stream** sa MavCraft kapag tapos ka na.

> **Subukan muna nang pribado**
>
> Itakda ang stream sa **Private** o **Unlisted** sa YouTube Studio bago ang test. Nakikita ng mga manonood ang lahat ng ipinapakita ng HUD.

> **Panatilihing lihim ang stream key**
>
> Sinumang may hawak ng key mo ay puwedeng mag-stream sa channel mo. Hindi kailanman ipinapakita ng MavCraft ang naka-save na key, at hindi ito kailanman isinusulat sa mga settings file o log. Kung na-leak ang isang key, halimbawa sa screenshot, i-click ang **Reset** sa tabi nito sa YouTube Studio at i-paste ang bago sa MavCraft.

## Twitch, Facebook at iba pang RTMP server

![Ang seksyong Mag-live na nakatakda ang I-stream sa sa RTMP, address ng server na nagsisimula sa rtmps://live.example.com/app, at stream key na ipinapakita bilang tuldok](https://docs.uavmatrix.com/fil/img/mavcraft/settings/golive-rtmp.webp)

1. Itakda ang **I-stream sa** sa **RTMP**.
2. I-type ang **Server** address mula sa talahanayan sa ibaba.
3. I-paste ang **Stream key** at pindutin ang **Enter**.
4. I-click ang **Mag-live**.

Kung binigyan ka ng isang mahabang address na may key sa dulo, i-paste ang buo sa **Server**. Ililipat ng MavCraft ang key sa sarili nitong field.

| Serbisyo | Server | Saan hahanapin ang key |
| --- | --- | --- |
| Twitch | `rtmp://live.twitch.tv/app` | Creator Dashboard › Mga setting › Stream, ang **Primary Stream key** |
| Facebook | Ang **Server URL** na nasa tabi ng key | Live Producer › Streaming software |
| Vimeo, Wowza at iba pa | Ang RTMP o RTMPS address sa mga setting ng event | Ang parehong page |
| Sarili mong MediaMTX o nginx-rtmp server | `rtmp://192.168.1.10/live` | Anumang pangalan na gusto mo, halimbawa `drone` |

Pumili ng address na nagsisimula sa `rtmps://` kapag inaalok ito ng serbisyo. Naka-encrypt ang video habang nasa daan.

## SRT, para sa command centre o broadcaster

Muling ipinapadala ng SRT ang video na nawala, kaya mas nakakayanan nito ang mahinang network kaysa RTMP. Gamitin ito kapag hinihingi ito ng receiver.

![Ang seksyong Mag-live na nakatakda ang I-stream sa sa SRT: server 203.0.113.5:9000, stream ID at passphrase na ipinapakita bilang tuldok, at latency na 200 ms](https://docs.uavmatrix.com/fil/img/mavcraft/settings/golive-srt.webp)

1. Itakda ang **I-stream sa** sa **SRT**.
2. Sa **Server**, i-type ang host at port ng receiver, halimbawa `203.0.113.5:9000`.
3. Punan ang **Stream ID** at **Passphrase** kung naibigay sa iyo ang mga ito. May 10 hanggang 79 na character ang passphrase, at ini-encrypt nito ang stream.
4. Itakda ang **Latency**. Gumamit ng mga apat na beses ng round-trip time papunta sa receiver, at mas marami kapag mahina ang network. Magandang panimula ang 200 ms.
5. I-click ang **Mag-live**.

Puwede ka ring mag-paste ng buong SRT address sa **Server**. Pupunan ng MavCraft ang iba pang field mula rito:

```text
srt://203.0.113.5:9000?streamid=drone1&passphrase=your-passphrase&latency=200
```

Para mag-test gamit ang [MediaMTX](https://mediamtx.org/) sa sarili mong network, gamitin ang server `192.168.1.10:8890` at stream ID `publish:drone`. Pagkatapos, buksan ang `http://192.168.1.10:8888/drone` sa browser para manood.

## Kalidad ng larawan

| Ang internet connection mo | Laki | Frame rate | Bitrate |
| --- | --- | --- | --- |
| Mahinang 4G, mga 3 Mbit/s pataas | 480p | 25 | 1500 kbit/s |
| Normal na 4G o 5G, 6 Mbit/s pataas o higit pa | 720p | 30 | 4000 kbit/s (ang default) |
| Mabilis, 12 Mbit/s pataas o higit pa | 1080p | 30 | 8000 kbit/s |

Magagandang panimulang punto ang mga ito. Dapat na mga isa at kalahating beses ng bitrate ang upload speed mo, dahil hindi kailanman tuloy-tuloy ang connection. May sarili ang YouTube na listahan ng [mga inirerekomendang bitrate](https://support.google.com/youtube/answer/2853702).

- **Ipadala:** iginuguhit ng **Video + HUD** ang mga instrumento sa video. Nagpapadala ang **HUD lang** ng mga instrumento nang walang larawan ng camera. Ipinapasa ng **Video lang** ang sariling stream ng camera nang buo, kaya halos walang CPU ang nagagamit.
- **HUD:** ang **Buo** o **Minimal** na instrumento sa stream. Hindi nito binabago ang sarili mong screen.
- **Tunog:** ipinapadala ang tunog ng pangunahing video, kahit naka-off ang sarili mong speaker. Puwede mo itong palitan habang live ka.

Naka-lock ang iba pang setting habang live ka. Itigil ang stream para mabago ang mga ito.

## Kung hindi ito gumagana

| Mensahe | Ano ang gagawin |
| --- | --- |
| **Naghihintay ng video** | Hindi pa tumatakbo ang pangunahing video. Simulan ito sa ilalim ng [Video › Pinagmulan](https://docs.uavmatrix.com/fil/mavcraft/settings/video/#source). |
| **Tinanggihan ng server ang stream. Suriin ang stream key** | Kopyahin muli ang key. Siguraduhing ito ang key para sa channel na ito at hindi pa ito na-reset. |
| **Patuloy na isinasara ng server ang connection** | Mali ang key, o hindi pa naka-on ang live streaming para sa channel. |
| **Hindi nahanap ang pangalan ng server** o **Hindi maabot ang server** | Suriin ang server address at ang internet connection ng computer na ito. Hinaharang ng ilang company network ang port 1935 (RTMP). Subukan ang address na `rtmps://`. |
| **Hindi kayang sabayan ng internet connection** | Ibaba ang **Bitrate**, saka ang **Laki**. |
| **Hindi kayang iguhit ng computer na ito ang stream nang sapat na bilis** | Ibaba ang **Laki** o ang **Frame rate**, o gamitin ang **Video lang**. |
| **Hindi sumasagot ang receiver** (SRT) | Suriin ang address, at kung tumatakbo ang receiver at nakikinig sa UDP port na iyon. |
| **Maling passphrase, o isang panig lang ang gumagamit nito** (SRT) | I-type ang parehong passphrase sa magkabilang panig, o iwanang walang laman sa magkabilang panig. |
| **Muling kumokonekta** | Nawala ang connection. Patuloy na sumusubok ang MavCraft nang kusa. |

Kapag nag-stream ka ng [demo](https://docs.uavmatrix.com/fil/mavcraft/connections/#demo), may tatak na **DEMO** ang HUD, para walang mag-akalang totoong flight ito.

Para ipadala ang larawan sa isang program sa sarili mong network sa halip, tingnan ang [HUD output](https://docs.uavmatrix.com/fil/mavcraft/settings/hud-output/).

Source: https://docs.uavmatrix.com/fil/mavcraft/settings/go-live/
