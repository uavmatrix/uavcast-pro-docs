# Fly view

> Gamitin ang Fly view ng MavCraft GCS: ang HUD at mga opsyon nito, ang HUD layout editor, mga right-click menu sa mapa, sa HUD at sa mga sasakyan, at ang direction lines, label at airspace ng mapa.

Dito mo tinitingnan at kinokontrol ang sasakyan. Puno ng mapa ang screen. Nasa panel sa kaliwang itaas ang HUD, at tumatakbo sa ibaba ang messages strip. Ipinapakita ng top bar ang pangalan ng sasakyan, firmware, arm state, flight mode, GPS fix, baterya at link.

![Ang Fly view na may nakakonektang copter: HUD sa kaliwang itaas, mapa, telemetry strip sa kaliwang ibaba at mga drawer tab sa kanan](https://docs.uavmatrix.com/img/mavcraft/fly-main.webp)

- **Kaliwang rail:** lumipat sa Lipad, Plano, Setup, Params at Tools. Nasa ilalim ang Mga log, App at Help.
- **Kanang rail:** binubuksan ang mga drawer ng setting ng sasakyan. Tingnan ang [Mga settings drawer](https://docs.uavmatrix.com/fil/mavcraft/settings/).
- **Telemetry strip:** altitude, ground speed, pag-akyat, heading, distansya sa home, waypoint, throttle at current. I-off ito sa **Mapa › Telemetry strip** kung gusto mo ng mas malinaw na mapa.
- **Mga kontrol sa lipad** at **Gadget** (sa kanang itaas) ay nagdadagdag ng sarili mong instrumento. Tingnan ang [Mga gadget](https://docs.uavmatrix.com/fil/mavcraft/gadgets/).
- **Mapa o video sa pangunahing view:** i-double-click ang HUD o video panel para palitan ito ng pangunahing view.

## HUD

Ang HUD ay ang cockpit display: artificial horizon, pitch ladder, heading tape, speed at altitude tape, at mga status item. I-drag ito para ilipat, at i-drag ang sulok para baguhin ang laki. I-right-click ito para sa menu nito.

Pin-an ang HUD sa isang sasakyan gamit ang **Panatilihin ang HUD sa sasakyang ito** (sa right-click menu ng sasakyan) para hindi ito gumalaw kapag pumili ka ng ibang sasakyan.

### Mga opsyon ng HUD

I-right-click ang HUD (o ang video) para buksan ang menu nito:

| Opsyon | Ano ang ginagawa nito |
| --- | --- |
| **HUD overlay: Buo, Minimal, Off** | Gaano karami sa HUD ang iginuguhit sa ibabaw ng video. |
| **Pangunahing view: Map o Video** | Alin sa mga view ang pumupuno sa screen. |
| **I-edit ang HUD layout…** | Ilipat, baguhin ang laki, itago o i-style ang bawat elemento. Tingnan sa ibaba. |
| **Mga item ng user** | Magdagdag ng karagdagang telemetry value sa HUD. |
| **Kulay ng langit at lupa** | Baguhin ang dalawang kulay ng horizon, o ibalik ang mga ito. |
| **Boltahe ng battery cell** | Ipakita ang volts bawat cell: off, awtomatiko mula sa boltahe, o isang takdang bilang ng cell. |
| **Synthetic vision** | Ipakita ang terrain sa likod ng HUD, na may mapang nakalatag dito. |
| **Ipakita ang mga icon** | Ipakita o itago ang mga link bar at ang home at waypoint marker. |
| **Speed at altitude tape** | Speed mula sa ground speed o airspeed, at altitude sa itaas ng home o sa itaas ng lebel ng dagat. |
| **Mga item ng HUD** | Ipakita o itago ang bawat item: heading, speed, altitude, koneksyon, cross-track error, roll at pitch, GPS, baterya, battery 2, EKF, vibration, pre-arm status, angle of attack, wind, orasan at mga mensahe ng autopilot. |
| **Palitan ang mapa at video** | Palitan ang mga view (pindutin ang **V**). |
| **Buong screen** | Punuin ang window ng HUD o video. |

Mayroon din ang menu ng **Video** (pumili ng stream, i-record ito, o buksan sa sarili nitong window), **Mga estadistika ng stream** at **I-tap para itutok ang gimbal**. Nakalagay ang mga ito sa Video tab sa [Mga settings drawer](https://docs.uavmatrix.com/fil/mavcraft/settings/#video).

### Editor ng HUD layout

Piliin ang **I-edit ang HUD layout…** para baguhin ang HUD. May sariling layout ang bawat uri ng sasakyan: multicopter, helicopter, eroplano, VTOL na eroplano, rover, bangka, submarine at iba pa. Ang unang pagbabago mo ay magbibigay sa uri na iyon ng sarili nitong layout. Kapag walang nakakonektang sasakyan, mga sample value ang ipinapakita ng editor.

- **Ilipat** ang elemento sa pamamagitan ng pag-drag dito. **I-resize** ito mula sa sulok. Pindutin nang matagal ang **Alt** para ilagay ito nang hindi sumusunod sa grid.
- **Itago** ang elemento gamit ang **Del** o ang eye icon sa listahan ng **Mga elemento**.
- **I-undo** at **i-redo** gamit ang **Ctrl+Z** at **Ctrl+Shift+Z**.
- Para sa bawat elemento, maitatakda mo ang kulay, opacity, background, laki, kapal ng linya, outline, at laki at kapal ng text. May spacing, range, roll arc at tick settings ang pitch ladder.
- **Kopyahin sa…** ay ibinibigay sa ibang uri ng sasakyan ang layout na ito. Sine-save ng **I-export** ang layout sa file, at nilo-load ng **I-import** ang isa.
- **Ibalik sa default** ay ibinabalik ang bawat elemento para sa uri ng sasakyang iyon.
- **Magdagdag ng value** ay naglalagay ng anumang telemetry value sa HUD.

Pindutin ang **Tapos** para lumabas sa editor.

![Ang HUD layout editor para sa multicopter, na may listahan ng Mga elemento sa kanan](https://docs.uavmatrix.com/fil/assets/images/hud-editor-59a3ebfb04838abf185f135ee482b21d.webp)

![Ang HUD right-click menu](https://docs.uavmatrix.com/fil/assets/images/hud-menu-3b5f5cbbaaa982d950c8984bd23869b6.webp)

## I-right-click ang mapa

I-right-click kahit saan sa mapa. Nasa itaas ng menu ang mga coordinate, at ang taas at bearing mula sa sasakyan. Naka-grey out ang mga item na kailangan ng lumilipad na sasakyan hangga’t walang nakakonektang sasakyan.

| Opsyon | Ano ang ginagawa nito |
| --- | --- |
| **Lumipad dito** | Ipinapadala ang sasakyan sa puntong ito, habang pinananatili ang altitude nito. Preview muna. |
| **Lumipad dito sa taas…** | Pareho, sa taas na pipiliin mo. |
| **Lumipad sa mga coordinate…** | I-type ang posisyong lilipparan. |
| **Orbit dito…** | Umikot sa puntong ito: radius, direksyon, bilis at altitude. I-drag ang handle sa mapa para baguhin ang radius. |
| **Takeoff…** | Mag-takeoff at pumili ng altitude. Preview muna. |
| **Ituro dito ang camera** | Itutok ang sasakyan at gimbal sa puntong ito. Ang **Ituro ang camera sa mga coordinate…** ay gumagawa ng pareho para sa posisyong na-type. |
| **Kumuha ng larawan ngayon** at **Gimbal** | I-trigger ang camera, o tumingin nang diretso pababa o pasulong. Binubura ng **Itigil ang pagturo** ang target. |
| **Footprint ng camera** | Iguhit ang nakikita ng camera, at isang footprint bawat larawan para masuri ang overlap. |
| **Itakda ang home** | Itakda ang home dito, o itakda ang EKF origin para sa paglipad nang walang GPS. |
| **Tumalon sa item ng misyon** | Ipagpatuloy ang mission mula sa isa sa mga item nito. |
| **Mga punto ng interes** | Magdagdag ng punto dito, magbura ng mga punto, o i-save at i-load ang mga ito bilang file. |
| **Sukatin ang layo mula dito** | I-click para itakda ang dulong punto. I-click ulit o pindutin ang **Esc** para i-clear. |
| **Kopyahin ang mga coordinate** | Kopyahin ang posisyon bilang decimal degrees o degrees, minutes at seconds. |
| **Layo sa fence** | Gumuhit ng singsing sa radius ng geofence sa paligid ng home. |
| **I-simulate dito** | Simulan ang ArduPilot simulator na ang home ay nasa puwestong ito. |

![Ang right-click menu ng mapa na walang nakakonektang sasakyan](https://docs.uavmatrix.com/fil/assets/images/map-menu-46186684e4bb565df32594d26fe7e636.webp)

## I-right-click ang sasakyan

I-right-click ang sasakyan sa fleet list para buksan ang menu nito. Kabilang sa mga item nito ang **Ipakita sa mapa**, **Gawing aktibo**, **I-pin ang HUD**, **Setup**, **Mga parameter**, **Video**, **Pangalan at kulay**, ang istilo at laki ng icon, **Mga label ng sasakyan** at pagpapangkat.

## Map overlay

Kinokontrol ng **Mapa** tab sa kanang gilid kung ano ang iginuguhit sa mapa. Tingnan ang [Mga settings drawer › Mapa](https://docs.uavmatrix.com/fil/mavcraft/settings/#map) para sa buong listahan. Ito ang mga pinakaginagamit na overlay:

- **Direction lines:** bawat linya ay may sariling kulay, at lumalabas lang kapag kapaki-pakinabang.

  - **Heading** (pula): kung saan nakaturo ang ilong.
  - **Nav** (berde, habang naka-arm): ang heading na gusto ng autopilot.
  - **Waypoint** (kahel, habang naka-arm): ang bearing papunta sa kasalukuyang waypoint.
  - **Course** (itim, kapag higit sa 1 m/s): ang direksyong aktuwal na tinatahak ng sasakyan.
  - **Turn** (cyan): ang arc na nilalampasan ng sasakyan sa kasalukuyang bilis at bank nito.

- **Legend:** maliit na susi na nagpapangalan sa kulay ng bawat linya. Itago ito nang hindi tinatago ang mga linya.

- **Arrow ng hangin:** ang direksyon at bilis ng hangin sa tabi ng sasakyan, mula sa sarili nitong wind estimate.

- **Ibang sasakyan:** gumuhit din ng linya sa ibang sasakyan ng fleet: off, napili lang, o lahat.

- **Mga label ng sasakyan:** nagpapakita ng label sa ibabaw ng bawat sasakyan na may pangalan, mode, altitude, bilis, baterya o link nito. Piliin ang **Off**, **Fleet** o **Palagi**.

- **Airspace at mga airport:** ipinapakita ang mga airport at ang kanilang ring, at sinusuri ang mga mission laban sa mga ito. Kailangan ng airspace data ng openAIP key, at dina-download ang listahan ng airport sa unang gamit.

- **Batayang mapa:** piliin ang provider, ang uri ng street o satellite, at dark style kung may ganoon ang provider.

> **Mga map tile**
>
> Kumukuha ng mga tile ang base map mula sa provider na pinili mo. Kung walang koneksyon sa internet, i-download muna ang offline area sa ilalim ng **Mapa › Offline na mapa** bago ka lumabas, o gumamit ng tile server na sarili mo.

Source: https://docs.uavmatrix.com/fil/mavcraft/fly/
