# Fleet

> Gamitin ang Fleet panel sa Fly view ng MavCraft GCS para pumili, mag-utos at magpalipad ng ilang drone, mamuno ng formation, at magpadala ng iisang plano sa isang fleet.

Nasa alpha pa ang MavCraft GCS. Asahan ang mga bug, at subukang mabuti ang anumang bagong workflow bago mo ito pagkatiwalaan.

Inililista ng **Fleet** panel ang bawat sasakyang naipares mo sa MavCraft GCS. Pumili ng isa o ilang sasakyan dito, saka magpadala ng mga command, magpalipad sila sa formation, o bigyan sila ng iisang plano.

## Ang Fleet panel

![Ang Fleet panel sa Fly view na may apat na sasakyan: aktibo at naka-arm ang Copter 1 sa 42 m, may 76 porsyentong baterya; naka-arm at napili ang Copter 2; naka-disarm sa Loiter ang Copter 3 na may babala sa baterya; naka-arm ang Copter 4 na may stale na link. Nasa ilalim ng panel ang command bar](https://docs.uavmatrix.com/img/mavcraft/fleet-panel.webp)

Bawat row ay isang sasakyan:

- Ang pangalan nito, kasama ang **AKTIBO** at korona sa aktibong sasakyan.
- Ang flight mode nito, altitude sa itaas ng home at distansya sa home, o babala gaya ng *Baterya sa 31%*.
- **NAKA-ARM** o **Naka-disarm**, antas ng baterya nito, at isang tuldok para sa link: berde kapag kasalukuyan ang data, amber kapag luma na, pula kapag nawala ang link.

Ipinapakita ng header ng panel kung ilang sasakyan ang napili mula sa kabuuan.

## Pumili at gawing aktibo ang sasakyan

- I-click ang row para piliin ang sasakyang iyon. Ang Shift-click o Ctrl-click ay nagdaragdag ng sasakyan sa napili.
- I-double-click ang row, o pindutin ang Enter dito, para gawing **aktibo** ang sasakyang iyon. Sumusunod sa aktibong sasakyan ang HUD, Setup at Mga parameter, maliban kung ikinabit mo ang HUD sa isang sasakyan gamit ang **Panatilihin ang HUD sa sasakyang ito**.
- **Piliin lahat** ang pumipili sa bawat sasakyan. Ang **I-clear** ang nagbubura ng pagpili.
- Kapag dalawa o higit pang sasakyan ang napili, pinangangalanan ng **I-save bilang grupo** ang pagpili. Lumalabas ang mga naka-save na grupo bilang chip sa ibabaw ng mga row: i-click ang chip para piliin ang mga miyembro nito, at gamitin ang delete button nito para alisin ang grupo.
- I-right-click ang row para buksan ang menu nito.

![Ang right-click menu para sa Copter 2 sa Fleet panel: Ipakita sa mapa, Gawing aktibo, Panatilihin ang HUD sa sasakyang ito, Sundan ako, Pamunuan ang formation, Setup, Mga parameter, Video, Pangalan at kulay, Icon ng sasakyan, Mga label ng sasakyan, Mga grupo, Mode, Bumalik sa launch, Lumapag, Itigil at hawakan, Idiskonekta at I-unpair](https://docs.uavmatrix.com/img/mavcraft/fleet-menu.webp)

Ang menu ay may mga aksyon na ito para sa isang sasakyan:

- **Ipakita sa mapa** ay isinesentro ang mapa dito at sinusundan ito.
- **Gawing aktibo**, **Panatilihin ang HUD sa sasakyang ito**, **Setup**, **Mga parameter** at **Video**.
- **Sundan ako…** at **Pamunuan ang formation**.
- **Pangalan at kulay**, **Icon ng sasakyan**, **Mga label ng sasakyan** at **Mga grupo**.
- **Mode**, **Bumalik sa launch**, **Lumapag** at **Itigil at hawakan**, na para sa sasakyang ito lang kumikilos.
- **Idiskonekta** ay humihinto sa pakikinig sa sasakyan pero nananatili itong naka-pair. **I-unpair** ay inaalis ito sa fleet.

## Mag-utos sa napiling sasakyan

Ipinapadala ng command bar sa ilalim ng panel ang mga command sa mga napiling sasakyan. Kapag walang napili, sa buong fleet ito napupunta, at sinasabi ito ng label (*Command, lahat ng 4 na sasakyan*).

![Ang Fleet command bar para sa dalawang napiling sasakyan: mga button na I-arm, Takeoff, Misyon, Mode, RTL, Lumapag at I-disarm sa isang hanay; sa ilalim nila ang button na Formation at pulang bar na Pindutin nang matagal para itigil lahat](https://docs.uavmatrix.com/img/mavcraft/fleet-command-bar.webp)

Ang mga button ay **I-arm**, **Takeoff**, **Misyon**, **Mode**, **RTL**, **Lumapag** at **I-disarm**. Inililista ng **Mode** ang mga flight mode na pare-pareho para sa lahat ng target, saka ang mga para sa ilan lang sa kanila.

Bawat command ay nagbubukas muna ng preview bago may ipadala. Sinasabi ng preview kung ano ang mangyayari sa bawat sasakyan, halimbawa *Lumalapag dito mula sa 40 m*, at nakalista rin ang anumang sasakyang nilalampasan at kung bakit, gaya ng *Naka-disarm na*. Puwede mong i-stagger ang mga altitude para bawat sasakyan ay umakyat ng isang hakbang na mas mataas kaysa sa nauna, at magtakda ng agwat sa pagsisimula sa segundo para magsimula ang mga sasakyan nang isa-isa. I-slide para ipadala.

Ang **Pindutin nang matagal para itigil lahat** ay humihinto sa bawat naka-arm na sasakyan kung nasaan ito. Pindutin at hawakan ito nang isang segundo.

## Paglipad sa formation

Ang formation ay may isang leader at mga wingman. Lumilipad ang leader gaya ng dati, at pinananatili ng mga wingman ang kanilang puwesto sa paligid nito.

![Ang dialog na Lumipad sa formation: Copter 1 ang leader, napili ang hugis Vee, spacing 15 m at height layers 5 m. Naka-tick bilang wingman sa layer 1 at 5 m na mas mataas ang Copter 2; naka-tick pero hindi lumilipad ang Copter 3; hindi naka-tick ang Copter 4. Nasa ibaba ang slider na nagsasabing I-slide para magsimula kasama ang 1 wingman](https://docs.uavmatrix.com/img/mavcraft/fleet-formation.webp)

Para magsimula ng formation:

1. Piliin ang mga sasakyan, dalawa o higit pa, at piliin ang **Formation** sa command bar. O i-right-click ang isang sasakyan at piliin ang **Pamunuan ang formation**.
2. Piliin ang **Leader**. Ang aktibong sasakyan ang unang pinipili.
3. Pumili ng hugis: Vee, Line abreast, Column, Echelon right, Echelon left, Diamond, Box o Circle.
4. Itakda ang **Spacing**, mula 5 hanggang 200 m sa pagitan ng magkatabing puwesto, at ang **Height layers**, mula 0 hanggang 20 m, para walang dalawang wingman na lumilipad sa iisang taas.
5. Lagyan ng tick ang mga wingman. Dapat naka-arm at lumilipad ang wingman, at may posisyon, para makasali. Sinasabi ng sasakyang hindi pa handa kung bakit, gaya ng *Hindi lumilipad*.
6. I-slide para magsimula.

Mula roon, lumilipat sa Guided ang mga wingman at sinusundan ang posisyon at heading ng leader. Ang Lumipad papunta, Misyon, Hold, altitude at bilis na ipinadala sa grupo ay napupunta sa leader, at sumusunod ang mga wingman dito. Ang Bumalik sa launch, Lumapag at mga pagpapalit ng mode ay napupunta sa bawat sasakyan. Umaalis ang isang wingman sa formation kapag nagpalit ng mode nito, o kapag binigyan mo ito ng sarili nitong command. Ang mga eroplano ay lumilipad sa isang puntong nasa unahan ng kanilang puwesto, at bumibilis o bumabagal para manatili roon.

Tinatapos ng **Ihinto** sa formation bar, sa Fleet panel, ang formation, at mananatili sa kinaroroonan nila ang mga wingman hanggang may ipadala kang command. Kapag nawala ang leader o na-disarm ito, hihinto ang bawat wingman.

## Magpadala ng iisang plano sa fleet

Sa Plan view, ang button na **Sa fleet** sa toolbar ay nagpapadala ng iisang plano sa ilang sasakyan, bawat isa sa sarili nitong ruta. Kailangan nito ng dalawa o higit pang sasakyan sa fleet.

![Ang toolbar ng Plan view na may mga tab na Misyon, Fence at Rally, mga button na Basahin at Isulat, ang button na Sa fleet na may icon ng grupo, at bahagyang nakikitang button na Lipad](https://docs.uavmatrix.com/img/mavcraft/fleet-to-fleet.webp)

Bawat sasakyan ay may sariling kopya ng plano. Ikaw ang pumipili kung paano hahatiin ang mga ruta:

- **Magkatabi** ay binibigyan ang bawat sasakyan ng buong plano, inilipat sa gilid mula sa susunod, na may agwat sa pagitan ng mga ruta.
- **Hatiin ang mga lane** ay ibinabahagi ang mga waypoint, kaya ang bawat sasakyan ay lumilipad sa sarili nitong hanay ng survey lane.

Puwede ka ring magtakda ng hakbang ng taas sa pagitan ng mga sasakyan, ang agwat sa pagsisimula sa segundo, at ang layong dapat panatilihin ng mga ruta sa isa’t isa. Bago ipadala ang anuman, sinusuri ng MavCraft ang mga ruta laban sa isa’t isa sa paglipas ng panahon, at nagbababala kung masyadong lumalapit ang dalawang sasakyan kaysa sa layong dapat panatilihin.

## Magdagdag ng drone

![Ang header ng Fleet panel: ang titulong Fleet, bilang na 2 sa 4 ang napili, mga link na I-clear at Piliin lahat, button na + Magdagdag, at ang mga icon na I-minimize at buksan sa sarili nitong window](https://docs.uavmatrix.com/img/mavcraft/fleet-add.webp)

I-click ang **+ Magdagdag** sa header ng Fleet panel para ikonekta ang isa pang sasakyan sa tabi ng mga nakakonekta na. I-enter ang Connect ID, UDP port, TCP address o USB port nito. Ang parehong form ay binubuksan ng **Magdagdag ng sasakyan** sa Mga koneksyon drawer.

Ang mga sasakyang naririnig ng MavCraft sa isang link pero wala sa fleet ay lumalabas sa ilalim ng **May bagong sasakyang nakita**. Ang mga sasakyan lang na idinagdag mo ang tumatanggap ng command. Ang sasakyang nakikibahagi ng system ID sa ibang sasakyan ay hihingi sa iyo ng bagong ID.

## I-minimize at buksan sa hiwalay na window

May dalawang button din ang header ng Fleet panel:

- **I-minimize** ay inililipat ang fleet sa navigation.
- **Buksan ang fleet sa sarili nitong window** ay ipinapakita ang panel sa hiwalay na window. Nananatiling magkasabay ang pagpili at mga setting ng follow sa pagitan ng pangunahing window at ng Fleet window.

Para sa mga in-flight control na kumikilos sa mga napiling sasakyan, tingnan ang [Mga kontrol sa lipad](https://docs.uavmatrix.com/fil/mavcraft/flight-controls/).

Source: https://docs.uavmatrix.com/fil/mavcraft/fleet/
