# Spajanje zemaljske stanice

> Nakon uparivanja Fleet Manager prikazuje vaš dron bez VPN-a i bez ikakvih postavki. Letite s njim iz MavCraft-a preko izravne veze drona ili iz QGroundControl-a ili Mission Plannera preko vlastitog VPN-a drona.

Kad je dron [uparen](https://docs.uavmatrix.com/hr/fleet-manager/pair-uav/), Fleet Manager ga već prikazuje na živoj karti, prenosi njegovu telemetriju i omogućuje upravljanje njime, bez VPN-a i bez ikakvih postavki. Ta veza ide preko šifrirane veze samog drona, pa za većinu timova **ovdje nema ništa dodatno za učiniti**: Fleet Manager je u pregledniku vaša zemaljska stanica.

Ostatak ove stranice potreban vam je samo ako želite letjeti dronom i iz zasebnih programa za upravljanje letom na vlastitom računalu.

> **Fleet Manager VPN je ukinut**
>
> Fleet Manager više ne vodi privatni VPN za vašu organizaciju. Dronovi se povezuju s Fleet Managerom preko vlastite šifrirane veze, a zemaljska stanica se spaja ili preko izravne veze drona ili preko VPN-a samog drona, kako je opisano u nastavku. Vlastita Tailscale ili ZeroTier mreža drona, postavljena u UAVcast-Pro, i dalje radi.

## Letenje iz MavCraft-a

[MavCraft](https://docs.uavmatrix.com/hr/mavcraft/) je UAVmatrixova aplikacija za upravljanje zemaljskom stanicom za Windows, macOS i Linux. Spaja se izravno na dron preko **Direct link** veze drona, bez VPN-a, bez prosljeđivanja portova i bez ičega što treba otvoriti na ruteru.

1. **Kopirajte Connect ID drona.** U Fleet Manageru otvorite **Connect GCS** u bočnoj traci. Svaki vaš dron prikazuje **Connect ID**, kod koji identificira njegovu izravnu vezu. Kopirajte Connect ID drona kojim želite letjeti.
2. **Dodajte vezu u MavCraft-u.** U MavCraft-u dodajte vezu i zalijepite Connect ID. (Otvaranje kartice **Open in MavCraft** na dronu u Fleet Manageru automatski unosi Connect ID.)
3. **Odobrite zemaljsku stanicu na dronu.** Otvorite UAVcast-Pro, idite na **Ground Control Stations** i pod **Direct link** odaberite **Allow** za zemaljsku stanicu koja čeka. Potvrdite 6-znamenkasti kod koji prikazuje MavCraft.

MavCraft sada prima video i telemetriju drona preko izravne veze. Svaka zemaljska stanica odobrava se zasebno za svaki dron, pa nijedan operater ne može doći do tuđeg drona.

## Letenje iz QGroundControl-a ili Mission Plannera

QGroundControl i Mission Planner dolaze do drona preko privatne mreže, a ne preko izravne veze. Fleet Manager tu mrežu više ne pruža, pa koristite **vlastiti VPN** drona:

1. **Uključite VPN u UAVcast-Pro.** Na dronu otvorite UAVcast-Pro i u postavkama VPN-a uključite **Tailscale** ili **ZeroTier**. Pogledajte [Dohvat drona preko 4G-a uz VPN](https://docs.uavmatrix.com/hr/uavcast-pro/connectivity/vpn/).

2. **Stavite zemaljsku stanicu na istu mrežu.** Spojite laptop s QGroundControl-om ili Mission Plannerom na istu Tailscale tailnet ili ZeroTier mrežu, tako da dijeli privatnu adresu s dronom.

3. **Pošaljite streamove na nju.** U UAVcast-Pro otvorite **Ground Control Stations** i dodajte VPN adresu laptopa kao odredište, s njegovim portovima za telemetriju i video. Pogledajte [Slanje telemetrije i videa zemaljskoj stanici](https://docs.uavmatrix.com/hr/uavcast-pro/ground-stations/).

4. **Spojite program za upravljanje letom.**

   - **QGroundControl:** telemetrija na UDP 14550 spaja se automatski. Za video otvorite **Application Settings → Video**, postavite **Source** na **UDP h.264 Video Stream**, a UDP port na onaj koji ste postavili u UAVcast-Pro.
   - **Mission Planner:** u padajućem izborniku za spajanje odaberite **UDP**, kliknite **Connect** i upišite telemetrijski port.

Za više dronova na jednom laptopu i raspored portova pogledajte [Slanje streama na više zemaljskih stanica](https://docs.uavmatrix.com/hr/guides/multiple-ground-stations/).

Source: https://docs.uavmatrix.com/hr/fleet-manager/connect-gcs/
