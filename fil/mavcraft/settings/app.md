# App, Mga log at Tulong

> Baguhin ang tema, wika at unit ng MavCraft GCS, kontrolin ang mga plugin at update, hanapin at i-replay ang mga flight log, at magpadala ng diagnostics sa support.

Nasa **left rail** ang mga drawer na ito. Tungkol ang mga ito sa MavCraft mismo, hindi sa iisang sasakyan.

## Itsura

![Ang seksyong Itsura: tema na Dark o Light, laki ng interface mula 80 hanggang 150, wika, at naka-on ang Start screen](https://docs.uavmatrix.com/fil/img/mavcraft/settings/app-appearance.webp)

- **Tema:** dark, o light para sa maliwanag na sikat ng araw.
- **Laki ng interface:** ginagawang mas malaki o mas maliit ang lahat. **Ctrl +**, **Ctrl −** at **Ctrl 0** ay gumagawa rin nito.
- **Wika:** nagsasalita ang MavCraft ng 36 na wika. Agad itong nagbabago.
- **Start screen:** ipinapakita sa Fly habang walang nakakonektang drone, kasama ang mga drone mo at ang huli mong ginawa.

## Mga unit

![Ang seksyong Mga unit: ang mga system na Metric, Imperial at Aviation, at pagpili para sa layo, taas, bilis, climb rate at temperatura](https://docs.uavmatrix.com/fil/img/mavcraft/settings/app-units.webp)

Pumili ng **System**, o itakda ang bawat unit nang sarili mo. Gumagamit ang **Aviation** ng feet para sa taas, knots at feet per minute, at metro para sa layo.

Nakaaapekto lang sa nakikita mo ang pagbabago ng unit. Pinapanatili ng mga parameter sa sasakyan ang sarili nilang unit.

## Mga plugin

![Ang seksyong Mga plugin: Naka-off ang lahat ng plugin, nakatakda sa Naka-off, at isang button na Buksan ang Mga plugin](https://docs.uavmatrix.com/fil/img/mavcraft/settings/app-plugins.webp)

**Naka-off ang lahat ng plugin** ay humihinto sa bawat plugin nang sabay-sabay. Gamitin ito para malaman kung may plugin na nagdudulot ng problema. Ang **Buksan ang Mga plugin** ay nagpapakita ng listahan ng mga plugin na puwede mong i-install. Tingnan ang [Mga plugin](https://docs.uavmatrix.com/fil/mavcraft/plugins/).

### Mga limitasyon para sa mga plugin na lumilipad

![Ang seksyong Mga limitasyon para sa mga plugin na lumilipad: pinakamataas na taas 120 m, pinakamalayo mula sa home 500 m, pinakamabilis na bilis 15 m/s, pinakamababang baterya 25 %, pinakamalaking tilt 60° at pinakamahabang job 30 minuto](https://docs.uavmatrix.com/fil/img/mavcraft/settings/app-limits.webp)

Walang plugin na nagpapalipad ng drone ang puwedeng lumampas sa mga limitasyong ito, at kasama rito ang mga AI agent. Pinipili mo rin, bawat drone at bawat plugin, kung puwede itong lumipad. Tingnan ang [Agent control](https://docs.uavmatrix.com/fil/mavcraft/plugins/agent-control/).

## Mga update

- **Tingnan ang mga update** ay naghahanap ng bagong bersyon kapag nagsimula ang app at bawat ilang oras. Walang dina-download o ini-install hangga't hindi mo ito pinipili.
- **Channel:** ang **Stable** ay para sa lahat. Ang **Beta** ang nakatatanggap ng mga bagong feature nang mas maaga.
- **Tingnan ngayon** ay tumitingin agad.

Hindi kailanman ini-install ang update habang naka-arm ang sasakyan.

## Pagbukas ng mga file

Binubuksan ng MavCraft ang mga telemetry log (`.tlog`), flight log (`.bin`, `.ulg`) at mission (`.plan`, `.waypoints`) kapag dinoble-click mo ang mga ito. Para gawin itong default na app:

**Windows**

I-right-click ang log at piliin ang **Open with › Choose another app**. Piliin ang MavCraft GCS at lagyan ng tsek ang **Always**.

**macOS**

Pumili ng log sa Finder at pindutin ang **⌘I**. Sa ilalim ng **Open with**, piliin ang MavCraft GCS, saka i-click ang **Change All**.

**Linux**

I-right-click ang log at piliin ang **Open With**. Piliin ang MavCraft GCS at itakda ito bilang default. Kailangan ito ng `.deb` o `.rpm` package.

## Mga log

Itinatala ng drawer na **Mga log** ang bawat flight at ini-replay ito.

### Recording

![Ang seksyong Recording: Telemetry log na Palagi, ang folder, naka-on ang I-save ang log pagkatapos ng bawat flight, Burahin ang mga lumang log na Hindi kailanman, at naka-off ang I-save ang CSV log](https://docs.uavmatrix.com/fil/img/mavcraft/settings/logs-recording.webp)

- **Telemetry log:** ang **Palagi** ay nagtatala ng lahat mula sa sandaling kumonekta ka. Ang **Kapag naka-arm lang** ay nagtatabi lang ng mga session kung saan naka-arm ang sasakyan.
- **Folder:** kung saan naka-save ang mga log. Binubuksan ito ng icon ng folder.
- **I-save ang log pagkatapos ng bawat flight:** gumagawa ng isang file kada flight.
- **Burahin ang mga lumang log:** inaalis ang mga telemetry log na mas luma kaysa rito. Nananatili ang mga log na dinownload mula sa sasakyan.
- **I-save ang CSV log:** nagsusulat din ng file na mabubuksan sa spreadsheet.
- **Magdagdag ng bookmark:** minamarkahan ang sandaling ito sa log. Pindutin ang **B** habang lumilipad.

### Log ng operator

![Ang seksyong Log ng operator, wala pang laman: lumalabas dito ang mga command, pagbabago ng mode, pagsusulat ng parameter at bookmark](https://docs.uavmatrix.com/fil/img/mavcraft/settings/logs-operator.webp)

Listahan ng mga ginawa mo: mga command, pagbabago ng mode, mga binagong parameter at bookmark, kasama ang oras at ang sagot ng sasakyan.

### Mga log file

![Ang seksyong Mga log na may button na Buksan ang log para i-replay](https://docs.uavmatrix.com/fil/img/mavcraft/settings/logs-files.webp)

Ang mga log mo, ang pinakabago sa itaas. Ang **Replay** ay nagpapakitang muli ng flight sa mapa at HUD. Ang **I-export** ay nagse-save nito bilang CSV, KML para sa Google Earth, o GPX.

## Tulong

Nasa drawer na **Tulong** ang numero ng bersyon, mga link at keyboard shortcut, at tumutulong ito kapag may hindi gumagana.

### Diagnostics

![Ang seksyong Diagnostics: I-download ang diagnostics, Kopyahin ang diagnostics, Buksan ang issues page, naka-off ang Detalyadong logging, at ang app log na may button na Ipakita](https://docs.uavmatrix.com/fil/img/mavcraft/settings/help-diagnostics.webp)

Kung may hindi gumagana:

1. I-on ang **Detalyadong logging**.
2. Pagawin ulit ang problema.
3. I-click ang **I-download ang diagnostics** at ipadala ang file sa support, o ilakip ito sa isang issue sa GitHub.

Tinatanggal sa file ang mga key, token at password. Walang ipinapadalang kusa. Lagyan lang ng tsek ang **Isama ang pinakabagong flight log** kung gusto mong ibahagi kung saan ka lumipad.

Source: https://docs.uavmatrix.com/fil/mavcraft/settings/app/
