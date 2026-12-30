# Lietanie mimo vizuálneho dosahu cez 4G

> Lietanie dronom cez 4G/LTE s UAVcast-Pro, mobilným modemom a vlastnou VPN Tailscale alebo ZeroTier, s telemetriou a živým videom v QGroundControl alebo Mission Planner.

Tento návod vás prevedie od skúšobného stola až po let cez mobilnú sieť: telemetria a živé video v QGroundControl alebo Mission Planner, kdekoľvek majú obe strany mobilné pokrytie. Cez 4G nemá dron verejnú adresu, ku ktorej sa dostane váš notebook, preto sa dron aj notebook pripoja k tej istej VPN — k vlastnej sieti tailnet Tailscale alebo ZeroTier — a žiadna strana nepotrebuje verejnú IP adresu ani presmerovanie portov.

[Fleet Manager](https://docs.uavmatrix.com/sk/fleet-manager/) zobrazuje a ovláda dron bez akejkoľvek VPN; tento návod je pre prípad, keď chcete mať k tomu aj vlastnú pozemnú stanicu.

**Čas:** asi hodinu. **Potrebujete:**

- Palubný počítač (Raspberry Pi 4 alebo 5, alebo iná [podporovaná doska](https://docs.uavmatrix.com/sk/reference/supported-hardware/)) s nainštalovaným UAVcast-Pro ([inštalácia](https://docs.uavmatrix.com/sk/get-started/installation/)) a [aktivovanou licenciou](https://docs.uavmatrix.com/sk/get-started/license-activation/).
- Riadiacu jednotku letu s MAVLink (ArduPilot alebo PX4), USB dátový kábel alebo zapojenie portu TELEM.
- USB modem 4G/LTE a dátovú SIM kartu. PIN kód SIM karty najprv vypnite v telefóne, ušetríte si tým problémy.
- Kameru, ak chcete video.
- Notebook s QGroundControl alebo Mission Planner a [klienta Tailscale](https://tailscale.com/download) alebo ZeroTier.
- Vlastnú sieť tailnet Tailscale alebo sieť ZeroTier, s účtom, v ktorom sa môžete prihlásiť na zariadenia.

> **Pravidlá pre lety mimo priamej viditeľnosti**
>
> Lietanie mimo priamej viditeľnosti pilota (BVLOS) vo väčšine krajín vyžaduje povolenie. UAVcast-Pro vám zabezpečí spojenie; schválenie prevádzky, posúdenie rizík a failsafe zodpovedáte vy.

## Ako to funguje spolu

```text
Flight controller ──USB/UART── UAVcast-Pro ──4G──► internet ──► laptop
                                    │                               │
                                    └──── your VPN (Tailscale/ZeroTier) ────┘
                           telemetry and video to the laptop's VPN address
```

Dron posiela MAVLink a video H.264 na VPN adresu vášho notebooku. VPN sprístupní notebook cez 4G, ako keby boli oba na rovnakej lokálnej sieti.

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

## 3. Pripojte dron do VPN

1. V UAVcast-Pro otvorte nastavenia **Virtuálna privátna sieť** a nastavte **Zapnúť VPN** na **Áno**.
2. Vyberte **Tailscale** alebo **ZeroTier** a prihláste dron: pri Tailscale použite **Webové prihlásenie → Vygenerovať prihlasovací odkaz** alebo **Autentifikačný kľúč**; pri ZeroTier zadajte svoje **ID siete** a autorizujte dron vo svojom radiči ZeroTier.
3. Počkajte, kým sa v **Informácie o VPN** zobrazí **Pripojené** s adresou `100.x.y.z` (Tailscale) alebo `10.x` (ZeroTier).

Podrobnosti: [Dosiahnite dron cez 4G pomocou VPN](https://docs.uavmatrix.com/sk/uavcast-pro/connectivity/vpn/) a [Vzdialený prístup cez Tailscale](https://docs.uavmatrix.com/sk/guides/remote-access-tailscale/).

## 4. Pripojte notebook do rovnakej VPN

1. Nainštalujte klienta Tailscale alebo ZeroTier do notebooku a pripojte sa do rovnakej siete tailnet alebo siete.
2. Zapíšte si VPN adresu notebooku: `tailscale ip` (alebo aplikácia Tailscale), prípadne adresu adaptéra ZeroTier.
3. Test: z notebooku spustite `ping <drone VPN IP>`. Potom môžete otvoriť webové rozhranie dronu na `http://<drone VPN IP>/`.

## 5. Pošlite telemetriu a video do notebooku

1. V UAVcast-Pro otvorte **Ground Control Stations** a stlačte **Pridať cieľ**.
2. Do poľa **Cieľová IP adresa alebo hostiteľ** zadajte VPN adresu notebooku, nie jeho adresu Wi-Fi.
3. Nastavte port telemetrie a port videa. Predvolené hodnoty sú `14550` a `5600`. Zapnite prepínače **Zapnúť telemetriu** a **Zapnúť video**.
4. V notebooku povoľte v firewalle prichádzajúce UDP na týchto portoch (príkazy nájdete v [Žiadne video, kontrola 3](https://docs.uavmatrix.com/sk/troubleshooting/no-video-in-gcs/#check-3)).

## 6. Spustite kameru

1. Otvorte **Kamera → Nastavenia kamery**, nastavte **Zapnúť kameru?** na **Áno** a v **Vybrať kameru** vyberte kameru.
2. Pri LTE začnite s **Rozlíšenie** 1280×720, **Vyberte FPS** 15–20 a **Bitová rýchlosť:** okolo 1000–1500 kbps.
3. Nastavenia sa ukladajú hneď, ako ich meníte. Ak kamera ešte nebeží, stlačte **Spustiť**.

## 7. Otvorte pozemnú stanicu

- **QGroundControl** sa pripojí na UDP 14550 sám. Pre video v nastaveniach videa nastavte **Zdroj** na **UDP h.264 Video Stream** a zadajte video port z cieľa.
- **Mission Planner**: vyberte **UDP**, stlačte **Connect** a zadajte telemetrický port z cieľa. Video nastavíte zdrojom GStreamer podľa stránky [Mission Planner](https://docs.uavmatrix.com/sk/uavcast-pro/ground-stations/mission-planner/).

## 8. Otestujte 4G pred letom

1. Vypnite Wi-Fi na palubnom počítači, alebo dron odneste mimo jeho dosahu, aby jedinou cestou bol modem.
2. Skontrolujte nástenku: **Mobilné dáta** pripojené, **VPN** pripojená, **Pozemná stanica** v stave *Odosiela sa*, **Video** beží.
3. Sledujte spojenie 10 minút na zemi, ideálne na mieste vzletu. Hľadajte zamrznutie videa a výpadky telemetrie.
4. V **Riadiaca jednotka letu → Pripojenie** skontrolujte **Informácie o failsafe GCS**. Ak sa zobrazí **Upozornenie – failsafe je vypnutý**, zapnite GCS failsafe na riadiacej jednotke letu (ArduPilot: `FS_GCS_ENABL` pri Plane, `FS_GCS_ENABLE` pri Copter; PX4: `NAV_DLL_ACT`) a vyberte akciu, ktorú má vykonať, aby dron pri strate spojenia konal sám.

> **Nahrávajte každý let**
>
> Zapnite **Nahrávať automaticky pri armovaní** v časti **Kamera → Nahrávky → Nastavenia**. Získate video a telemetrický záznam každého letu na neskoršie rozbory: [Nahrávanie letov a ich rozbor](https://docs.uavmatrix.com/sk/guides/recording-flight-review/).

> **UAVnet sa vyraďuje**
>
> UAVnet, hostovaný ZeroTier riadiaci server spoločnosti UAVmatrix, sa ukončuje. Ak vaše drony dnes používajú sieť UAVnet, presuňte ich na vlastnú sieť Tailscale alebo ZeroTier podľa postupu vyššie.

## Ďalšie kroky

- [Posielanie do viacerých pozemných staníc](https://docs.uavmatrix.com/sk/guides/multiple-ground-stations/)
- [Pridanie korekcií RTK z NTRIP castera](https://docs.uavmatrix.com/sk/guides/rtk-ntrip-caster/)
- Spravujete viac dronov? [Zavedenie flotily do Fleet Manager](https://docs.uavmatrix.com/sk/guides/fleet-onboarding/)

Source: https://docs.uavmatrix.com/sk/guides/bvlos-4g/
