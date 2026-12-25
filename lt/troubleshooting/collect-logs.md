# Žurnalų surinkimas palaikymui

> Atsisiųskite UAVcast-Pro žurnalų archyvą su diagnostics.txt iš Programa, Žurnalavimas arba per SSH ir išsiųskite jį UAVmatrix palaikymui su reikiama informacija.

Vieno žurnalų atsisiuntimo pakanka atsakyti į daugumą klausimų, kuriuos palaikymo komanda kitaip užduotų. Kiekvienas archyvas apima pasirinktus paslaugų žurnalus ir `diagnostics.txt` nuotrauką: versiją, OS ir plokštę, nustatymus, sugeneruotą telemetrijos maršrutizatoriaus konfigūraciją, nuoseklius įrenginius ir tai, kas juos naudoja, bei maitinimo ir USB įvykius iš branduolio. Slaptažodžiai, raktai ir prieigos žymenys niekada neįtraukiami.

## Atsisiuntimas iš žiniatinklio sąsajos

1. Eikite į **Programa** ir slinkite iki **Žurnalavimas**.
2. Pirmajame sąraše palikite **Visi žurnalai** arba pasirinkite paslaugą, atitinkančią problemą (žr. lentelę).
3. Antrajame sąraše pasirinkite laikotarpį, apimantį problemą. Numatytasis – **Paskutinės 2 valandos**.
4. Paspauskite **Atsisiųsti**. Naršyklė išsaugos `.zip` failą.

![Programos puslapio kortelė Žurnalavimas: žurnalų sąrašas nustatytas į Visi žurnalai, laikotarpis Paskutinės 2 valandos ir mygtukas Atsisiųsti](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/application--logging.webp)

*Programa → Žurnalavimas su pasirinktais Visi žurnalai ir Paskutinės 2 valandos.*

| Problema | Ką pasirinkti žurnalų sąraše |
| --- | --- |
| Skrydžio valdiklio ryšys, nėra heartbeat, nėra telemetrijos | **Mavlink tvarkytuvė** |
| Kamera, vaizdas, peržiūra | **Kameros serveris** |
| Modemas, mobilusis ryšys | **Modemo tvarkytuvė** |
| ZeroTier, Tailscale | **VPN tvarkytuvė** |
| RTK, NTRIP | **NTRIP klientas** |
| Licencija | **Licencijų tvarkytuvė** |
| Dinaminis DNS | **DNS tvarkytuvė** |
| Diegimas | **Programų diegimo programa** |
| Nesate tikri | **Visi žurnalai** |

Žurnalus atsisiųsti gali tik administratoriai. **Išvalyti visus žurnalus** ištrina visus žurnalų failus ir to atšaukti nebus galima, todėl pirmiausia atsisiųskite.

## Komandų eilutė

Jei žiniatinklio sąsaja neatsidaro, surinkite žurnalus per SSH:

```bash
sudo tar czf ~/uavcast-logs.tar.gz /opt/uavcast-pro/logs /opt/uavcast-pro/installer.log
journalctl -u uavcast-web -u uavcast-factory -u mavlink-manager -u uavcast-camera --since "2 hours ago" > ~/uavcast-journal.txt
```

Nukopijuokite abu failus į savo kompiuterį, pavyzdžiui, su `scp`.

## Siųskite palaikymui

Rašykite el. paštu **[support@uavmatrix.com](mailto:support@uavmatrix.com)** ir pridėkite:

- žurnalų archyvą,
- UAVcast-Pro versiją (rodoma šoninės juostos apačioje),
- plokštę, OS, skrydžio valdiklį, kamerą ir modemą, kuriuos naudojate,
- ko tikėjotės, kas įvyko ir ką jau bandėte pagal šiuos puslapius.

Taip pat galite paklausti [UAVmatrix Discord](https://discord.gg/xwqMTXh) serveryje. Žurnalų failų viešai neskelbkite: juose yra IP adresų ir įrenginių pavadinimų.

Susiję: [Programos nustatymai](https://docs.uavmatrix.com/lt/uavcast-pro/application-settings/)

Source: https://docs.uavmatrix.com/lt/troubleshooting/collect-logs/
