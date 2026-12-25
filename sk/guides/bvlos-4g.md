# Lietanie mimo vizuálneho dosahu cez 4G

> Lietanie dronom cez 4G/LTE s UAVcast-Pro, mobilným modemom a VPN služby Fleet Manager, s telemetriou a živým videom v QGroundControl alebo Mission Planner.

Tento návod vás prevedie od skúšobnej lavice až po let cez mobilnú sieť: telemetria a živé video v QGroundControl alebo Mission Planner, kdekoľvek majú obe strany mobilné pokrytie. Používa VPN, ktorú poskytuje [Fleet Manager](https://docs.uavmatrix.com/sk/fleet-manager/) a ktorá je súčasťou vašej licencie UAVcast-Pro. Obe strany tak nepotrebujú verejnú IP adresu ani presmerovanie portov.

**Čas:** asi hodinu. **Potrebujete:**

- Palubný počítač (Raspberry Pi 4 alebo 5, prípadne iná [podporovaná doska](https://docs.uavmatrix.com/sk/reference/supported-hardware/)) s nainštalovaným UAVcast-Pro ([inštalácia](https://docs.uavmatrix.com/sk/get-started/installation/)) a [aktivovanou licenciou](https://docs.uavmatrix.com/sk/get-started/license-activation/).
- Riadiacu jednotku letu s MAVLink (ArduPilot alebo PX4), USB dátový kábel alebo zapojenie portu TELEM.
- USB modem 4G/LTE a dátovú SIM kartu. PIN kód SIM karty najprv vypnite v telefóne, ušetríte si tým problémy.
- Kameru, ak chcete video.
- Notebook s QGroundControl alebo Mission Planner a [klienta Tailscale](https://tailscale.com/download).
- [Organizáciu v službe Fleet Manager](https://docs.uavmatrix.com/sk/fleet-manager/set-up-organization/), v ktorej ste vlastník alebo správca.

> **Pravidlá pre lety mimo priamej viditeľnosti**
>
> Lietanie mimo priamej viditeľnosti pilota (BVLOS) vo väčšine krajín vyžaduje povolenie. UAVcast-Pro vám zabezpečí spojenie; schválenie prevádzky, posúdenie rizík a failsafe zodpovedáte vy.

## Ako to funguje spolu

```text
Riadiaca jednotka letu ──USB/UART── UAVcast-Pro ──4G──► internet ──► notebook
                                    │                               │
                                    └──── Fleet Manager VPN ────────┘
                  telemetria a video na portoch priradenia streamu
```

Dron posiela MAVLink a video H.264 na VPN adresu vášho notebooku. VPN sprístupní notebook cez 4G tak, akoby boli oba na rovnakej lokálnej sieti.

> **Radšej používate vlastnú VPN?**
>
> Namiesto služby Fleet Manager môžete použiť vlastnú sieť ZeroTier alebo tailnet Tailscale: pozrite si [VPN](https://docs.uavmatrix.com/sk/uavcast-pro/connectivity/vpn/) a [Vzdialený prístup cez Tailscale](https://docs.uavmatrix.com/sk/guides/remote-access-tailscale/). Kroky 1, 2 a 7 až 9 nižšie zostávajú rovnaké.

## 1. Pripojte riadiacu jednotku letu

1. Pripojte riadiacu jednotku letu k palubnému počítaču cez USB, alebo zapojte port TELEM (TX→RX, RX→TX, GND→GND) a na tomto porte zapnite MAVLink (`SERIALx_PROTOCOL = 2` pri ArduPilot, `MAV_x_CONFIG` pri PX4).
2. V UAVcast-Pro otvorte **Riadiaca jednotka letu → Pripojenie**. V časti **Typ spojenia** vyberte **USB** alebo **UART / Serial** a nechajte **Port** a **Prenosová rýchlosť** na **Automaticky**.
3. Počkajte na stav **Pripojené** a na vozidlo v poli **Vozidlo**. Ak zostane stav **Žiadny heartbeat**, pozrite si [Žiadny heartbeat MAVLink](https://docs.uavmatrix.com/sk/troubleshooting/no-mavlink-heartbeat/).

## 2. Nastavte modem

1. Zapojte modem a otvorte **Modem**.
2. Nastavte **Zapnúť mobilný modem?** na **Áno** a vyberte **Typ modemu**: **HiLink** pri modemoch, ktoré pracujú ako USB sieťový adaptér (napríklad Huawei E3372h), **Tradičný (PPP)** pri všetkých ostatných.
3. Pri tradičnom modeme (PPP) nechajte **Názov prístupového bodu (APN, voliteľné)** prázdny. UAVcast-Pro nájde APN pre vašu SIM kartu a zapamätá si ho.
4. V časti **Informácie o modeme** počkajte, kým sa zobrazí mobilný operátor a adresa IPv4.
5. Prejdite na **Siete** a vyberte **Priorita modemu (vonkajší režim)**, aby prevádzka odchádzala cez modem, aj keď je nablízku Wi-Fi.

Podrobnosti: [Mobilný modem](https://docs.uavmatrix.com/sk/uavcast-pro/connectivity/cellular-modem/). Ak sa modem pripojí, ale nič sa nenačíta: [Modem pripojený, bez internetu](https://docs.uavmatrix.com/sk/troubleshooting/modem-no-internet/).

## 3. Zapnite VPN vo Fleet Manager

Vo Fleet Manager otvorte **Sieť**. Ak sa zobrazí **Zapnúť sieť VPN**, kliknite na ňu. Vytvorí sa tak súkromná sieť vašej organizácie. Pozrite si [Sieť a VPN](https://docs.uavmatrix.com/sk/fleet-manager/network/).

## 4. Spárujte dron a pripojte ho do VPN

1. V UAVcast-Pro prejdite na **Správa → Správa flotily** a vyberte **Pripojiť k Fleet Manager**. Poznačte si osemmiestny kód.
2. Vo Fleet Manager prejdite na **Flotila → Spárovať zariadenie**, zadajte kód a potvrďte zariadenie.
3. V kroku **Pripojenie VPN** nechajte označené **Zapnúť VPN pre toto UAV** a vyberte **Dokončiť párovanie**.
4. Dron sa zobrazí v časti **Sieť → Pripojené zariadenia** s typom **UAV** a adresou `100.x.y.z`.

Celý postup: [Pridanie prvého dronu do Fleet Manager](https://docs.uavmatrix.com/sk/fleet-manager/pair-uav/).

## 5. Pripojte notebook do VPN

1. Nainštalujte Tailscale do notebooku. Účet Tailscale nepotrebujete: Fleet Manager prevádzkuje vlastný VPN server.
2. Vo Fleet Manager v časti **Sieť → Zariadenia** skopírujte **Príkaz na pripojenie GCS** v časti **Pripojiť zariadenie** a spustite ho v notebooku ako správca (`sudo` na macOS a Linuxe).
3. Notebook sa zobrazí v časti **Pripojené zariadenia**. V stĺpci **Typ** vyberte **Nastaviť**, zvoľte **Riadiaca pozemná stanica (GCS)** a vyberte **Dokončiť nastavenie**.
4. Otestujte z notebooku príkazom `ping <drone VPN IP>`. Potom otvoríte webové rozhranie dronu na adrese `http://<drone VPN IP>/`.

Podrobnosti a snímky obrazovky: [Pripojenie pozemnej stanice](https://docs.uavmatrix.com/sk/fleet-manager/connect-gcs/).

## 6. Pošlite telemetriu a video do notebooku

1. Vo Fleet Manager prejdite na **Sieť → Priradenia streamov** a vyberte **Pridať priradenie**.
2. Vyberte dron a notebook a potom vyberte **Vytvoriť priradenie**. Fleet Manager pošle cieľ na dron; na jeho stránke **Pozemné stanice** sa zobrazí s ikonou cloudu.
3. Porty videa a telemetrie si pozrite v stĺpci **Porty** priradenia. Pre prvý dron v notebooku sú to predvolené hodnoty `5600` a `14550`.
4. V notebooku povoľte v firewalle prichádzajúce UDP na týchto portoch (príkazy nájdete v [Žiadne video, kontrola 3](https://docs.uavmatrix.com/sk/troubleshooting/no-video-in-gcs/#check-3)).

## 7. Spustite kameru

1. Otvorte **Kamera → Nastavenia kamery**, nastavte **Zapnúť kameru?** na **Áno** a v **Vybrať kameru** vyberte kameru.
2. Pri LTE začnite s **Rozlíšenie** 1280×720, **Vyberte FPS** 15–20 a **Bitová rýchlosť:** okolo 1000–1500 kbps.
3. Nastavenia sa ukladajú hneď, ako ich meníte. Ak kamera ešte nebeží, stlačte **Spustiť**.

## 8. Otvorte pozemnú stanicu

- **QGroundControl** sa pripojí na UDP 14550 sám. Pre video v nastaveniach videa nastavte **Zdroj** na **UDP h.264 Video Stream** a zadajte video port z priradenia.
- **Mission Planner**: vyberte **UDP**, stlačte **Connect** a zadajte telemetrický port z priradenia. Video nastavíte zdrojom GStreamer podľa stránky [Mission Planner](https://docs.uavmatrix.com/sk/uavcast-pro/ground-stations/mission-planner/).

## 9. Otestujte 4G pred letom

1. Vypnite Wi-Fi na palubnom počítači, alebo dron odneste mimo jeho dosahu, aby jedinou cestou bol modem.
2. Skontrolujte dashboard: **Mobilné dáta** pripojené, **VPN** pripojená, **Pozemná stanica** v stave *Odosiela sa*, **Video** beží.
3. Sledujte spojenie 10 minút na zemi, ideálne na mieste vzletu. Hľadajte zamrznutie videa a výpadky telemetrie.
4. V **Riadiaca jednotka letu → Pripojenie** skontrolujte **Informácie o failsafe GCS**. Ak sa zobrazí **Upozornenie – failsafe je vypnutý**, zapnite GCS failsafe na riadiacej jednotke letu (ArduPilot: `FS_GCS_ENABL` pri Plane, `FS_GCS_ENABLE` pri Copter; PX4: `NAV_DLL_ACT`) a vyberte akciu, ktorú má vykonať, aby dron pri strate spojenia konal sám.

> **Nahrávajte každý let**
>
> Zapnite **Nahrávať automaticky pri armovaní** v časti **Kamera → Nahrávky → Nastavenia**. Získate video a telemetrický záznam každého letu na neskoršie rozbory: [Nahrávanie letov a ich rozbor](https://docs.uavmatrix.com/sk/guides/recording-flight-review/).

> **UAVnet sa vyraďuje**
>
> UAVnet, hostovaný ZeroTier riadiaci server spoločnosti UAVmatrix, sa ukončuje v prospech služby Fleet Manager. Ak vaše drony dnes používajú sieť UAVnet, presuňte ich do VPN služby Fleet Manager podľa postupu vyššie.

## Ďalšie kroky

- [Posielanie do viacerých pozemných staníc](https://docs.uavmatrix.com/sk/guides/multiple-ground-stations/)
- [Pridanie korekcií RTK z NTRIP castera](https://docs.uavmatrix.com/sk/guides/rtk-ntrip-caster/)
- Spravujete viac dronov? [Zavedenie flotily do Fleet Manager](https://docs.uavmatrix.com/sk/guides/fleet-onboarding/)

Source: https://docs.uavmatrix.com/sk/guides/bvlos-4g/
