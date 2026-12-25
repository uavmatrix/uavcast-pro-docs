# Mga kontrol sa lipad

> Gamitin ang Flight controls gadget sa Fly view ng MavCraft GCS para i-pause o ituloy ang isang sasakyan, baguhin ang altitude o bilis nito, ikansela ang landing, at ituloy ang mission na huminto.

Nasa alpha pa ang MavCraft GCS. Asahan ang mga bug, at subukang mabuti ang mga in-flight command bago mo ito pagkatiwalaan.

Ang **Mga kontrol sa lipad** gadget ay maliit na hanay ng mga in-flight button sa Fly view. Kumikilos ito sa mga sasakyang napili mo sa [Fleet](https://docs.uavmatrix.com/fil/mavcraft/fleet/) panel, o sa aktibong sasakyan kapag walang napili.

## Ang gadget na Mga kontrol sa lipad

![Ang hanay ng Mga kontrol sa lipad: button na Pause na kulay kahel, button ng altitude na nagpapakitang 42 m na may pataas-pababang arrow, at button ng bilis na nagpapakitang 6.5 m/s na may gauge. May madilim at bilugang background ang hanay](https://docs.uavmatrix.com/img/mavcraft/flight-controls-row.webp)

Ang hanay ay isang gadget sa Fly view. Nasa kanang itaas ito, sa kaliwa lang ng **+ Gadget**, at nagsisimula ang Fly view na kasama ito nang isang beses. Ipinapakita ng mga button nito ang live na halaga: ang altitude at bilis ng sasakyang kinokontrol mo.

- Tanggalin ito gaya ng alinmang gadget. Para maibalik, piliin ang **Gadget**, saka ang **Mga kontrol sa lipad**. Isang hanay lang ang bawat Fly view.
- Ilipat, i-style o i-lock ito gaya ng alinmang gadget. Kinukuha ng hanay ang lapad nito mula sa mga button, at hindi ito mababago ang laki.
- I-right-click ang hanay at piliin ang **I-edit ang mga kontrol sa lipad** para magdagdag, mag-alis o mag-drag ng mga button. Puwede ka ring magdagdag ng sarili mong action button, na pinipindot gamit ang parehong kumpirmasyon gaya ng control panel.
- May sariling listahan ang bawat uri ng sasakyan: copter, eroplano, VTOL na eroplano, rover at bangka, sub, at iba pang sasakyan. Ibinabalik ng **I-reset para sa ...** ang isang listahan sa default.

Ipinapakita ng hanay ang mga built-in na kontrol sa ibaba. Lumalabas ang isang kontrol lang kapag kayang gamitin ito ng mga napiling sasakyan.

| Kontrol | Lumalabas kapag | Gumagana kapag |
| --- | --- | --- |
| Pause, saka Continue | May Hold mode ang sasakyan | Pause: naka-arm ito at hindi naka-pause. Continue: naka-pause ito |
| Altitude | Kayang baguhin ng sasakyan ang altitude | Naka-arm ito at lumilipad |
| Speed | Kayang baguhin ng sasakyan ang bilis | Naka-arm ito |
| Radius | Eroplano ang sasakyan | Palagi |
| Ikansela ang landing | Lumalapag ang aktibong sasakyan sa isang landing ng mission | Palagi |

## Pause at Continue

![Ang hanay ng Mga kontrol sa lipad habang naka-pause ang sasakyan: naging kahel na Continue na button na may play icon ang Pause, sinundan ng button ng altitude na 42 m at button ng bilis na 6.5 m/s](https://docs.uavmatrix.com/img/mavcraft/flight-controls-paused.webp)

Ang **Pause** ay humihinto sa mga napiling sasakyan kung nasaan sila. Sa mission, ang **Continue** ang nagpapatuloy dito. Habang naka-pause ang sasakyan, nagiging **Continue** ang Pause button nito, at mananatili itong naka-highlight.

Kapag kayang huminto sa lugar ang flight mode ng sasakyan, pinananatili ito ng Pause sa mode na iyon. Sa ibang mode, inililipat ng Pause ang sasakyan sa Hold mode nito. Humihingi ang Continue ng preview at slide, gaya ng iba pang command na nagpapadala sa sasakyan.

Humihingi ng pangalawang click ang Pause bilang default. Maaari mo itong baguhin sa **I-edit ang mga kontrol sa lipad**.

## Baguhin ang altitude

![Ang panel ng Baguhin ang altitude: readout na Ngayon 42 m, minus na button, field na may 42 at unit na m, plus na button, ang linyang Sa itaas ng home, at kahel na button na nagsasabing Pumunta sa 42 m](https://docs.uavmatrix.com/img/mavcraft/flight-controls-altitude.webp)

I-click ang altitude button para buksan ang **Baguhin ang altitude**. Ipinapakita ng panel ang kasalukuyang altitude bilang **Ngayon**, at ang target sa itaas ng home sa unit na ginagamit mo. Itakda ito gamit ang **−** at **+** na button o i-type ito, saka pindutin ang **Pumunta sa** para sa bagong taas. Kapag kapareho ng kasalukuyang altitude ang target, sinasabi ito ng panel at naka-off ang button.

Kapag ilang sasakyan ang napili, nagsisimula ang panel sa pinakamataas. Dumadaan ang command sa parehong preview ng ibang fleet command, kaya masusuri mo ang bawat sasakyan bago mag-slide para magpadala.

Puwede ring itakda ang altitude na tataas o bababa ng nakapirming halaga sa bawat click, sa halip na buksan ang panel. Piliin ang **Mga hakbang** para dito sa **I-edit ang mga kontrol sa lipad**.

## Baguhin ang bilis

![Ang panel ng Ground speed: readout na Ngayon 6.5 m/s, minus na button, field na may 7 at unit na m/s, plus na button, at kahel na button na nagsasabing Itakda ang 7 m/s](https://docs.uavmatrix.com/img/mavcraft/flight-controls-speed.webp)

I-click ang speed button para buksan ang speed panel. Pinamagatang **Ground speed** ito para sa karamihan ng sasakyan, o **Airspeed** para sa mga eroplano, at ipinapakita ang kasalukuyang halaga bilang **Ngayon**. Itakda ang target gamit ang **−** at **+**, o i-type ito, saka pindutin ang **Itakda** sa bagong bilis.

Tinatanggap lang ang pagbabago ng bilis sa Auto o Guided. Sa ibang mode, nagbababala ang preview na *Hindi tatanggapin sa ...*, kaya baguhin muna ang mode.

## Radius (mga eroplano)

Lumalabas ang **Radius** button para sa mga eroplano lang. Itinatakda nito ang radius ng bilog na nilalampasan ng mga eroplano kapag nag-loiter sila, sa Loiter, Guided, Return at mga loiter sa mission. Itakda ito bago mag-takeoff din.

## Orbit dito

**Orbit dito** ay wala sa hanay. I-right-click ang isang punto sa mapa at piliin ang **Orbit dito…**. May card na humihingi ng radius, direksyon, bilis at altitude, at may bilog sa mapa na nagpapakita ng orbit, na puwede mong i-drag para baguhin ang laki nito.

Tanging mga sasakyang kayang umikot sa isang punto ang nag-aalok nito. Para sa copter, gumagalaw pa rin pataas at pababa ang throttle stick sa circle mode, kaya panatilihin itong nasa gitna habang umiikot ang sasakyan. Sinasabi ng preview kapag lumilipad muna sa gitna sa Guided ang sasakyan bago lumabas sa bilog.

## Ikansela ang landing

Lumalabas ang **Ikansela ang landing** lang habang lumilipad ang aktibong sasakyan sa bahagi ng landing ng isang mission. Ito ay go-around: umaakyat ang sasakyan sa abort altitude ng landing at lumilipad ulit sa landing. Humihingi ito ng pangalawang click bilang default.

Ipinapakita ang button para lang sa mga sasakyang kayang mag-go-around, gaya ng ArduPlane at QuadPlane.

## Ituloy ang mission

Ang **Ituloy ang mission** ay card sa Fly view. Lumalabas ito pagkatapos huminto ang isang mission, halimbawa pagkatapos ng Return, Land, o disarm, at sinusubaybayan nito kung saan huminto ang sasakyan:

- Habang naka-arm pa ang sasakyan, nag-aalok ang card ng **Ituloy ang mission sa WP** at numero ng waypoint.
- Kapag na-disarm na ang sasakyan, pipiliin mo ang **Ituloy mula sa** na waypoint gamit ang stepper. Maaari ring ipakita ng card ang **I-upload ang mission mula sa WP** at sabihing *I-arm ang sasakyan, saka simulan ang mission*.
- Kapag nakalapag na ang sasakyan pagkatapos ng huling waypoint, sinasabi ng card na *Nakalapag pagkatapos ng huling waypoint* at tinatanong kung aalisin ang mission sa sasakyan. Ang **Panatilihin** ay hinahayaan itong nandoon.

Nilalaktawan ng pagpapatuloy ang mga waypoint na nalipad na at pinapanatili ang mga setting ng takeoff, bilis at camera ng plano.

Source: https://docs.uavmatrix.com/fil/mavcraft/flight-controls/
