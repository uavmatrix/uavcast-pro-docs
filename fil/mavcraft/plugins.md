# Mga plugin

> Ano ang plugin ng MavCraft GCS at paano ito gamitin: pag-install mula sa registry, ang mga label na Official, Community, Reviewed at Unverified, ano ang idinadagdag ng plugin (tema, HUD layout, map layer, checklist, Lua script, command, pinalitang view, device driver), mga proposal ng parameter at mission, ang badge na Pinapalipad ang drone at Access sa paglipad, mga full-access plugin, ang safety strip, pagpirma at safe start.

Nagdaragdag ang mga plugin ng gadget, tema, map data, command, device driver at iba pang feature sa MavCraft GCS nang hindi binabago ang app. I-install mo ang mga ito mula sa page na **Mga plugin**. Nakalista sa ilalim ng **By UAVmatrix** ang mga plugin ng UAVmatrix mismo, gaya ng **Agent MCP** (tingnan ang [Agent control (MCP)](https://docs.uavmatrix.com/fil/mavcraft/plugins/agent-control/)).

## Mga uri ng plugin

Sinasabi ng page ng plugin kung anong uri ito.

| Uri | Ano ito | Ano ang tumatakbo |
| --- | --- | --- |
| **Data lang** (pack) | Mga color theme, HUD layout, map layer, preflight checklist at Lua script para sa drone. | Wala. Ang MavCraft mismo ang gumagamit ng data. |
| **Mga gadget at page** (UI plugin) | Maliit na web page: mga gadget, command, page na tumatakbo sa background, o page na pumapalit sa built-in na view. | Tumatakbo ang code nito sa sandbox. Naaabot lang nito ang MavCraft sa pamamagitan ng SDK. Tingnan ang [Ang sandbox](https://docs.uavmatrix.com/fil/mavcraft/plugins/#the-sandbox). |
| **Device driver** | Binabasa ang isang device, gaya ng sonar o gas sensor, sa port na pipiliin mo, at ipinapakita ang mga value nito. | Sa sandbox sa loob ng MavCraft, na may limitadong CPU at memory. Port lang nito ang nakukuha. Desktop lang. |
| **Programang may buong access** | Sarili nitong program sa computer mo, para sa mga bagay na hindi kayang gawin ng sandbox, gaya ng software ng vendor para sa camera o radyo. | Hiwalay na program na may buong karapatan ng user account mo. Tingnan ang [Buong access](https://docs.uavmatrix.com/fil/mavcraft/plugins/#full-access-to-this-computer). Desktop lang. |

## I-install ang plugin

1. Buksan ang **Mga plugin** mula sa left rail. Gamitin ang mga chip para ipakita lang ang **Packs**, ang mga **Nasuri** na plugin, ang **Mga update**, o ang mga plugin na **Gumagana sa drone na ito**.

2. Pumili ng plugin. Nakalista sa panel kung ano ang puwede nitong gawin, mula sa pinakamapanganib.

3. I-click ang **I-install**. Hihingi ng pagsang-ayon ang dialog sa bawat pahintulot na nakalista ng plugin.

   - Hinihingi ng mga community plugin na lagyan mo ng tsek ang risk box.
   - Ang plugin na puwedeng magpalipad ng drone ay humihingi ng sarili nitong tsek. Tingnan ang [Pinapalipad ang drone](https://docs.uavmatrix.com/fil/mavcraft/plugins/#flies-the-drone).
   - Hinihingi ng full-access plugin na lagyan mo ng tsek ang **Nauunawaan ko na kaya ng programang ito ang lahat ng kaya ng aking user account**, sa bawat install at bawat update.

4. Gamitin ang idinadagdag nito mula sa page nito. Tingnan ang [Ano ang idinadagdag](https://docs.uavmatrix.com/fil/mavcraft/plugins/#what-it-adds).

Para pamahalaan ang mga naka-install na plugin, buksan ang **App › Mga plugin**. Doon mo maaaring i-on o i-off ang isang plugin, ibalik sa dating bersyon ang isang update, alisin ito, o pindutin ang **Naka-off ang lahat ng plugin** para i-off silang lahat nang sabay.

Walang nag-i-install o nag-a-update nang kusa. Hihingi ulit ng pagsang-ayon ang update na nagdaragdag ng pahintulot. Naghihintay ang mga update hanggang ma-disarm ang bawat drone.

## Ano ang idinadagdag

May listahan sa page ng plugin na tinatawag na **Ano ang idinadagdag**. May button ang bawat item na gumagamit nito, kaya hindi mo kailangang maghanap sa app. Gumagana ang mga button habang naka-on ang plugin.

| Item | Button | Ano ang mangyayari |
| --- | --- | --- |
| Gadget | **Idagdag sa Fly** o **Ipakita** | Idinadagdag ang gadget sa Fly view, o ipinapakita ang nandoon na. |
| Color theme | **Gamitin** | Inililipat ang app sa tema. Puwede mo rin itong piliin sa **App › Itsura › Tema ng plugin**. |
| HUD layout | **Gamitin sa HUD** | Pinapalitan ang HUD layout mo para sa uri ng sasakyan na iyon. Ibinabalik ng **I-reset** sa HUD layout editor ang default. |
| Map layer | **Ipakita** o **Itago** | Ipinapakita ang layer sa bawat mapa. Makikita mo rin ang mga layer ng plugin sa **Mapa › Mga layer ng plugin**. |
| Preflight checklist | **Idagdag sa preflight** | Idinadagdag ang mga item sa preflight checklist mo. Sa iyo na ang mga ito, kaya mananatili kahit alisin mo ang plugin. |
| Lua script | **I-install sa drone** | Kinokopya ang script sa flight controller (ArduPilot lang). Puwede lang kapag naka-disarm ang bawat drone, at pagkatapos ng kumpirmasyon. |
| Command | **Patakbuhin** | Pinapatakbo ang Ctrl+K command. Tingnan ang [Mga command](https://docs.uavmatrix.com/fil/mavcraft/plugins/#commands). |
| Pumapalit sa view | **Gamitin sa halip ng Fly** (o ibang view) | Tingnan ang [Mga view na ipinapakita ng plugin](https://docs.uavmatrix.com/fil/mavcraft/plugins/#views-shown-by-a-plugin). |
| Value | (wala) | Value mula sa device driver. Tingnan ang [Mga device driver](https://docs.uavmatrix.com/fil/mavcraft/plugins/#device-drivers). |

### Mga tema

Binabago ng plugin theme ang mga kulay, at puwede rin nitong baguhin ang font, laki at hugis sa buong app. Nalalapat lang ito habang naka-on ang plugin nito. Sa safe start, kapag naka-off ang plugin at pagkatapos ng **Naka-off ang lahat ng plugin**, bumabalik ang app sa payak nitong itsura.

Habang naka-on ang plugin theme, lumalabas sa ibaba ng bintana ang [safety strip](https://docs.uavmatrix.com/fil/mavcraft/plugins/#the-safety-strip).

### Mga command

Puwedeng magdagdag ang mga plugin ng command sa tatlong lugar:

- **Ctrl+K**, ang command palette;
- ang **right-click menu ng bawat mapa**, kasama ang lugar na na-click mo;
- ang **menu ng sasakyan**, kasama ang sasakyang iyon.

Lumalabas ang bawat command kasama ang pangalan ng plugin. Walang command na makagagawa ng hindi kayang gawin ng plugin: sinusuri ang bawat tawag nito laban sa mga pahintulot nito. Kapag kailangan ng command ang gadget ng plugin at walang nakalabas, sasabihan ka ng MavCraft na ipakita muna ang gadget.

May ilang plugin na nagpapatakbo ng page na walang bintana habang naka-on, kaya gumagana ang mga command nila nang walang gadget. Iyan ang pahintulot na **Tumakbo sa background**.

### Mga proposal

Puwedeng magmungkahi ng pagbabago ng parameter o ng mission ang isang plugin. Hindi nito kailanman isinusulat ang mga ito. Makakakuha ka ng card na nagsasabi kung ano ang minumungkahi ng plugin:

1. Pindutin ang **Suriin**. Mapupunta ang mga pagbabago sa **Mga parameter**, o ang mission sa **Plano**, bilang mga hindi pa na-save na edit na may markang pangalan ng plugin.
2. Tingnan ang mga ito. Baguhin o alisin ang mga ito ayon sa gusto mo.
3. Ang **Isulat** mo lang ang magpapadala ng anuman sa drone.

Pindutin ang **Huwag pansinin** para itapon ang mungkahi.

### Mga view na ipinapakita ng plugin

Puwedeng magpakita ng sarili nitong page ang plugin na may pahintulot na **Palitan ang mga built-in na view**, kapalit ng Fly, Plano, Setup, Params o Tools. Walang magbabago hangga't hindi mo pinipindot ang **Gamitin sa halip ng Fly** (o ang view na tinutukoy nito) sa page ng plugin.

Pagkatapos, may lalabas na bar sa itaas ng view: **Ipinakita ng** ang plugin, at **Gamitin ang built-in na view**. Isang click lang at makakabalik ka, at tinatandaan ng MavCraft ang pinili mo para sa view na iyon. Nananatili sa ibaba ang [safety strip](https://docs.uavmatrix.com/fil/mavcraft/plugins/#the-safety-strip). Walang napapalitan sa safe start o habang naka-off ang plugin.

### Mga device driver

Binabasa ng driver ang isang device sa serial port ng computer na ito, sa UDP socket o sa TCP connection. Sa page ng plugin, sa ilalim ng **Port ng device**:

1. Piliin ang port (at ang bilis para sa serial port), o i-type ang address ng device.
2. Pindutin ang **Simulan**.

Ipinapakita ng page kung tumatakbo ito, ilang value ang nababasa nito kada segundo, ang mga value nito at ang huling error nito. Lumalabas din ang mga numerong value sa **Katayuan** sa ilalim ng **Mga value ng plugin**, sa value picker ng mga gadget (Quick values, dial, bar) at sa mga warning rule, na may pangalang gaya ng “Distance (Line sensor)”.

Hindi makakakuha ng serial port na ginagamit ng drone link ang driver. Kapag pumalya ito, susubukan ulit nito nang tatlong beses, saka mananatiling nakahinto hanggang pindutin mo ang **Simulan**. Sa desktop computer lang tumatakbo ang mga driver.

## Mga label

May isa sa mga label na ito ang bawat plugin.

| Label | Ibig sabihin |
| --- | --- |
| **official** | Ginawa ng UAVmatrix. |
| **Community** | Ginawa ng iba at nakalista sa registry sa pamamagitan ng pull request. Hindi pa ito lubusang nasubukan ng UAVmatrix. Hinihingi ng installer nito na lagyan mo ng tsek ang risk box. Subukan muna ito sa simulator. |
| **Nasuri** | Community plugin na nabasa na ng isang maintainer ang kasalukuyang bersyon nito. Hindi ito pangako na ligtas itong liparan. |
| **Hindi beripikado** | Galing sa folder sa computer mo, hindi sa registry. Tingnan ang [Mga hindi beripikadong plugin](https://docs.uavmatrix.com/fil/mavcraft/plugins/#unverified-plugins). |

May dalawang pulang label na nagbababala sa iyo tungkol sa kaya ng plugin:

- **Pinapalipad ang drone**: puwede itong magpadala ng flight command. Tingnan ang [Pinapalipad ang drone](https://docs.uavmatrix.com/fil/mavcraft/plugins/#flies-the-drone).
- **Buong access sa computer na ito**: pinapatakbo nito ang sarili nitong program. Tingnan ang [Buong access](https://docs.uavmatrix.com/fil/mavcraft/plugins/#full-access-to-this-computer).

## Mga pahintulot

Inililista ng dialog ng install ang bawat pahintulot bago ka sumang-ayon. Ang update na nagdaragdag ng isa ay magtatanong ulit.

| Pahintulot | Sa dialog | Ano ang pinapayagan nito sa plugin | Panganib |
| --- | --- | --- | --- |
| `telemetry.read` | Basahin ang telemetry | Basahin ang posisyon, taas, bilis, baterya at mode ng mga drone mo, at ang mga value ng mga tumatakbong device driver. | Mababa |
| `gadget` | Magdagdag ng gadget | Magdagdag ng mga gadget sa Fly view at panatilihin ang mga setting nila kasama ng layout mo. | Mababa |
| `notify` | Magpakita ng mensahe | Magpakita ng maiikling pop-up na may pangalan nito, hanggang 6 kada minuto. | Mababa |
| `storage` | Itago ang sarili nitong settings | Magtago ng maliit na store sa computer na ito, hanggang 256 KB. | Mababa |
| `net` | Maabot ang internet | Kumuha ng https address, sa mga host lang na nakalista nito. Ginagamit ito ng pack para sa map tiles. | Katamtaman |
| `service` | Tumakbo sa background | Magpatakbo ng page na walang bintana habang naka-on ang plugin. | Katamtaman |
| `params.propose` | Magmungkahi ng pagbabago ng parameter | Basahin ang mga parameter ng drone at magmungkahi ng bagong value. Walang naisusulat hangga't hindi mo pinipindot ang Isulat. | Katamtaman |
| `mission.propose` | Magmungkahi ng mission | Basahin ang plano at magmungkahi ng mission. Walang naipapadala hangga't hindi mo pinipindot ang Isulat. | Katamtaman |
| `ui.replace` | Palitan ang mga built-in na view | Magpakita ng sarili nitong page sa halip ng built-in na view, pagkatapos mo lang itong i-on. | Katamtaman |
| `local.server` | Makinig sa computer na ito | Makinig sa 127.0.0.1, para sa mga program sa computer na ito lang. Ginagamit ito ng Agent MCP. | Katamtaman |
| `device.port` | Gumamit ng device port | Basahin at isulat ang iisang port na pipiliin mo sa page nito. Walang drone, file o internet. Para sa driver lang. | Mataas |
| `vehicle.scripts` | Ilagay ang Lua script sa drone | Mag-alok ng mga Lua script na puwede mong i-install sa flight controller, kapag pinindot mo lang ang I-install at naka-disarm ang bawat drone. | Mataas |
| `flight.command` | Paliparin ang drone | Magpadala ng flight command sa pamamagitan ng command gate, sa mga drone lang na pinayagan mo. Ipinapakita kasama ng pulang badge na **Pinapalipad ang drone**. | Mataas |
| `system.full` | Buong access sa computer na ito | Patakbuhin ang sarili nitong program gamit ang mga karapatan ng user account mo. Hindi kayang limitahan ng MavCraft ang ginagawa nito. | Buo (higit sa mataas) |

Walang pahintulot para sa raw na mensaheng MAVLink, pag-arm sa labas ng command gate, pagsusulat ng parameter nang hindi ka kasama, link, o file. Ang port ng driver ay iyong pinipili, hindi kailanman drone link.

## Pinapalipad ang drone

May pulang badge na **Pinapalipad ang drone** sa listahan nito, sa install dialog nito at sa listahan ng mga plugin ang plugin na may pahintulot na `flight.command`. Dagdag na tsek ang hinihingi ng install dialog nito.

- **Sa pamamagitan lang ng command gate.** Nagpapadala ang plugin ng typed na request, gaya ng lumipad, pumunta sa, mag-orbit, bumalik o lumapag. Sinusuri ng MavCraft ang bawat isa laban sa uri ng drone, sa estado nito at sa mga limitasyon mo, at binabantayan ng supervisor nito ang job. Hindi kailanman nagpapadala ng command ang plugin nang diretso sa drone.
- **Walang lumilipad hangga't hindi mo ito pinapayagan.** Walang naibibigay ang pag-install. Sa page ng plugin, sa ilalim ng Access sa paglipad, pumili para sa bawat drone: **Hindi (tingin lang)**, **Magtanong sa bawat trabaho** (naghihintay ang bawat job na aprubahan mo ito sa top bar) o **Nang hindi nagtatanong**. Pumili ng **Session na ito** o **Palagi**.
- **Ihinto ito anumang oras.** Inihihinto ng **Bawiin** (bawat drone, o **Bawiin lahat**) agad ang mga job ng plugin; nananatili sa hold ang mga drone. Pareho ang gagawin ng **Ihinto** sa top bar o sa safety strip. Hihinto rin ang mga job nito kapag in-off, inalis o in-update ang plugin, o pinindot ang **Naka-off ang lahat ng plugin**.
- **Laging ikaw ang nag-aagaw.** Kung babaguhin mo ang mode, igagalaw ang stick o pipindutin ang Return, agad binibitawan ng job ang drone na iyon.
- **Simulator lang.** Sa bersyong ito, tinatanggihan ang bawat totoong drone, anuman ang payagan mo. Simulator lang kailanman ang puwedeng lipadin ng hindi beripikadong plugin.

Ang mga limitasyong dapat sundin ng plugin, gaya ng pinakamataas na taas at pinakamalayong layo, ay ang nasa ilalim ng **App › Mga plugin › Mga limitasyon para sa mga plugin na lumilipad**. Nalalapat ang mga ito sa bawat flying plugin, kasama ang Agent MCP. Bawat request, pagtanggi at command ay isinusulat sa `plugin-flight-audit.jsonl` sa log folder.

Para sa Agent MCP, tingnan ang [Agent control (MCP)](https://docs.uavmatrix.com/fil/mavcraft/plugins/agent-control/).

## Buong access sa computer na ito

Tumatakbo ang full-access plugin sa sarili nitong program sa computer mo, gamit ang mga karapatan ng user account mo. Kaya nitong basahin, baguhin at ipadala ang mga file mo, gamitin ang network at mga device, at gawin ang anumang kaya mo. Hindi ito kayang ilagay ng MavCraft sa sandbox. Kaya:

- dala nito ang pinakamalaking pulang label, **Buong access sa computer na ito**, sa card nito, sa page nito at sa **App › Mga plugin**;
- hinihingi ng install dialog na lagyan mo ng tsek ang **Nauunawaan ko na kaya ng programang ito ang lahat ng kaya ng aking user account**, sa bawat install at bawat update;
- sa registry, dapat itong **open source**, ang program nito ay **ginawa mula sa source ng registry**, at **nasusuri ang bawat bersyon** ng isang maintainer. Tumatanggi ang MavCraft na mag-install ng hindi nasuri;
- sinusuri ng MavCraft bago ang bawat pagsisimula na ang program ay ang pinirmahan ng registry. Kapag nabago ito, hindi ito magsisimula.

Dumadaan pa rin lang sa command gate ang mga flight command nito, papunta sa mga drone na pinayagan mo.

Sa page ng plugin, sa ilalim ng **Programa**, makikita mo kung tumatakbo ito, ilang beses itong nag-restart pagkatapos ng crash, at ang log nito. Pinananatili ng **Ihinto** itong nakahinto hanggang pindutin mo ang **Simulan**. Kapag tatlong sunod na beses itong nag-crash, mananatili itong nakahinto hanggang pindutin mo ang **Simulan**.

Hindi ito tumatakbo kailanman sa safe start. Pinapahinto nito, at ang lahat ng sinimulan nito, ng **Naka-off ang lahat ng plugin**, pag-off dito, pag-alis, pag-update o pagbabalik sa dating bersyon nito, pag-block mula sa registry, at pagsara sa MavCraft. Sa desktop computer lang tumatakbo ang mga full-access plugin.

I-install lang ito kapag pinagkakatiwalaan mo ang may-akda nito at kailangan mo ang ginagawa nito.

## Ang safety strip

Habang naka-on ang plugin theme, may view na ipinapakita ng plugin, o may lumilipad na plugin, nagpapanatili ang MavCraft ng manipis na strip sa ibaba ng bintana. Walang plugin na makatatakip o makapagbabago ng itsura nito. Ipinapakita nito ang:

- ilang drone ang naka-arm;
- ang pinakabagong kritikal na alarm o failsafe;
- aling plugin ang lumilipad, kasama ang **Ihinto**;
- ang **Gamitin ang built-in na view** kapag may ipinapakitang view ang plugin;
- ang **Naka-off ang lahat ng plugin**, na humihingi ng kumpirmasyon mo sa mismong strip.

## Pagpirma at mga tsek

Sinusuri ang mga plugin mula sa registry bago ma-install.

- **Pinirmahang listahan.** Naglalathala ang registry ng listahan nito ng mga plugin (`index.json`) na may Ed25519 signature. Kasama sa MavCraft ang mga public key ng registry. Tinatanggihan ang listahang hindi bine-verify ng alinman sa mga key na iyon, kasama ang nakatagong kopya.
- **Pagsusuri ng package.** Dapat tumugma ang na-download na package sa laki at SHA-256 hash na nakasaad sa pinirmahang listahan. Kung hindi, hindi ito bubuksan ng MavCraft.
- **Pagsusuri ng file.** Taglay rin ng pinirmahang listahan ang SHA-256 ng bawat file sa package. Pagkatapos buksan, walang puwedeng mawala, mabago o madagdag. Hindi maaaring i-install ang full-access plugin kung wala ang listahang ito.
- **Pagsusuri ng manifest.** Dapat eksaktong tumugma ang `plugin.toml` ng package sa pinirmahang entry, kasama ang mga pahintulot nito, ang mga host na puwede nitong maabot, at ang mga gadget nito.
- **Ligtas na pagbubukas.** Binubuksan ang mga file sa bagong folder. Tinatanggihan ang mga path na mapupunta sa labas ng folder na iyon, pati na ang mga link.
- **Block list.** Puwedeng i-block ng registry ang isang plugin. Pagkatapos, i-o-off ito ng MavCraft: ang plugin na kayang lumipad ay agad na pinapahinto, at ang iba ay sa susunod na disarm. Hindi na maaaring i-on ulit ang na-block na plugin.

Hindi pinipirmahan ng registry ang mga plugin na galing sa folder, kaya palagi silang **Hindi beripikado**.

## Mga hindi beripikadong plugin

Ang plugin na galing sa folder sa computer mo ay tumatakbo lang kasama ang simulator, ang demo o replay ng log. Para payagan itong tumakbo kasama ang mga totoong drone, i-on ang **Mga hindi beripikadong plugin sa totoong drone** sa **App › Mga plugin**. I-off ulit ito kapag hindi mo na kailangan.

Dalawang bagay ang hindi kailanman nagbabago sa switch na iyon:

- Simulator lang kailanman ang puwedeng lipadin ng hindi beripikadong plugin.
- Ang program ng hindi beripikadong full-access plugin ay magsisimula lang kapag in-on mo ang **Patakbuhin ang mga hindi beripikadong plugin na may buong access** sa **App › Mga plugin**, at hindi kailanman habang may nakakonektang totoong drone. Para sa mga developer ng plugin ang switch na iyon.

## Ang sandbox

Hindi tumatakbo sa pangunahing bintana ng MavCraft ang code ng plugin.

- Ipinapakita ang page ng UI plugin sa sandboxed frame. Wala itong cookies, walang local storage, walang access sa loob ng app at walang access sa bintana ng MavCraft.
- Sariling file lang nito ang puwede nitong i-load. Hindi ito makapagbubukas ng network connection o frame nang mag-isa.
- Dumadaan ang bawat tawag sa MavCraft sa isang broker, na sinusuri ito laban sa mga pahintulot na sinang-ayunan mo. Walang natatanggap ang plugin na naka-off.
- Dumadaan lang sa MavCraft ang network access, sa mga host lang na nakalista ng plugin, sa https.
- Tumatakbo ang device driver sa isang interpreter sa loob ng MavCraft, na may limitasyon sa CPU at memory. Port lang nito ang nakukuha.

## Safe start

Para patakbuhin ang MavCraft na naka-off ang bawat plugin, simulan ito gamit ang opsyong `--no-plugins`. Puwede mo ring pindutin ang **App › Mga plugin › Naka-off ang lahat ng plugin** habang tumatakbo ang MavCraft. Walang tatakbo hangga't hindi mo ibinabalik ang mga plugin: walang gadget, tema, pinalitang view, driver, program o flight job. Nagpapakita ang page ng Mga plugin ng paalala kapag nasimulan ang MavCraft sa safe mode.

## Magandang gawi

- I-install lang ang kailangan mo, at basahin ang mga pahintulot bago ka sumang-ayon.
- Pumili ng pack o nasuring plugin kapag may pagpipilian.
- Subukan muna sa simulator o demo ang community o hindi beripikadong plugin.
- Panatilihing naka-off ang **Mga hindi beripikadong plugin sa totoong drone** at ang **Patakbuhin ang mga hindi beripikadong plugin na may buong access**, maliban kung may dahilan kang i-on ang mga ito.
- I-report ang nakakapinsalang plugin sa [registry ng plugin](https://github.com/uavmatrix/mavcraft-plugins/issues/new?template=report_plugin.yml).

## Mga halimbawang plugin

May halimbawa ng bawat uri ang [registry ng plugin](https://github.com/uavmatrix/mavcraft-plugins/tree/main/examples). I-load ang isa gamit ang **Mga plugin › I-load mula sa folder…** para makita kung ano ang ginagawa nito.

| Halimbawa | Ipinapakita |
| --- | --- |
| Rain watch | Isang gadget na may forecast ng ulan at babala. Tingnan ang [Rain watch](https://docs.uavmatrix.com/fil/mavcraft/plugins/rain-watch/). |
| Field pack | Isang tema, HUD layout, map layer, checklist at Lua script. |
| Quick commands | Mga command sa Ctrl+K at sa menu ng mapa at sasakyan, kasama ang mga proposal ng parameter at mission. |
| Simple cockpit | Cockpit na malalaking numero na puwede mong gamitin sa halip ng Fly view. |
| Orbit here | Flying plugin: umiikot ang simulator sa paligid ng kinaroroonan nito. |
| Line sensor | Device driver para sa serial distance sensor. |
| Hello (full access) | Full-access program na nagpapakita ng pop-up kapag umakyat nang lampas sa 10 m ang drone. |

## Mga page sa seksyong ito

- [Agent control (MCP)](https://docs.uavmatrix.com/fil/mavcraft/plugins/agent-control/): ang Agent MCP plugin, na nagpapahintulot sa mga AI agent na magpalipad ng mga simulator.
- [Rain watch](https://docs.uavmatrix.com/fil/mavcraft/plugins/rain-watch/): ang opisyal na halimbawang plugin.
- [Gumawa ng plugin](https://docs.uavmatrix.com/fil/mavcraft/plugins/developers/): kung paano sumulat ng plugin ng bawat uri, subukan ito, at ilista sa registry.

Source: https://docs.uavmatrix.com/fil/mavcraft/plugins/
