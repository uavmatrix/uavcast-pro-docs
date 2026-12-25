# Dinamički DNS

> Održavajte ime hosta usmereno na promenljivu javnu IP adresu drona uz dinamički DNS u UAVcast-Pro (No-IP, DynDNS, DuckDNS ili opšti URL) i saznajte kada je bolji izbor VPN.

Dinamički DNS drži ime hosta, na primer `mydrone.ddns.net`, usmerenim na trenutnu javnu IP adresu drona. UAVcast-Pro proverava javnu IP adresu na svakih 5 minuta i ažurira vašeg DNS provajdera kada se promeni. Otvorite **Dinamički DNS** u bočnoj traci.

> **Većini mobilnih veza umesto toga treba VPN**
>
> Dinamički DNS pomaže samo ako javna IP adresa drona može da prima dolazne veze. Većina mobilnih operatera stavlja SIM kartice iza NAT-a na nivou operatera, pa javna IP adresa pripada operateru, a ne dronu. Koristite [VPN](https://docs.uavmatrix.com/sr/uavcast-pro/connectivity/vpn/), osim ako vaša SIM kartica nema javnu IP adresu (često „statičku“ ili „M2M“).

Dinamički DNS ne menja kuda UAVcast-Pro šalje telemetriju i video: oni uvek idu na IP adrese u [Zemaljskim stanicama](https://docs.uavmatrix.com/sr/uavcast-pro/ground-stations/). Služi za pristup veb-interfejsu drona ili SSH-u spolja.

## Podešavanje

1. Napravite ime hosta kod svog DNS provajdera (No-IP, DynDNS ili DuckDNS).
2. U UAVcast-Pro idite na **Dinamički DNS**. Postavite **Omogućiti dinamički DNS?** na **Da**.
3. Izaberite **DNS sistem**.
4. Unesite korisničko ime za svoj nalog (polje je označeno kao **Konfiguracija dinamičkog DNS-a**), **Lozinka** i ime hosta u **Alias**. Za DuckDNS unesite token u polje za korisničko ime, a u polje **Lozinka** bilo šta (obrazac to traži, DuckDNS to ignoriše). Polja se čuvaju čim ih napustite.
5. Izaberite **Poveži** da pokrenete ažuriranje. Odmah šalje trenutnu IP adresu, a zatim proverava na svakih 5 minuta. **Prekini vezu** ga zaustavlja.

![Dinamički DNS menadžer sa Omogućiti dinamički DNS? na Ne, praznim poljima za korisničko ime, lozinku i alias i DNS sistemom noip](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/dynamic-dns.webp)

*Dinamički DNS menadžer pre uključivanja.*

## Referenca podešavanja

| Podešavanje | Podrazumevano | Vrednosti | Napomene |
| --- | --- | --- | --- |
| **Omogućiti dinamički DNS?** | **Ne** | **Da**, **Ne** |  |
| **DNS sistem** | **No-IP** | **No-IP**, **DynDNS**, **DuckDNS**, **Opšti** |  |
| **DNS URL** | prazno | URL za ažuriranje | Samo za **Opšti**. URL za ažuriranje koji DNS provajder podržava u DynDNS formatu. |
| **Konfiguracija dinamičkog DNS-a** (korisničko ime) | prazno |  | Korisničko ime vašeg DNS naloga ili token za DuckDNS. Interfejs ovo polje označava neobično, ali to je korisničko ime. |
| **Lozinka** | prazno |  | Lozinka vašeg DNS naloga. Obrazac je traži, a DuckDNS je ignoriše. |
| **Alias** | prazno | ime hosta | Ime hosta koje se ažurira, na primer `mydrone.ddns.net`. |
| Interval ažuriranja | 5 minuta | fiksno |  |

Red **Dinamički DNS** na [Kontrolnoj tabli](https://docs.uavmatrix.com/sr/uavcast-pro/dashboard/) pokazuje da li ažuriranje radi. **Zapisi akcija** prikazuju svako ažuriranje i odgovor provajdera.

Source: https://docs.uavmatrix.com/sr/uavcast-pro/connectivity/dynamic-dns/
