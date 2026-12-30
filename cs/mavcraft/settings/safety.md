# Bezpečnost

> Nastavte v MavCraft GCS, co vaše vozidlo ArduPilot nebo PX4 udělá při nízké baterii, ztrátě rádia nebo pozemní stanice, a také návratovou výšku, rychlost přistání a geofence.

Karta **Bezpečnost** na pravém okraji nastavuje, co vozidlo udělá samo, když se něco pokazí. Tato nastavení jsou parametry na vozidle, takže fungují i tehdy, když je MavCraft zavřený.

Hodnota se odešle vozidlu, když ji změníte. Vidíte jen sekce a nastavení, která vaše vozidlo má. Obrázky zde ukazují kopter ArduPilot. **Zobrazit všechny parametry** otevře úplný seznam v Parametrech.

> **Než tomu budete věřit, vyzkoušejte to**
>
> Po změně to zkontrolujte na zemi s vrtulemi sundanými, nebo to nejdřív vyzkoušejte v [simulátoru](https://docs.uavmatrix.com/cs/mavcraft/simulator/).

## Baterie

![Sekce Baterie: nízké napětí 14 V s akcí RTL, kritické napětí 13,2 V s akcí Přistát, nízká kapacita vypnuta a kapacita 5200 mAh](https://docs.uavmatrix.com/cs/img/mavcraft/settings/safety-battery.webp)

Jsou dvě úrovně. **Nízká** by měla zanechat dost energie, aby se vozidlo doletělo domů. **Kritická** je poslední šance přistát.

- **Nízké napětí** a **Akce při nízké úrovni:** obvykle **RTL**.
- **Kritické napětí** a **Kritická akce:** obvykle **Přistát**.
- **Nízká kapacita:** počítá se také jako nízká, když zbývá méně mAh, než je tato hodnota. 0 to vypne.
- **Kapacita:** velikost baterie v mAh.

Častým začátkem pro LiPo je 3,5 V na článek pro nízkou a 3,3 V pro kritickou úroveň. Pro 4 články to je 14,0 V a 13,2 V. Zkontrolujte datový list vaší baterie.

Na PX4 jsou úrovně v procentech: **Nízká**, **Kritická** a **Práh nouze**.

## Rádio

![Sekce Rádio: Akce při ztrátě rádia RTL a PWM rádia 975 µs](https://docs.uavmatrix.com/cs/img/mavcraft/settings/safety-radio.webp)

Co vozidlo udělá, když se ztratí signál vysílačky.

- **Akce při ztrátě rádia:** obvykle **RTL**.
- **PWM rádia:** signál se počítá jako ztracený, když plyn klesne pod tuto hodnotu. Nastavte ji alespoň o 10 µs pod nejnižší polohu plynu a nad hodnotu, kterou přijímač posílá, když ztratil vysílačku.

Na PX4 je **Časový limit ztráty rádia** doba, po kterou musí být signál pryč.

## Spojení s GCS

![Sekce Spojení s GCS: Akce při ztrátě GCS RTL a Časový limit GCS 5 sekund](https://docs.uavmatrix.com/cs/img/mavcraft/settings/safety-gcs.webp)

Co vozidlo udělá, když už neslyší MavCraft.

- **Akce při ztrátě GCS:** co dělat. Zapněte to, když létáte bez vysílačky, například přes 4G.
- **Časový limit GCS:** kolik sekund čekat. Mobilní síť může mít krátké výpadky, proto 5 sekund nebo víc zabrání falešným poplachům.

> **poznámka**
>
> Když je to zapnuté, zavření MavCraftu nebo jeho spojení za letu také spustí tuto akci.

## EKF

![Sekce EKF: Akce EKF Přistát a práh EKF 0,8](https://docs.uavmatrix.com/cs/img/mavcraft/settings/safety-ekf.webp)

EKF zjišťuje, kde vozidlo je. Když si už není jisté, například kvůli špatnému GPS nebo rušenému kompasu, tato akce se spustí. Nechte práh na 0,8, pokud nevíte, proč ho měníte.

## Návrat

![Sekce Návrat: výška návratu 30 m, rychlost návratu 0, kroužení nad domovem 5 sekund a rychlost přistání 0,5 m/s](https://docs.uavmatrix.com/cs/img/mavcraft/settings/safety-return.webp)

- **Výška návratu:** vozidlo vystoupá do této výšky, než poletí domů. Nastavte ji výš, než je každý strom, stožár a budova kolem vás.
- **Rychlost návratu:** 0 použije běžnou rychlost vozidla.
- **Kroužit nad domovem:** jak dlouho čeká nad domovem, než přistane.
- **Rychlost přistání:** rychlost pro poslední část přistání.

## Geofence

![Sekce Geofence: Geofence zapnutý, maximální výška 100 m, poloměr 300 m a akce geofence RTL nebo Přistát](https://docs.uavmatrix.com/cs/img/mavcraft/settings/safety-fence.webp)

Hranice, u které se vozidlo otočí.

- **Geofence:** zapnuto nebo vypnuto.
- **Maximální výška** a **Poloměr:** měřeno od domova.
- **Akce geofence:** co se stane, když k ní vozidlo dorazí.

Chcete-li na mapě nakreslit povolené a zakázané oblasti, použijte kartu **Geofence** v [Plánu](https://docs.uavmatrix.com/cs/mavcraft/plan/).

## Offboard (PX4)

![Sekce Offboard na vozidle PX4: Akce při ztrátě offboardu, režim Position](https://docs.uavmatrix.com/cs/img/mavcraft/settings/px4-offboard.webp)

Co udělá vozidlo PX4, když počítač na palubě, který ho řídí v režimu Offboard, zmlkne.

## Ostatní autopiloty

Některé řídicí jednotky se hlásí jako ArduPilot nebo PX4, ale používají vlastní názvy parametrů. MavCraft pak vypíše parametry, které vypadají jako bezpečnostní. Než je změníte, přečtěte si návod k řídicí jednotce.

Source: https://docs.uavmatrix.com/cs/mavcraft/settings/safety/
