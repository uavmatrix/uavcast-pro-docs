# Prikupljanje zapisa za podršku

> Preuzmite arhivu zapisa UAVcast-Pro sa fajlom diagnostics.txt iz opcija Aplikacija i Beleženje ili preko SSH-a i pošaljite je podršci UAVmatrix sa pravim podacima.

Jedno preuzimanje zapisa odgovara na većinu pitanja koja bi podrška inače postavila. Svaka arhiva sadrži servisne zapise koje izaberete, plus fajl `diagnostics.txt` sa snimkom: verziju, OS i ploču, podešavanja, generisanu konfiguraciju rutera za telemetriju, serijske uređaje i ko ih koristi, kao i događaje napajanja i USB-a iz kernela. Lozinke, ključevi i tokeni se nikad ne uključuju.

## Preuzimanje sa veb-interfejsa

1. Idite na stranicu **Aplikacija** i pomerite se do **Beleženje**.
2. U prvoj listi ostavite **Svi zapisi** ili izaberite servis koji odgovara problemu (pogledajte tabelu).
3. U drugoj listi izaberite vremenski period koji obuhvata problem. Podrazumevana vrednost je **Poslednja 2 sata**.
4. Pritisnite **Preuzmi**. Pregledač sačuva fajl `.zip`.

![Stranica Aplikacija, kartica Beleženje sa listom zapisa postavljenom na Svi zapisi, vremenskim periodom Poslednja 2 sata i dugmetom Preuzmi](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/application--logging.webp)

*Aplikacija → Beleženje sa izabranim Svi zapisi i Poslednja 2 sata.*

| Problem | Izaberite na listi zapisa |
| --- | --- |
| Veza sa kontrolerom leta, nema heartbeat-a, nema telemetrije | **Mavlink menadžer** |
| Kamera, video, pregled | **Server kamere** |
| Modem, mobilna mreža | **Menadžer modema** |
| ZeroTier, Tailscale | **VPN menadžer** |
| RTK, NTRIP | **NTRIP klijent** |
| Licenca | **Upravljanje licencama** |
| Dinamički DNS | **DNS menadžer** |
| Instalacija | **Instalacioni program aplikacija** |
| Nisam siguran | **Svi zapisi** |

Zapise mogu da preuzimaju samo administratori. **Očisti sve zapise** briše svaki fajl zapisa i ne može da se vrati, zato prvo preuzmite.

## Iz komandne linije

Ako veb-interfejs ne otvara, prikupite zapise preko SSH-a:

```bash
sudo tar czf ~/uavcast-logs.tar.gz /opt/uavcast-pro/logs /opt/uavcast-pro/installer.log
journalctl -u uavcast-web -u uavcast-factory -u mavlink-manager -u uavcast-camera --since "2 hours ago" > ~/uavcast-journal.txt
```

Prekopirajte oba fajla na računar, na primer komandom `scp`.

## Pošaljite podršci

Pošaljite e-poruku na **[support@uavmatrix.com](mailto:support@uavmatrix.com)** i uključite:

- arhivu zapisa,
- verziju UAVcast-Pro (prikazuje se na dnu bočne trake),
- ploču, OS, kontroler leta, kameru i modem koje koristite,
- šta ste očekivali, šta se desilo i šta ste već probali sa ovih stranica.

Možete i da pitate na [UAVmatrix Discord-u](https://discord.gg/xwqMTXh). Fajlove zapisa nemojte objavljivati javno: sadrže IP adrese i nazive uređaja.

Srodno: [Podešavanja aplikacije](https://docs.uavmatrix.com/sr/uavcast-pro/application-settings/)

Source: https://docs.uavmatrix.com/sr/troubleshooting/collect-logs/
