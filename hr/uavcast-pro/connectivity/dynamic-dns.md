# Dinamički DNS

> Održavajte naziv hosta usmjerenim na promjenjivu javnu IP adresu drona pomoću dinamičkog DNS-a u UAVcast-Pro (No-IP, DynDNS, DuckDNS ili općeniti URL) i saznajte kad je bolji izbor VPN.

Dinamički DNS drži naziv hosta, na primjer `mydrone.ddns.net`, usmjerenim na trenutnu javnu IP adresu drona. UAVcast-Pro svakih 5 minuta provjerava javnu IP adresu i ažurira vašeg DNS pružatelja kad se ona promijeni. Otvorite **Dinamički DNS** u bočnoj traci.

> **Većina mobilnih veza treba VPN**
>
> Dinamički DNS pomaže samo ako javna IP adresa drona može primati dolazne veze. Većina mobilnih operatera stavlja SIM kartice iza NAT-a na razini operatera, pa javna IP adresa pripada operateru, a ne dronu. Koristite [VPN](https://docs.uavmatrix.com/hr/uavcast-pro/connectivity/vpn/), osim ako vaša SIM kartica ima javnu IP adresu (često „statičku” ili „M2M”).

Dinamički DNS ne mijenja kamo UAVcast-Pro šalje telemetriju i video: oni uvijek idu na IP adrese na [Zemaljskim stanicama](https://docs.uavmatrix.com/hr/uavcast-pro/ground-stations/). Služi za pristup web sučelju drona ili SSH-u izvana.

## Postavljanje

1. Stvorite naziv hosta kod svog DNS pružatelja (No-IP, DynDNS ili DuckDNS).
2. U UAVcast-Pro otvorite **Dinamički DNS**. Postavite **Omogućiti dinamički DNS?** na **Da**.
3. Odaberite **DNS sustav**.
4. Unesite korisničko ime računa (polje je označeno kao **Konfiguracija dinamičkog DNS-a**), **Lozinku** i naziv hosta u **Alias**. Za DuckDNS upišite token u polje za korisničko ime, a u **Lozinka** bilo što (obrazac ga traži, a DuckDNS ga ignorira). Polja se spremaju čim izađete iz njih.
5. Odaberite **Spoji** za pokretanje ažuriranja. Odmah šalje trenutnu IP adresu, a zatim provjerava svakih 5 minuta. **Odspoji** ga zaustavlja.

![Upravitelj dinamičkog DNS-a s postavkom Omogućiti dinamički DNS? na Ne, praznim poljima za korisničko ime, lozinku i alias te DNS sustavom noip](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/dynamic-dns.webp)

*Upravitelj dinamičkog DNS-a prije nego što se omogući.*

## Referenca postavki

| Postavka | Zadano | Vrijednosti | Napomene |
| --- | --- | --- | --- |
| **Omogućiti dinamički DNS?** | **Ne** | **Da**, **Ne** |  |
| **DNS sustav** | **No-IP** | **No-IP**, **DynDNS**, **DuckDNS**, **Općenit** |  |
| **DNS URL** | prazno | URL za ažuriranje | Samo za **Općenit**. URL za ažuriranje kompatibilan s DynDNS-om kod pružatelja usluge. |
| **Konfiguracija dinamičkog DNS-a** (korisničko ime) | prazno |  | Vaše korisničko ime DNS računa ili token za DuckDNS. Sučelje ovo polje označava nejasno; riječ je o korisničkom imenu. |
| **Lozinka** | prazno |  | Lozinka vašeg DNS računa. Obrazac je traži; za DuckDNS se ignorira. |
| **Alias** | prazno | naziv hosta | Naziv hosta koji se ažurira, na primjer `mydrone.ddns.net`. |
| Interval ažuriranja | 5 minuta | fiksno |  |

Redak **Dinamički DNS** na [nadzornoj ploči](https://docs.uavmatrix.com/hr/uavcast-pro/dashboard/) pokazuje radi li ažuriranje. **Zapisi radnji** prikazuju svako ažuriranje i odgovor pružatelja.

Source: https://docs.uavmatrix.com/hr/uavcast-pro/connectivity/dynamic-dns/
