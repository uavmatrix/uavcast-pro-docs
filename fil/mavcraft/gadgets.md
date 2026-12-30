# Mga gadget

> Magdagdag ng gadget sa Fly view ng MavCraft GCS, gumamit ng Quick values, baguhin ang itsura ng gadget, at gumawa ng control panel na may sarili mong action button.

Ang mga gadget ay mga instrumentong inilalagay mo sa Fly view: dial, numero, bar, graph, set ng Quick values, o control panel na may sarili mong button. Puwede mong ilipat, baguhin ang laki, i-lock at ilabas sa sarili nitong window ang anumang gadget.

## Magdagdag ng gadget

![Ang menu ng Gadget: mga handang panel gaya ng Control panel at Baterya, Mga naka-save na panel at Mga cockpit, listahan ng Iminumungkahi na mga value kasama ang uri nila, at ang Custom form na may mga uring Dial, Number, Bar at Graph](https://docs.uavmatrix.com/img/mavcraft/gadget-add.webp)

1. I-click ang **Gadget** sa kanang itaas ng Fly view.

2. Pumili mula sa menu:

   - **Control panel**, **Mga kontrol sa lipad**, **Kontrol ng payload**, **Proximity** at **Baterya** ay mga handang panel.
   - **Mga naka-save na panel** at **Mga cockpit** ay naglalaman ng mga panel at board na na-save mo na dati.
   - **Iminumungkahi** ay naglilista ng mga karaniwang value, gaya ng Airspeed, Ground speed, Altitude, Climb rate at Boltahe ng baterya. Piliin ang isa para idagdag ito.
   - **Custom** ay nagdadagdag ng anumang value. Hanapin ito, gaya ng `servo3` o `ekf vel`, saka piliin ang uri: **Dial**, **Number**, **Bar** o **Graph**, at pindutin ang **Idagdag ang gadget**.

I-right-click ang gadget para buksan ang menu nito:

- **I-edit…** ay nagbabago kung ano ang ipinapakita nito, ang range nito at ang antas ng babala nito.
- **Estilo** at **Itsura…** ay nagbabago ng itsura nito (tingnan sa ibaba).
- **Kopyahin**, **I-lock ang posisyon**, **Buksan sa sarili nitong window** at **Alisin**.

I-drag ang gadget para ilipat ito. Hindi mailipat ang naka-lock na gadget hangga’t hindi mo ito ina-unlock.

## Quick values

Ang **Quick values** ay maliit na listahan ng mga value, isa bawat row, na ikaw mismo ang pumipili. Gamitin ito para subaybayan ang ilang numerong pinakamahalaga sa iyo.

- Magdagdag ng value gamit ang **Magdagdag ng value…**, o lagyan ng bituin ang isa sa **Status** drawer. Kapag nilagyan mo ng bituin ang value sa Status, lumilitaw ito dito.
- Mag-alis ng value gamit ang **Alisin ang value**, at alisin ang buong gadget gamit ang **Alisin ang gadget**.
- Ang walang laman na gadget ay nagsasabing *Magdagdag ng value, o lagyan ng bituin ang isa sa Status drawer*.

## Itsura

I-right-click ang gadget at piliin ang **Itsura…** para baguhin ang hitsura nito. May mga setting ang panel na ito:

![Ang Itsura panel para sa dial gadget, na may mga setting na Background, Teksto, Kulay at Scale, at mga button na I-reset at Ilapat sa lahat ng gadget sa ibaba](https://docs.uavmatrix.com/img/mavcraft/gadget-appearance.webp)

- **Background:** opacity, blur, border at anino.
- **Teksto:** ipakita ang pangalan, text outline, liwanag ng pangalan, liwanag ng value at laki ng value.
- **Kulay:** ang accent na kulay, mula sa sampung kulay sa panel (kahel ang kulay ng tema).
- **Scale:** ipakita ang mga numero ng scale, liwanag at laki ng axis text, at ang track.

I-click ang **I-reset** para bumalik sa karaniwang itsura. I-click ang **Ilapat sa lahat ng gadget** para makuha ng bawat gadget, pati ang mga bago, ang itsurang ito.

## Control panel

![Ang control panel gadget na may default na mga button: Bumalik sa launch, Lumapag, Hold, Simulan ang mission, I-arm at I-disarm](https://docs.uavmatrix.com/img/mavcraft/gadget-control-panel.webp)

Ang control panel ay grupo ng mga button na nagpapadala ng command sa sasakyan. Gamitin ito para sa mga aksyong paulit-ulit mong ginagawa: bumalik, lumapag, hold, simulan ang mission, i-arm, magpalit ng mode, o magtakda ng output.

### Magdagdag at mag-edit ng button

I-right-click ang panel at piliin ang **Magdagdag ng button**. I-right-click ang button para i-edit, kopyahin, ilipat o alisin ito. Bawat button ay may:

- **Aksyon:** bumalik, lumapag, hold, simulan ang mission, takeoff, i-arm, i-disarm, flight mode, set servo, relay, aux function, kumuha ng larawan o baguhin ang bilis.
- **Label, icon at kulay**, at pamagat para sa panel.
- **Kumpirmasyon:** kung paano humihingi ng kumpirmasyon ang button bago magpadala. Pumili ng **Agad**, **I-click nang dalawang beses** (i-click, saka i-click ulit sa loob ng 3 segundo), **Hold** (pindutin at hawakan hanggang mapuno ang button) o **I-slide** (i-slide para magpadala).

May ilang aksyong laging nangangailangan ng kumpirmasyon. Habang naka-arm ang sasakyan, puwedeng humingi pa ng higit ang isang button.

Ipinapakita ng bawat button kung bakit ito naka-off kapag hindi ito magamit, gaya ng *Walang nakakonektang sasakyan*, *Hindi naka-arm ang sasakyan*, o *Walang ganoong command ang sasakyang ito*.

### Mga button at pagpapalit ng sasakyan

Nakaayos ang button para sa sasakyang pinaggawaan nito. Kapag pumili ka ng ibang uri ng sasakyan, ipapakita ng button ang **Itakda para sa ..., hindi ang ...** at maghihintay. I-click ito para i-remap, suriin ang mga setting, saka pindutin ang **Tapos** para magamit ito sa sasakyang ito.

Ang mga panel na ginawa mo ay nakatago sa ilalim ng **Mga naka-save na panel**, kaya maidadagdag mo ulit ang mga ito pagkatapos mo silang isara.

## Mga kontrol sa lipad

Ang **Mga kontrol sa lipad** ay handang panel na may karaniwang flight button: Pause, Altitude, Speed, at sarili mong mga button. Magandang simula ito bago ka gumawa ng sarili mong control panel.

Source: https://docs.uavmatrix.com/fil/mavcraft/gadgets/
