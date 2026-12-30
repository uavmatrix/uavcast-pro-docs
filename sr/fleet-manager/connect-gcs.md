# Povezivanje zemaljske stanice

> Kada je dron upariven, Fleet Manager ga prikazuje bez VPN-a i bez ikakvog podešavanja. Letite iz MavCraft-a preko direktne veze drona ili iz QGroundControl-a ili Mission Planner-a preko sopstvenog VPN-a drona.

Kada je dron [upariven](https://docs.uavmatrix.com/sr/fleet-manager/pair-uav/), Fleet Manager ga već prikazuje na živoj mapi, prenosi njegovu telemetriju i omogućava upravljanje, bez VPN-a i bez ikakvog podešavanja. Ta veza ide preko sopstvene šifrovane veze drona, pa za većinu timova **ovde nema ništa više da se uradi**: Fleet Manager je vaša zemaljska stanica, u pregledaču.

Ostatak ove stranice treba vam samo ako želite da dron letite i iz zasebnog softvera za zemaljsku kontrolu na sopstvenom računaru.

> **Fleet Manager VPN je ukinut**
>
> Fleet Manager više ne vodi privatni VPN za vašu organizaciju. Dronovi se povezuju sa Fleet Manager-om preko sopstvene šifrovane veze, a zemaljska stanica se povezuje ili preko direktne veze drona ili preko sopstvenog VPN-a drona, kako je opisano ispod. Tailscale ili ZeroTier mreža samog drona, podešena u UAVcast-Pro, i dalje radi.

## Letenje iz MavCraft-a

[MavCraft](https://docs.uavmatrix.com/sr/mavcraft/) je aplikacija za zemaljsku kontrolu kompanije UAVmatrix, za Windows, macOS i Linux. Povezuje se direktno na dron preko **direktne veze** drona: bez VPN-a, bez prosleđivanja portova i bez ičega što treba otvoriti na ruteru.

1. **Kopirajte Connect ID drona.** U Fleet Manager-u otvorite **Connect GCS** u bočnoj traci. Svaki vaš dron prikazuje **Connect ID**, kod koji identifikuje njegovu direktnu vezu. Kopirajte Connect ID drona koji želite da letite.
2. **Dodajte vezu u MavCraft.** U MavCraft-u dodajte vezu i nalepite Connect ID. (Ako otvorite karticu **Open in MavCraft** na dronu u Fleet Manager-u, Connect ID se popunjava umesto vas.)
3. **Odobrite zemaljsku stanicu na dronu.** Otvorite UAVcast-Pro, idite na **Ground Control Stations** i pod **Direct link** izaberite **Allow** za zemaljsku stanicu koja čeka. Potvrdite šestocifreni kod koji prikazuje MavCraft.

MavCraft sada prima video i telemetriju drona preko direktne veze. Svaka zemaljska stanica se odobrava posebno za svaki dron, pa jedan operater nikada ne dolazi do drona drugog operatera.

## Letenje iz QGroundControl-a ili Mission Planner-a

QGroundControl i Mission Planner dolaze do drona preko privatne mreže, a ne preko direktne veze. Fleet Manager više ne obezbeđuje tu mrežu, pa koristite **sopstveni VPN** drona:

1. **Uključite VPN u UAVcast-Pro.** Na dronu otvorite UAVcast-Pro i uključite **Tailscale** ili **ZeroTier** u podešavanjima VPN-a. Pogledajte [Pristup dronu preko 4G-a uz VPN: Tailscale ili ZeroTier](https://docs.uavmatrix.com/sr/uavcast-pro/connectivity/vpn/).

2. **Priključite zemaljsku stanicu na istu mrežu.** Priključite laptop sa QGroundControl-om ili Mission Planner-om na istu Tailscale mrežu ili ZeroTier mrežu, tako da deli privatnu adresu sa dronom.

3. **Pošaljite tokove na nju.** U UAVcast-Pro otvorite **Ground Control Stations** i dodajte VPN adresu laptopa kao odredište, sa njegovim portovima za telemetriju i video. Pogledajte [Slanje telemetrije i videa zemaljskoj stanici](https://docs.uavmatrix.com/sr/uavcast-pro/ground-stations/).

4. **Povežite softver za zemaljsku kontrolu.**

   - **QGroundControl:** telemetrija na UDP 14550 se povezuje sama. Za video otvorite **Application Settings → Video**, postavite **Source** na **UDP h.264 Video Stream**, a UDP port na onaj koji ste podesili u UAVcast-Pro.
   - **Mission Planner:** u padajućem meniju za vezu izaberite **UDP**, izaberite **Connect** i unesite telemetrijski port.

Za više dronova na jednom laptopu i raspored portova pogledajte [Strim na više zemaljskih stanica](https://docs.uavmatrix.com/sr/guides/multiple-ground-stations/).

Source: https://docs.uavmatrix.com/sr/fleet-manager/connect-gcs/
