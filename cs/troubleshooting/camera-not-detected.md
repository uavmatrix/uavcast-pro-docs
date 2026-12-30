# Kamera není rozpoznána

> V UAVcast-Pro se zobrazuje Žádné kamery nejsou k dispozici? Zkontrolujte kabel CSI, rpicam-hello, podporu kamery na Ubuntu a v4l2-ctl u USB kamer.

**Kamera → Nastavení kamery** zobrazuje u **Vyberte kameru** text **Žádné kamery nejsou k dispozici**, kamera, kterou potřebujete, v seznamu chybí, nebo **Logy akcí** hlásí *No camera detected*.

| Co vidíte | Pravděpodobná příčina | Začněte u |
| --- | --- | --- |
| Kamera Raspberry Pi CSI (pásový kabel) chybí | Kabel, konektor nebo softwarový balík pro kameru | [Kontrola 1](https://docs.uavmatrix.com/cs/troubleshooting/camera-not-detected/#check-1) |
| Kamera CSI na Ubuntu | Ubuntu ve výchozím stavu nemá softwarový balík pro kameru Raspberry Pi | [Kontrola 2](https://docs.uavmatrix.com/cs/troubleshooting/camera-not-detected/#check-2) |
| USB kamera chybí | Linux ji nevidí, nebo nejde o zařízení pro záznam videa | [Kontrola 3](https://docs.uavmatrix.com/cs/troubleshooting/camera-not-detected/#check-3) |
| Kamera je v seznamu, ale video se nespustí | Nepodporované rozlišení, nebo kameru drží jiný program | [Kontrola 4](https://docs.uavmatrix.com/cs/troubleshooting/camera-not-detected/#check-4) |

## Kontrola 1: Kamera Raspberry Pi CSI

1. Vypněte Pi. Pásový kabel na obou koncích zasuňte znovu kontakty správným směrem a zavřete západky konektoru. Pi 5 a Pi Zero 2 W potřebují užší 22pinový kabel.

2. Spusťte Pi a zadejte:

   ```bash
   rpicam-hello --list-cameras
   ```

   Na starších obrazech Raspberry Pi OS je příkaz `libcamera-hello --list-cameras`.

3. Pokud kamera v seznamu není, Linux ji nevidí. Zkuste jiný kabel nebo jinou kameru, než začnete cokoli měnit v UAVcast-Pro.

4. Pokud je v seznamu, restartujte kameru na stránce Kamera (**Restartovat**, nebo **Zastavit** a pak **Start**) a znovu otevřete **Vyberte kameru**. Každá kamera CSI se zobrazí jako samostatná položka, například *CSI Camera 0 - imx708 (libcamera)*.

> **Dvě kamery CSI**
>
> Pro dvě kamery potřebuje ovladač kamery více paměti. Od verze v6.2.2 instalátor u nastavení s více kamerami zvýší paměť CMA v `config.txt` sám. Pokud jste druhou kameru přidali později, restartujte zařízení po instalaci.

## Kontrola 2: Kamera CSI na Ubuntu nebo Debianu

UAVcast-Pro používá pro kamery CSI příkaz `rpicam-vid`. Instalátor nainstaluje `rpicam-apps` (nebo `rpicam-apps-core`) na Raspberry Pi OS a Debianu. Na Ubuntu není balík s kamerovým softwarem Raspberry Pi k dispozici a v logu se objeví hláška *CSI camera not available: Ubuntu requires building libcamera from source. USB cameras are supported.*

Pokud potřebujete kameru CSI, použijte 64bitový Raspberry Pi OS. Na Ubuntu použijte USB kameru.

## Kontrola 3: USB kamera

1. Připojte kameru přímo k palubnímu počítači, ne přes hub bez napájení.

2. Spusťte:

   ```bash
   v4l2-ctl --list-devices
   ```

3. Pokud kamera chybí, Linux ji nevidí. Zkontrolujte `lsusb` a zkuste jiný port a kabel.

4. Pokud je v seznamu, restartujte kameru tlačítkem **Restartovat** na stránce Kamera a znovu otevřete **Vyberte kameru**.

Většina webkamer UVC funguje, například Logitech C920 nebo C615. Kamery, které posílají jen formát, jaký enkodér nezvládne, a zařízení, která nejsou určena pro záznam videa (některé capture karty), se v seznamu neobjeví.

## Kontrola 4: Kamera je v seznamu, ale video se nespustí

- Pokud log hlásí *Camera … does not support …x… - streaming at …x… instead*, vyberte v **Rozlišení** rozlišení, které kamera podporuje.
- Zavřete jiné programy, které kameru používají. Otevřít ji může vždy jen jeden program.
- Pokud **Zapnout kameru?** hlásí *Insufficient permissions*, aktualizujte na verzi v6.5.2 nebo novější, ve které je to opraveno.

## Pořád nerozpoznáno?

[Stáhněte logy](https://docs.uavmatrix.com/cs/troubleshooting/collect-logs/) s vybraným **Všechny logy**, přidejte výstup příkazu `rpicam-hello --list-cameras` nebo `v4l2-ctl --list-devices` a vše pošlete na **[support@uavmatrix.com](mailto:support@uavmatrix.com)**.

Související: [Nastavení kamery](https://docs.uavmatrix.com/cs/uavcast-pro/camera/) · [Podporovaný hardware](https://docs.uavmatrix.com/cs/reference/supported-hardware/)

Source: https://docs.uavmatrix.com/cs/troubleshooting/camera-not-detected/
