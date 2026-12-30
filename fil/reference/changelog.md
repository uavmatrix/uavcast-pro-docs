# Changelog

> Ano ang nagbago sa bawat release ng UAVcast-Pro v6, mula sa Rust rewrite sa v6.0.0 hanggang sa recording, flight review, audio, RTK sa pamamagitan ng NTRIP at Fleet Manager.

Lahat ng release ng UAVcast-Pro v6, mula sa pinakabago. Mag-update mula sa **Application → I-update ang Application**, o patakbuhin ulit ang installer.

## v6.6.7 (Disyembre 30, 2026)

**Bago**

- **Mga network (IP) camera**: ang IP camera o gimbal na nagpapadala ng RTSP, sa Ethernet port ng drone o sa likod ng switch, ay maaari na ngayong idagdag na tulad ng ibang camera. Sa **Camera → Mga setting ng camera**, may opsyong **Network camera (RTSP)…** ang parehong camera slot. Pinupunan ng dialog ang address para sa mga camera na SIYI, ViewPro, Hikvision, Dahua, Axis at iba pa, at ipinapakita ng **Subukan ang koneksyon** ang ipinapadala ng camera, o kung ano ang mali at ano ang dapat tingnan. Ginagamit ng network camera ang listahan ng iyong ground station, ang direktang link, ang live preview, ang recording, ang dual stream at ang pagpalit ng dalawang camera gamit ang switch sa RC transmitter, at gumagana kasama ng USB o CSI camera. Ipinapasa nang buo ang H.264 at H.265 video, nang walang encoding sa drone. Nakatago ang mga setting ng larawan na hindi na naaangkop, at ibinabalik ng **I-encode ulit sa drone** ang mga ito. Hinihintay ng drone ang camera sa boot at kusang kumokonekta muli, at ipinapakita ng pahina ng Camera ang estado ng bawat network camera at kung bakit hindi ito nagpapadala. Nananatili sa drone ang password ng camera at hindi na ito ipinapakita muli. Hindi pa naipapasa ang tunog mula sa network camera. Tingnan ang [Mga network (IP) camera](https://docs.uavmatrix.com/fil/uavcast-pro/camera/network-camera/).

**Pinabuti**

- **Pahina ng Pamamahala ng fleet**: ginawang muli ang pahina para sa iisang trabaho, ang pagkonekta ng drone sa Fleet Manager. Nananatili ang code kahit i-reload ang pahina, ipinapakita kung kailan ito nag-expire, at binubuksan ang Fleet Manager na nakalagay na ang code. Ang ibig sabihin na ng **Konektado** ngayon ay talagang naririnig ng Fleet Manager ang drone, hindi lang na naka-pair ang drone. Tingnan ang [Pairing sa Fleet Management](https://docs.uavmatrix.com/fil/uavcast-pro/fleet-pairing/).

**Naayos**

- Pagkatapos ng outage sa internet, maaaring huminto ang drone sa pag-ulat sa Fleet Manager hanggang i-restart ito. Ngayon, kusa na itong magsisimulang mag-ulat ulit kapag bumalik ang internet.

## v6.6.6 (Disyembre 25, 2026)

**Bago**

- **36 wika**: available na ang UAVcast-Pro sa 36 wika sa halip na 10. Ang mga bago ay Arabic, Bulgarian, Croatian, Czech, Danish, Filipino, Finnish, French, German, Greek, Hebrew, Hindi, Hungarian, Indonesian, Japanese, Korean, Lithuanian, Malay, Norwegian, Romanian, Serbian, Slovak, Swedish, Thai, Ukrainian at Vietnamese. Isinalin na rin ang mga tekstong nasa Ingles pa sa ibang wika, gaya ng nasa pahinang Pamamahala ng fleet. Sumusunod ang mga petsa at numero sa wikang pinili mo, at mula kanan pakaliwa ang ayos ng Arabic at Hebrew. Nasa Ingles pa rin ang ilang mensaheng ipinapadala mismo ng drone, halimbawa kung bakit pumalya ang koneksyon sa flight controller.
- **Bagong menu ng wika**: iisang menu na ang gamit ng pahina ng pag-sign in, ng user menu at ng pahina ng Application, na may bandila sa tabi ng bawat wika at field sa paghahanap. Mananatili ang wikang napili mo na.

**Pinabuti**

- Hindi na itinutulak ng mahahabang teksto ang mga button at field palabas ng nakikita sa mga pahina ng camera, flight controller, NTRIP, pamamahala ng fleet, ground station at flight map. Sa telepono, naaabot na ang mga tool ng flight map na dating nasa labas ng screen.
- Nag-aalok lang ng update ang pahina ng Application kapag mas bago ito kaysa sa bersyong mayroon ka. Hindi na inaalok bilang update ang mas lumang stable na bersyon sa drone na naka-beta.

**Naayos**

- **Sariling camera lang ang nawawalan ng tunog kapag nawala ang mikropono**: sa dual stream, kapag binunot ang isang camera, nawawala ang tunog ng dalawa at napuputol ang larawan ng isa pa, at hindi bumabalik ang tunog hanggang sa susunod na restart. Ngayon, tuloy ang larawan at tunog ng isa pang camera, at kusang bumabalik ang nawalang mikropono kapag isinaksak ulit. Ipinapakita lang ng pahina ng Camera ang error sa audio sa camera na nawalan ng mikropono.
- Kapag hindi maabot ng drone ang update server, sinasabi noon ng pahina ng Application na nasa pinakabagong bersyon ka. Ngayon, **Hindi ma-check ang mga update** na ang nakasulat, na may button na **Subukan muli**.

## v6.6.5 (Disyembre 22, 2026)

**Bago**

- **Tunog na AAC**: ang seksyong Audio sa pahina ng Camera ay may bagong setting na **Format**, **Opus** (default) o **AAC**, para sa camera 1 at camera 2. Piliin ang AAC kapag hindi sinusuportahan ng streaming server o player ang Opus. Puwede nang kunin ng RTMP server ang RTSP na larawan at tunog ng drone nang hindi muling ini-encode ang mga ito. Ginagamit din ang AAC sa mga recording at sa tunog na ipinapadala sa ground station, at bahagyang mas malaki ang delay nito kaysa Opus. May tunog ang live preview sa parehong format. Kailangang up to date ang MavCraft para mapatugtog ang AAC. Tingnan ang [Pumili ng Opus o AAC](https://docs.uavmatrix.com/fil/uavcast-pro/camera/audio/#aac).

## v6.6.4 (Disyembre 18, 2026)

**Bago**

- **Tunog ng camera sa direktang link**: kapag naka-on ang audio ng camera at ang **Direktang link**, makakakuha na rin ng tunog ang MavCraft, kahit naka-off ang **Ipadala ang audio sa ground station**. Pinatutugtog ito ng MavCraft kapag in-on mo ang tunog para sa video na iyon. Tanging mga ground station na inaprubahan mo para sa video ang nakakakuha ng tunog.
- **Audio para sa camera 2**: sa dual stream, may **Audio with camera 1** at **Audio with camera 2** na ang seksyong Audio. Maaaring gamitin ng camera 2 ang sarili nitong mikropono, anumang ibang capture device, ang test tone, o ang **Same audio as camera 1**. Tumutugtog ang tunog nito sa preview ng camera 2 at napupunta sa bawat ground station sa video port ng camera 2 + 2 (5603 bilang default). Ipinapakita ng bawat preview ang sarili nitong antas ng audio.
- **Flip at rotation para sa dalawang camera** sa switcher mode (dalawang camera, isa lang ang ipinapadala sa isang pagkakataon): nakalista sa pahina ng Camera ang setting ng dalawang camera, na may tag na **LIVE** sa kasalukuyang ipinapadala, kaya maaaring i-flip ang camera 2 nang hindi muna lumilipat dito.
- **Bawat pahina sa iyong wika**: humigit-kumulang 530 teksto sa bawat wika ang nanatili sa Ingles (camera, dashboard, flight controller, ground station, VPN, Application at sign-in na mga pahina). Naisalin na ang mga ito sa lahat ng sampung wika, gayundin ang mga pangalan ng flight mode, paglalarawan at confirm dialog sa flight map. Pagkatapos ng update, agad na kinukuha ng browser ang mga bagong salin.

**Pinabuti**

- **Hindi na nagyeyelo ang page kapag nag-update**: tumigil ang update screen sa "Stopping UAVcast services..." (14%) hanggang matapos ang install, at ang nabigong install ay nag-iiwan ng patay na web page at flight controller link. Ngayon, tuloy-tuloy ang lahat habang nag-i-install ang update, at nagre-restart nang isang beses ang bawat service sa bagong bersyon sa dulo, kaya ilang segundo lang na napuputol ang telemetry at video. Nahahabol ng progress ang anumang bahaging nalampasan ng page.
- **Walang nakakabit na camera**: naghihintay na ngayon ang camera sa halip na mag-restart kada 10 segundo, kaya hindi na palipat-lipat sa **LIVE** at stopped ang pahina ng Camera at dashboard. Sinasabi ng pahina ng Camera na **Naghihintay ng camera**, ipinapakita ng dashboard ang **Walang nakitang camera**, at kusang nagsisimula ang streaming kapag may naisaksak na camera.
- **Dashboard**: walang maling **Huminto ang link** at **1 problema** sa unang ilang segundo pagkabukas nito habang konektado ang flight controller. Ipinapakita na sa iyong wika ang uptime at nababasa bilang "1 h 44 min" sa halip na "0 days 1 hours 44 minutes". Hindi na inuulit ng pangalan ng CPU ang gumawa nito ("Intel Intel(R) …").
- **Flight mode**: ipinapakita na ngayon ng ArduPlane ang **Manual** at **Training**, ang ArduSub ay **Manual**, at nakakakuha na ng listahan ng mode ang decacopter.
- **Mga network**: kapag walang laman ang **Mga interface para sa streaming**, ipinapaliwanag ng pahina kung bakit: hindi kinokontrol ng NetworkManager ang anumang interface sa board na ito, kaya ang video at telemetry ay gumagamit ng default route ng system.
- Hindi na napupuno ng mensahe ng mission file ang **Mga Action Log** sa pahina ng Flight Controller tuwing bubuksan ang flight map.
- Hindi na humihinto sa unang hakbang ang installer sa mga system na walang command na `ping`.

**Naayos**

- Nagpakita ang ArduPilot ng "No ap_message for mavlink id (252)" sa bawat koneksyon, at ipinapasa ito sa bawat ground station. Hindi na humihingi ang UAVcast-Pro ng mga stream na wala sa ArduPilot.
- Palaging tinatanggihan ang **RTL** sa sub; ngayon ay lumilipat na ito sa Surface mode. Palaging tinatanggihan din ang **Loiter Unl** sa rover; ngayon ay lumilipat na ito sa Loiter mode.
- 100 beses na mas malaki ang ipinapakitang HDOP at VDOP (halimbawa 121.00 sa halip na 1.21), at may label na HDOP sa metro ang card ng mapa.
- Maaaring magpakitang "-0.0" ang altitude at climb rate sa lupa.
- Sa eroplano, wala sa gitnang linya ang airspeed box sa HUD at nakaguhit ang "GS" sa ibabaw ng tape.
- Ipinakita ng connection check ng flight controller ang pangalan ng port nang dalawang beses, halimbawa "Hardware UART (ttyS0) (ttyS0)".
- Walang nangyayari kapag pinindot ang link na **supported devices** sa pahina ng Modem, at siksik ang mga field ng PPP.

## v6.6.3 (Disyembre 17, 2026)

**Pinabuti**

- **Tuloy ang dual stream kapag nawala ang isang camera**: sa dalawang USB camera, kapag natanggal ang isa (o may maluwag na konektor na nanginginig habang lumilipad), huminto ang dalawa, at ang unang camera ay bumalik lang pagkatapos alisin nang manu-mano ang pangalawa. Ngayon, ang nawalang camera lang ang humihinto. Tuloy-tuloy ang isa pa sa pag-stream sa bawat ground station at sa preview nito, at hindi humihinto ang audio. Kusang bumabalik ang nawalang camera kapag naisaksak muli, pati kapag bumalik ito bilang ibang `/dev/video` device. Ang camera na wala o hindi mabuksan sa pagsisimula ay hindi na pumipigil sa pagsisimula ng isa pa.
- **Laging updated ang listahan ng camera**: nire-refresh ang listahan ng camera sa pahina ng Camera kapag binuksan ang menu ng camera at kada 15 segundo, kaya lumalabas sa **Magdagdag ng camera** ang camera na naisaksak nang huli.
- **Flip para sa USB camera**: nasa pahina ng Camera na (at sa mga setting ng dual stream) ang **Horizontal Flip** at **Vertical Flip** para sa mga USB camera, hindi lang para sa Raspberry Pi camera. Kung salamin ang larawan at pabaligtad ang basa ng teksto, i-on ang **Horizontal Flip**.
- **Mas malinaw na rotation**: ipinapakita na ng mga button na **Rotation** kung paano nakakabit ang camera, mula sa likod nito: **Upright**, **Turned right**, **Upside down** o **Turned left**, na may maliit na larawan. Itinutuwid ang video para maging tuwid.

**Naayos**

- Sa hardware (GPU) na pagproseso ng video, nawawala ang rotation kapag naka-on rin ang flip, kaya 180° kasama ang **Horizontal Flip** ay flip lang ang natitira. Ngayon, parehong nalalapat ang rotation at flip, katulad ng software processing.

## v6.6.2 (Disyembre 14, 2026)

**Naayos**

- **Live preview sa Raspberry Pi**: ang preview ng pahina ng Camera sa Raspberry Pi at iba pang arm64 board ay nagpakita ng "could not load reader.js" at walang na-play. Gumagana na ulit ito, at awtomatikong sumusubok muli ang preview kung hindi agad ma-load ng player, kahit sa window na may nakatagong lumang error.
- **Maayos na video mula sa USB camera na may Frame rate na Auto**: maaaring pumili ang Auto ng raw mode na 5 fps lang ang takbo ng camera (karaniwan sa 1080p sa USB 2.0), kaya nagkakanda ang video at nag-freeze nang ilang segundo sa bawat nawalang packet. Ngayon, gumagamit ang Auto ng MJPEG sa parehong laki, sa pinakamahusay na rate hanggang 30 fps, at nagpapadala ng keyframe kada segundo para mabilis makabawi ang larawan.
- **Live diagnostics** sa pahina ng Camera ay nagpapakita ng totoong bitrate at estado ng pagpapadala para sa bawat ground station. Dati, maaaring magpakita ang mga station ng mga 1 kbit/s at **Hindi nagpapadala** habang lumalabas ang video.

## v6.6.1 (Disyembre 13, 2026)

**Bago**

- **Mga naka-sign na update**: bawat update ng UAVcast-Pro ay naka-sign na ngayon ng UAVmatrix, at sinusuri ng drone ang signature bago ito magtanggal o mag-unpack ng anuman. Tinatanggihan ang update na pumalya sa pagsusuri, o ginawa para sa ibang channel, uri ng board o bersyon, at nananatili ang drone sa kasalukuyang bersyon nito. Sinusuri rin ng install command ang signature.

**Pinabuti**

- Kapag pumalya ang update, sinasabi na ngayon ng pahina ng Application kung bakit: pumalya ang download, hindi pumasa ang package sa pagsusuri ng signature, o huminto sa kalagitnaan ang install.

## v6.6.0 (Disyembre 11, 2026)

**Bago**

- **Direktang link**: lumipad gamit ang MavCraft sa 4G/5G mula saanman, nang walang VPN na kailangang i-set up. I-on ito sa ilalim ng **Mga ground station → Direktang link**, i-paste ang **Connect ID** ng drone sa MavCraft, pagkatapos aprubahan ang ground station sa pamamagitan ng pag-type ng anim na digit na code na ipinapakita nito. Naka-encrypt ang link mula dulo hanggang dulo (may post-quantum key exchange) at dumadaan ito peer to peer; ang server ng UAVmatrix ang nagpapakilala lang sa dalawang dulo, at nagre-relay ng trapiko kapag may hinaharang na direktang path. Kailangan ng admin account para ito i-on, at nananatiling naka-off ang link sa drone na walang admin account.
- **Redesigned ang Mga ground station**: nasa iisang table na ang mga IP destination na may switch bawat row, at may side panel para magdagdag o mag-edit ng isa, na may mga preset para sa Mission Planner, QGroundControl at MavCraft. Ang **Alin ang kailangan ko?** ay nagbubukas ng animated na diagram na nagpapaliwanag sa mga IP destination at sa Direktang link.
- **Redesigned ang Dashboard** bilang live na link path: flight controller at camera, ang device na ito, bawat network (cellular, Ethernet, Wi-Fi, VPN), saka ang mga ground station at RTK, kasama ang estado ng bawat isa at kung ano ang dumadaloy sa pagitan nila. Nasa ibaba nito ang trapiko ng network bawat interface, memory at storage.
- **Mga interface para sa streaming** sa pahina ng Networks: piliin ang pagkakasunod-sunod ng Ethernet, Wi-Fi at cellular, i-off ang isang interface, at gamitin ang **Automatic failover** para laktawan ang interface na walang internet. Kapag walang naka-save na pagkakasunod-sunod, nauuna na ngayon ang Ethernet at modem bago ang Wi-Fi, kaya hindi na nananatili ang stream sa home Wi-Fi kapag may naisaksak na modem.
- **May sariling pahina ang VPN** sa ilalim ng **Networks → VPN**, na may 1-2-3 na setup para sa ZeroTier o Tailscale, at ang VPN address ng drone na may copy button.
- **Redesigned ang pahina ng Camera**: lahat ng setting ay nasa iisang listahan, na may live preview, estado ng stream at kung saan napupunta ang video, nakapinned sa kanan.
- **Hardware video encoding**: nag-e-encode ng H.264 ang camera sa GPU o video encoder ng board kapag mayroon (Intel/AMD VA-API, NVIDIA, Jetson, Rockchip, Raspberry Pi 4 USB camera at iba pang V4L2 encoder), na mas kaunti ang nagagamit na CPU. Sinusuri ng UAVcast-Pro kung kaya ng encoder ang frame rate, at bumabalik sa software kapag hindi. Piliin ito gamit ang bagong setting na **Encoder**; sinasabi ng pahina ng Camera kung alin ang ginagamit at kung bakit.
- **Live diagnostics** sa pahina ng Camera: CPU ng camera, frame rate at bitrate laban sa mga setting, ang ipinapadala ng camera, mga nawalang frame ng camera, ang encoder na ginagamit, at ang estado ng pagpapadala ng bawat ground station.
- **Live preview player** na may mas mababang delay: ipinapakita nito ang kasalukuyang delay at kusang humahabol kapag nahuhuli ito.
- **Pangalan ng board**: pangalanan ang bawat drone sa ilalim ng **Application → Pangalan ng board**. Lumalabas ang pangalan sa itaas na bar at sa tab ng browser, at ipinapadala ito sa Fleet Manager at MavCraft.
- **Redesigned ang pahina ng Application**, na may malinaw na mensahe ng license: bawat problema (hindi kilalang key, nagamit na lahat ng drone, expired, walang internet) ay nagsasabi kung ano ang nangyari at nagbibigay ng button na nag-aayos nito. Nagsisimula ang **Palitan ang key** sa buong kasalukuyang key (para sa mga admin lang).
- **Bagong sign-in page**: lumilipat ang Tab mula username direkta sa password, ipinapakita o itinatago ng **Alt+F8** ang password, at sa bagong install ay hinihiling ang paggawa ng admin account.
- **Flight map**: may icon ang bawat sasakyan para sa frame nito (quad, hexa, octo, heli, plane, VTOL, rover, boat, sub at iba pa), at ang sasakyang nawalan ng link ay nagiging kulay abo sa huling posisyon at minamarkahang **Walang link**.

**Pinabuti**

- **Kusang nagsisimula ang camera** pagkatapos ng reboot o update. Nananatili ang **Stop** hanggang pindutin mo ang **Start**, at nalalapat ang mga pagbabago sa setting ng camera nang hindi kailangang manu-manong mag-restart.
- Hindi na napipigilan ng isang mabagal na ground station ang video ng iba o ng live preview.
- **USB camera**: gumagana na ang mga mode na MJPEG lang ang inaalok ng camera, at maaari nang pumili ng 5, 10 at 15 fps.
- **Mga flight controller sa USB-to-serial cable** (FTDI, CP210x, CH340, PL2303) ay mas maaasahan na ang paggana: pinipigilan ng installer ang modem manager at braille driver na agawin ang mga ito, at nagtatakda ng mas mababang FTDI latency. Sa x86 na computer, unang sinusubukan ng **Serial Auto** ang mga USB-serial cable, at hindi na inaalok ang mga walang lamang serial port.
- Tumatakbo na ang UAVcast-Pro nang **buo sa Rust** sa drone (wala nang Node.js, Redis o Python), at humigit-kumulang 25 MB na mas maliit ang download.
- Bagong hitsura ng installer sa terminal: listahan ng mga hakbang na may progress, buod na may web address sa dulo, at malinaw na error card kapag may pumalya.
- Gumagana na ulit ang pagbalik sa mas lumang bersyon, mula sa pahina ng Application o gamit ang installer.
- Gumagana na ang mga button na **Copy** kapag binuksan ang UAVcast-Pro sa plain na `http://`. Kung hinaharangan pa rin ng browser ang pagkopya, awtomatikong napipili ang teksto.
- Hindi na blangko ang setting na **Language** sa bagong install kapag hindi kabilang sa sampung sinusuportahang wika ang wika ng browser.
- Mas maraming detalye ng system, USB, video device at SSH ang nasa diagnostics file ng mga log download para sa support.
- May tag na **New** sa sidebar ang mga redesigned na pahina hanggang mabuksan mo ang mga ito.
- Tinanggal na ang guided tour.

## v6.5.3 (Disyembre 4, 2026)

**Bago**

- **Switch ng RTSP stream** sa pahina ng Camera, na may opsyonal na username at password. Makakakuha ng video ang ibang device sa pamamagitan ng RTSP (port 8554) habang naka-on lang ang switch, at kapag may naka-set na username ay kailangan nilang mag-log in. Hindi apektado ang live preview sa browser. **Naka-off ang RTSP pagkatapos mag-update**: kung may recording PC, video player o ground station na kumukuha ng video sa RTSP, i-on ang **RTSP stream**.
- **Failsafe alarm sa Fleet Manager**: kapag nag-trigger ng failsafe ang flight controller, iniuulat ito ng drone at ipinapakita ng Fleet Manager ang **Failsafe active** kasama ang dahilan, halimbawa *Radio Failsafe*. Nawawala ang alarm kapag na-clear ito ng flight controller.
- **Airspeed para sa eroplano at VTOL**: ipinapakita ng cockpit view at ng flight review player ang airspeed muna, na may ground speed sa ibaba. Minamarkahang hindi maaasahan ang ground speed kapag walang 3D GPS fix.

**Pinabuti**

- Hindi na makakapagbago ng anuman sa sasakyan ang mga ground station na **Read only**: hinaharang na ang mga pagsulat ng parameter, pag-upload ng misyon, command at RC override mula sa mga ito. Dati, hindi hinaharang ng Read only ang pagsulat ng parameter.
- Gumagana na ang installer sa **anumang arm64 board** (Jetson, Orange Pi, Banana Pi at iba pa), hindi lang sa Raspberry Pi. Ang mga package ng Raspberry Pi camera at setup ng serial port ay inilalapat lang sa Pi.
- Nananatili ang custom na **Server Port** sa pahina ng Application kapag nag-update (dati, nire-reset ito sa 80). Tinatanggap lang ang buong numero ng port mula 80 hanggang 65535.
- Gumagana na ulit ang **Uninstall**. Humihingi ito ng kumpirmasyon, at pinapanatili ang mga flight recording maliban kung idagdag mo ang `--delete-recordings`.
- **RTK**: ang malalaking correction message (gaya ng MSM7 na maraming satellite) ay naipapasa na sa GPS sa halip na itapon.
- Kapag nag-expire ang login mo, sinasabi na ngayon ng UAVcast-Pro na **na-sign out ka** at binubuksan ang login page, saka ka ibinabalik sa pahinang pinanggalingan mo. Dati, nagpapakita ito ng mga walang kaugnayang error gaya ng *Insufficient permissions*.
- Hindi na nababago ang port ng Camera 2 na itinakda nang manu-mano kapag ina-update ng Fleet Manager ang mga destination ng ground station.
- Naayos ang mga link sa dokumentasyon.

## v6.5.2 (Nobyembre 21, 2026)

- Naayos: maaaring lumabas ang **"Insufficient permissions"** kapag ina-enable ang camera.
- Naayos: huminto ang camera kapag na-off ang **live preview** habang naka-on ang recording. Tuloy-tuloy na ngayon ang video papunta sa ground station, at kusang bumabalik ang preview at recording kapag available na ulit ang video server.
- Naayos: maaaring mag-hang ang camera service pagkatapos ng awtomatikong restart ng video hanggang ma-restart nang manu-mano ang service.

## v6.5.1 (Nobyembre 16, 2026)

**Bago**

- **Camera recording**: mag-record ng camera 1 at camera 2 sa isang click mula sa flight map, o kusa habang naka-arm ang drone. Ginagamit ng recording ang stream na naka-encode na, kaya walang dagdag na CPU at hindi nito naaantala ang live video papunta sa ground station.
- **Pamamahala ng storage**: mag-record sa internal disk o sa USB drive o SSD, panatilihing may libreng espasyo bilang reserba, at awtomatikong burahin ang pinakalumang recording bago mapuno ang disk (o huminto na lang sa pag-record).
- **Pahina ng Camera → Mga recording**: bawat flight kasama ang video at telemetry nito, thumbnail, live badge habang nagre-record, MP4 download, at pagbura (video lang, o video at telemetry).
- **Flight review player**: video ng flight kasama ang track sa mapa, cockpit view at flight data sa iisang timeline, na may mga marker ng arm/disarm at pagpapalit ng flight mode, bilis na 0.5×–4× at mga layout para sa dalawang camera.
- **Setting na I-record ang telemetry**: habang naka-arm (default), palaging habang konektado, o naka-off.
- **Button na ARM / DISARM** sa flight map, na laging may kumpirmasyon. Ang sariling safety check ng flight controller pa rin ang nagpapasya.
- **Listahan ng Mga mensahe** sa flight map: bawat mensahe ng flight controller, at hiwalay na ipinapakita ang kasalukuyang pre-arm na problema. Hindi na nawawala ang mga mensaheng dumarating nang sunud-sunod.
- **Awtomatikong APN**: iwanang walang laman ang APN at hahanapin ng UAVcast-Pro ang tamang APN para sa SIM mo, at tatandaan ito.

**Pinabuti**

- **Ang Clear mission** ay binubura na ngayon ang misyon sa flight controller at naghihintay ng kumpirmasyon nito; dati, itinatago lang nito ang misyon sa mapa.
- Ipinapakita na ngayon ng altitude na **AGL** ang taas mula sa take-off point (dati, ang taas mula sa sea level).
- **Redesigned ang cockpit view** para walang magka-overlap na teksto sa anumang laki ng panel; may nakikitang hawakan ang side panel para mabago ang laki nito.
- **Redesigned ang camera window**: pinananatili ang sariling hugis ng camera (walang itim na bar), at lumalabas ang mga kontrol kapag itinutok ang mouse.
- **Mas mababang video latency sa Raspberry Pi 5**: mga kalahati ang CPU, walang buffering ng frame, at buong frame rate sa mga CSI camera.
- Kusang nakakabawi ang live preview kapag nag-restart ang video server.
- **Makakapanood ang mga read-only na user** ng lahat, pero hindi na nila makokontrol ang drone o ang mga recording.
- Naayos ang auto-connect ng modem sa Ubuntu at iba pang netplan system; kusang kumokonekta ang naisaksak na modem bilang default.
- Mas matatag na koneksyon ng modem, kasama ang mga modem na nakakonekta pero walang natanggap na internet address.
- Ipinapakita na ng pahina ng modem ang impormasyon nito sa sandaling magbukas ito.
- Ipinapakita na sa sidebar ang naka-install na bersyon.

## v6.5.0 (Nobyembre 9, 2026)

- Bagong **audio ng camera**: tunog mula sa USB microphone o sa built-in na mikropono ng USB camera, naka-encode bilang Opus. Awtomatikong pinipili ang mikropono ng camera kapag mayroon ito.
- Dinadala ang audio sa **live preview** (i-unmute ang player para marinig), at maaaring ipadala sa bawat ground station bilang hiwalay na RTP/Opus stream sa **Video Port + 2** para sa mga GStreamer o VLC receiver.
- Bagong **audio indicator** sa pahina ng Camera: live na level meter, ang aktibong device, at paliwanag sa simpleng salita kung hindi nagsimula ang audio. Hindi kailanman naaantala ng sirang mikropono ang video.
- Kapag pumili ng camera na hindi kayang ibigay ang nakatakdang resolution, hindi na humihinto ang video: babagsak ang stream sa pinakamalaking suportadong laki, at sasabihin ng log kung aling resolution ang dapat piliin.
- Awtomatikong nire-restart ang pipeline ng video kapag nagkaroon ng malubhang error.
- **Mas mabilis na pagbawi ng NTRIP/RTK**: pagkatapos ng maikling pagkawala ng internet, bumabalik ang mga correction sa loob ng ilang segundo sa halip na hanggang halos 18 minuto. Natutukoy ang tahimik na koneksyon ng caster sa loob ng 15 s at muling kumokonekta.
- **Ganap nang kinokontrol ng telemetry toggle ang access**: hindi na tumatanggap ang telemetry router ng TCP connection sa port 5760, kaya walang data na natatanggap ang ground station na naka-off ang telemetry. Kung kumonekta ka sa TCP 5760, idagdag ang PC mo bilang ground station at kumonekta sa UDP.
- Kapag in-off ang **I-enable ang Endpoint** sa isang ground station, hihinto na rin ang video at audio nito, hindi lang ang telemetry.
- Hindi na nagpapakita ng "API key required" ang Light at Dark layer ng flight map.
- Pinalitan ang mga label ng altitude ng mga aviation term: **REL → AGL** at **MSL → AMSL**.
- Naayos ang mga aksyon ng service (live preview toggle, pagsisimula at paghinto ng camera) na pumapalya sa development install.

## v6.4.3 (Oktubre 2, 2026)

- **Muling binuo ang koneksyon ng flight controller para sa pagiging maaasahan**: kusang kumokonekta muli ang link pagkatapos mag-reboot ang flight controller, magkaroon ng USB glitch o mahuling mabuksan ang power.
- Bagong **awtomatikong port at baud rate** (default, pati pagkatapos mag-upgrade): hinahanap ng UAVcast-Pro ang flight controller, tinatandaan kung ano ang gumana, at sinusundan ito kapag nagbago ang pangalan ng device.
- Bagong button na **Auto-detect** at live na **Connection check** sa pahina ng Flight Controller, na nagpapakita hakbang-hakbang kung nahanap ang device, may dumarating na data, at umaabot ang telemetry sa bawat ground station, kasama ang simpleng paliwanag ng unang nakitang problema at kung paano ito ayusin.
- Nagsisimula ang telemetry at video **sa power-on nang hindi naghihintay ng internet**, at nagsisimulang mag-stream sa sandaling maging handa ang koneksyon, gaano man katagal ang modem.
- Redesigned na **status card ng dashboard** na may pangkalahatang buod ng kalusugan, uri ng GPS fix, baterya, cellular signal, trapiko ng ground station at babala ng power supply (undervoltage).
- Kasama na sa mga log download ang snapshot na `diagnostics.txt` (mga setting, serial port, power at USB event).
- Inalis ang pagpili ng uri ng controller (ArduPilot lang), at agad nang nalalapat ang mga setting ng koneksyon nang walang restart.

## v6.4.2 (Hulyo 26, 2026)

- Mas maaasahang install sa mga low-power board (Pi Zero 2 W), na may makatotohanang tantya ng oras.
- Kumpleto at tuloy-tuloy na logging sa lahat ng service, na naka-bundle sa maida-download na log archive, at mas malinaw na logging ng koneksyon ng flight controller.
- Naayos: maaaring masira ng nawawala o di-wastong destination IP address ang koneksyon ng flight controller. Tinatanggihan na ngayon ang gayong address sa UI at nilalaktawan ng telemetry router.

## v6.4.1 (Hulyo 9, 2026)

- Bagong **dual camera streaming**: mag-stream ng dalawang camera nang sabay, bawat isa may sariling resolution, FPS at bitrate.
- Bagong **CPU load indicator** sa pahina ng Camera, na nagbababala kapag malapit nang maabot ng software H.264 encoding ang limitasyon.
- Nagpapakita ang **flight map** ng video window sa bawat aktibong stream, na maaari mong itago bilang tab sa ibaba ng mapa.
- Nire-resolba ng installer ang mga pinalitan ng pangalang camera package (`rpicam-apps` → `rpicam-apps-core`) at mga GStreamer plugin, kaya naaayos ang mga install sa mas bagong Raspberry Pi OS at Debian.
- Bumabagsak ang CSI streaming sa GStreamer x264 pipeline kapag kulang ang rpicam-apps sa suporta sa H.264 (Raspberry Pi OS Lite / Debian trixie sa Pi 5).
- Maaasahang nagsisimula ang multi-camera at dual stream sa bawat suportadong OS, na may awtomatikong pagbawi kapag natigil ang stream.
- Hindi na pinipigilan ng mga resolution na hindi suportado ang camera sa pagsisimula (kasama ang **Match Camera 1 Resolution**): bumabagsak ang capture sa mas mababang setting at ini-scale ang output.

## v6.4.0 (Mayo 20, 2026)

- Bagong pahina ng **Data Streams**: sariling telemetry dashboard na may chart, gauge, sparkline at numeric tile na nakatali sa anumang MAVLink value o `NAMED_VALUE_FLOAT` na signal. Maraming board, layout na madaling i-drag at baguhin ang laki, at nananatili ang kasaysayan kahit mag-reload ang page.
- Bagong **Telemetry Injectors** (Flight Controller → Injectors): nagpapasok ng datos ng panlabas na sensor sa MAVLink stream sa pamamagitan ng HTTP, UDP o serial bilang `NAMED_VALUE_FLOAT` / `NAMED_VALUE_INT`. Nagsisimula ang mga listener sa boot kahit hindi bukas ang web interface.
- Bagong tab na **NTRIP / RTK**: kumonekta sa NTRIP caster, mag-browse ng mga mountpoint nito, at mag-stream ng RTCM correction sa flight controller, kasama ang TLS caster.
- Salamat kay Bobby Russell sa feature request at feedback mula sa kanyang high-altitude balloon flight, na nagbigay-inspirasyon sa Data Streams at injectors.

## v6.3.2 (Abril 13, 2026)

- Mga update ng dependency para sa seguridad at performance (Vite, Axios, backend at frontend library, Rust crate).

## v6.3.1 (Marso 20, 2026)

- Naayos ang installer sa Raspberry Pi Compute Module.
- Mas maraming opsyon ng baud rate para sa serial telemetry.
- Mas mahusay na pag-handle ng error at feedback.
- Mga update ng dependency.

## v6.3.0 (Pebrero 19, 2026)

- Bagong **Fleet Management**: ikonekta ang mga device ng UAVcast-Pro sa Fleet Manager para bantayan at i-manage ang buong fleet mula sa iisang lugar.
- Pareho ang hitsura ng UAVcast-Pro, Fleet Manager at store.
- Live preview para sa custom pipeline na may RTSP stream sa pahina ng Camera.

## v6.2.3 (Enero 12, 2026)

- Bawat CSI camera ay lumalabas bilang hiwalay na device (halimbawa "Raspberry Pi Camera 0 - imx219" at "Raspberry Pi Camera 1 - imx708").
- Natutukoy ang resolution at pinakamataas na FPS ng CSI camera mula sa nakakabit na sensor.

## v6.2.2 (Enero 5, 2026)

- Mga kategorya sa sidebar.
- Naayos ang pagbabalik ng application mula sa database backup.
- Pinabuting icon ng flight map.
- Link sa changelog sa update card.
- Naayos ang maling folder kung saan na-save ang mga recording.
- Idinadagdag ng installer ang `rpicam-apps` sa Ubuntu at Debian sa Raspberry Pi para sa mga CSI camera, at itinataas ang CMA memory (128 MB → 512 MB) sa `config.txt` para sa multi-camera na setup.
- Naayos ang manu-manong paglipat ng camera pagkatapos i-disable ang RC channel switching.
- Naayos ang MAVLink data na hindi naglo-load sa mga tab na Radio at Inspector nang walang page reload.

## v6.2.1 (Disyembre 29, 2025)

- Chinese (Traditional) na wika.
- Pinabuting validation ng license; may mga user na hindi nakapag-unregister ng lumang device.

## v6.2.0 (Disyembre 20, 2025)

- **Suporta sa arm64 at amd64**: hindi na limitado sa Raspberry Pi ang UAVcast-Pro, at tumatakbo na ito sa NVIDIA Jetson, x86/x64 na computer at iba pang arm64/amd64 na device.

## v6.1.0 (Disyembre 7, 2025)

- **Suporta sa dalawang camera** na may agarang paglipat mula sa UI o RC channel (channel 1–18).

## v6.0.5

- Naayos ang telemetry port na hindi nase-save kapag iba ito sa 14550.
- Naayos ang mga banggaan ng pangalan ng endpoint kapag maraming destination sa parehong IP at iba-ibang port.

## v6.0.4

- Suporta sa lahat ng uri ng sasakyan ng ArduPilot, kasama ang VTOL.
- Mas matatag na paghawak ng koneksyon ng MAVLink.

## v6.0.3

- Bagong pahina ng **Flight Analytics** na may datos ng MAVLink sa mga graph.
- MAVLink recording sa file para sa pagsusuri.
- Mas mahigpit na pahintulot para sa mga read-only na user.

## v6.0.2

- Natutukoy na ngayon ang MAVLink system ID at MAVLink version mula sa flight controller.

## v6.0.1

- Mas maaasahang installer sa mga low-resource na device gaya ng Raspberry Pi Zero 2 W.
- Pinabuting setup ng UART sa Pi Zero 2 W.

## v6.0.0

- Pangunahing release: isinulat muli ang backend sa Rust para sa performance at mas mababang paggamit ng resource, at mga 70% na mas maliit ang package.
- Mga bagong pahina: **Flight Map**, **Mission Planner**, **MAVLink Inspector** at **Radio**.
- Bagong setting na **network priority** para pumili sa pagitan ng Wi-Fi at modem.
- Bagong **User Management** na may mga role.
- Bagong pag-handle ng camera at live preview batay sa MediaMTX.
- Gumagamit ang v6 ng bagong database: hindi maiimport ang mga setting ng v4 at v5.

Source: https://docs.uavmatrix.com/fil/reference/changelog/
