# Prikupljanje zapisa za podršku

> Preuzmite arhivu zapisa UAVcast-Pro s datotekom diagnostics.txt iz Aplikacije, Zapisivanja ili preko SSH-a i pošaljite je podršci UAVmatrixa s pravim podacima.

Jedno preuzimanje zapisa odgovara na većinu pitanja koja bi podrška inače postavila. Svaka arhiva sadrži zapise usluga koje odaberete i snimku `diagnostics.txt`: verziju, OS i ploču, postavke, generiranu konfiguraciju usmjerivača telemetrije, serijske uređaje i tko ih drži te događaje napajanja i USB-a iz kernela. Lozinke, ključevi i tokeni nikad nisu uključeni.

## Preuzimanje s web sučelja

1. Idite na **Aplikacija** i pomaknite se do **Zapisivanje**.
2. Na prvom popisu ostavite **Svi zapisi** ili odaberite uslugu koja odgovara problemu (vidi tablicu).
3. Na drugom popisu odaberite vremenski raspon koji pokriva problem. Zadano je **Zadnja 2 sata**.
4. Pritisnite **Preuzmi**. Preglednik sprema `.zip` datoteku.

![Kartica Zapisivanje na stranici Aplikacija s popisom postavljenim na Svi zapisi, vremenskim rasponom Zadnja 2 sata i gumbom Preuzmi](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/application--logging.webp)

*Aplikacija → Zapisivanje sa odabranim Svi zapisi i Zadnja 2 sata.*

| Problem | Odaberite na popisu zapisa |
| --- | --- |
| Veza s kontrolerom leta, nema heartbeata, nema telemetrije | **Mavlink upravitelj** |
| Kamera, video, pregled | **Poslužitelj kamere** |
| Modem, mobilna mreža | **Upravitelj modema** |
| ZeroTier, Tailscale | **VPN upravitelj** |
| RTK, NTRIP | **NTRIP klijent** |
| Licenca | **Upravljanje licencama** |
| Dinamički DNS | **DNS upravitelj** |
| Instalacija | **Instalacijski program aplikacije** |
| Niste sigurni | **Svi zapisi** |

Zapise mogu preuzeti samo administratori. **Obriši sve zapise** briše sve datoteke zapisa i ne može se poništiti, pa prvo preuzmite.

## Iz naredbenog retka

Ako se web sučelje ne otvara, prikupite zapise preko SSH-a:

```bash
sudo tar czf ~/uavcast-logs.tar.gz /opt/uavcast-pro/logs /opt/uavcast-pro/installer.log
journalctl -u uavcast-web -u uavcast-factory -u mavlink-manager -u uavcast-camera --since "2 hours ago" > ~/uavcast-journal.txt
```

Kopirajte obje datoteke na svoje računalo, na primjer naredbom `scp`.

## Pošaljite ih podršci

Pošaljite e-poštu na **[support@uavmatrix.com](mailto:support@uavmatrix.com)** i u nju stavite:

- arhivu zapisa,
- verziju UAVcast-Pro (prikazanu na dnu bočne trake),
- ploču, OS, kontroler leta, kameru i modem koje koristite,
- što ste očekivali, što se dogodilo i što ste već isprobali iz ovih stranica.

Možete pitati i na [UAVmatrix Discordu](https://discord.gg/xwqMTXh). Datoteke zapisa nemojte objavljivati javno: sadrže IP adrese i nazive uređaja.

Povezano: [Postavke aplikacije](https://docs.uavmatrix.com/hr/uavcast-pro/application-settings/)

Source: https://docs.uavmatrix.com/hr/troubleshooting/collect-logs/
