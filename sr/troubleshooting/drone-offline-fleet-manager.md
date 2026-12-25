# Dron je van mreže u aplikaciji Fleet Manager

> Upareni UAV prikazuje Van mreže ili Potrebno ponovno uparivanje u aplikaciji Fleet Manager? Proverite internet drona, odlazni port 8883, Upravljanje flotom u UAVcast-Pro i licencu.

UAV je upareen, ali ga Fleet Manager prikazuje kao **Van mreže** (sivo na mapi flote), njegova telemetrija je zamrznuta, ili ima oznaku **Potrebno ponovno uparivanje**.

Fleet Manager označava UAV kao van mreže kad od njega ništa nije čuo 20 sekundi. Dron komunicira sa aplikacijom Fleet Manager preko šifrovane MQTT veze, preko sopstvene internet veze.

| Šta vidite | Verovatan uzrok | Počnite na |
| --- | --- | --- |
| Van mreže, a Upravljanje flotom u UAVcast-Pro kaže Veza prekinuta | Dron nema interneta, ili je port 8883 blokiran | [Provera 1](https://docs.uavmatrix.com/sr/troubleshooting/drone-offline-fleet-manager/#check-1) |
| Oznaka Potrebno ponovno uparivanje, ili Ovaj UAV mora ponovo da se upari | Dron ima stari sertifikat | [Provera 2](https://docs.uavmatrix.com/sr/troubleshooting/drone-offline-fleet-manager/#check-2) |
| Van mreže odmah posle ponovne instalacije ili resetovanja UAVcast-Pro | Uparivanje je uklonjeno na dronu | [Provera 3](https://docs.uavmatrix.com/sr/troubleshooting/drone-offline-fleet-manager/#check-3) |
| Na mreži, ali nema pozicije ni baterije | Kontroler leta nije povezan sa UAVcast-Pro | [Provera 4](https://docs.uavmatrix.com/sr/troubleshooting/drone-offline-fleet-manager/#check-4) |

## Provera 1: Veza drona sa aplikacijom Fleet Manager

1. Otvorite UAVcast-Pro na dronu i idite na **Upravljanje flotom**. **Veza sa flotom** pokazuje **Povezano** ili **Veza prekinuta**, i **Poslednja veza**.
2. Ako piše **Veza prekinuta**, proverite da dron ima internet: red **Mobilna mreža** na kontrolnoj tabli, ili `curl -I https://fleet-manager.uavmatrix.com` na uređaju. Prvo popravite vezu pomoću [Modem je povezan, nema interneta](https://docs.uavmatrix.com/sr/troubleshooting/modem-no-internet/).
3. Dron mora da može da otvori **odlaznu TCP vezu na portu 8883** (MQTT preko TLS-a). Neke korporativne mreže, javni Wi-Fi i neki paketi IoT SIM kartica dozvoljavaju samo veb portove. Probajte drugu mrežu ili zamolite operatera da otvori 8883.
4. Proverite datum i vreme na uređaju komandom `date`. Veza koristi sertifikate, a oni ne prolaze na uređaju sa pogrešnim satom.
5. Proverite da je licenca na dronu i dalje aktivna (**Aplikacija → Upravljanje licencama**).

## Provera 2: Potrebno ponovno uparivanje

Aplikacija Fleet Manager je promenila način povezivanja dronova, pa UAV-ovi upareni pre te promene moraju još jednom da se upare. Ništa se ne gubi: UAV zadržava ime i istoriju, a ne morate da ga uklanjate u aplikaciji Fleet Manager.

1. U UAVcast-Pro na dronu otvorite **Upravljanje flotom** i pritisnite **Prekini vezu sa flotom**, pa potvrdite.
2. Pritisnite **Poveži se sa Fleet Manager-om**. Pojaviće se 8-cifreni **Kod za uparivanje** sa odbrojavanjem.
3. U aplikaciji Fleet Manager idite na **Flota → Upari uređaj**, izaberite organizaciju i unesite kod.

## Provera 3: Dron je izgubio uparivanje

Ponovna instalacija sa resetovanjem baze podataka, **Resetuj bazu podataka** ili **Prekini vezu sa flotom** uklanja uparivanje na dronu, pa on prestaje da javlja podatke. Uparite ga ponovo kao u proveri 2. Uparivanje u istu organizaciju koristi postojeći unos UAV-a.

## Provera 4: Na mreži, ali nema telemetrije

Pozicija, baterija i režim leta dolaze sa kontrolera leta. Ako je UAV na mreži, ali su ta polja prazna, UAVcast-Pro ne čuje kontroler leta: pogledajte [Nema MAVLink heartbeat-a](https://docs.uavmatrix.com/sr/troubleshooting/no-mavlink-heartbeat/).

## Još uvek van mreže?

[Preuzmite zapise](https://docs.uavmatrix.com/sr/troubleshooting/collect-logs/) sa drona sa izabranim **Svi zapisi** i pošaljite ih na **[support@uavmatrix.com](mailto:support@uavmatrix.com)** uz ime UAV-a i organizaciju. Ostali problemi u aplikaciji Fleet Manager opisani su u [Rešavanje problema u aplikaciji Fleet Manager](https://docs.uavmatrix.com/sr/fleet-manager/troubleshooting/).

Srodno: [Uparivanje u programu UAVcast-Pro](https://docs.uavmatrix.com/sr/uavcast-pro/fleet-pairing/)

Source: https://docs.uavmatrix.com/sr/troubleshooting/drone-offline-fleet-manager/
