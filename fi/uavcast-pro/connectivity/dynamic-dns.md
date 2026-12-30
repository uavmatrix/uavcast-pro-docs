# Dynaaminen DNS

> Pidä isäntänimi osoittamassa dronen vaihtuvaan julkiseen IP-osoitteeseen UAVcast-Pro Dynaaminen DNS -toiminnolla (No-IP, DynDNS, DuckDNS tai yleinen URL) ja kerro, milloin VPN on parempi valinta.

Dynaaminen DNS pitää isäntänimen, kuten `mydrone.ddns.net`, osoittamassa dronen nykyiseen julkiseen IP-osoitteeseen. UAVcast-Pro tarkistaa julkisen IP-osoitteen 5 minuutin välein ja päivittää DNS-palvelusi, kun se vaihtuu. Avaa sivupalkista **Dynaaminen DNS**.

> **Useimmat matkapuhelinyhteydet tarvitsevat sen sijaan VPN:n**
>
> Dynaaminen DNS auttaa vain, jos dronen julkinen IP-osoite voi vastaanottaa saapuvia yhteyksiä. Useimmat matkapuhelinoperaattorit sijoittavat SIM-kortit operaattorin NAT-verkkoon, joten julkinen IP-osoite kuuluu operaattorille eikä dronelle. Käytä [VPN:ää](https://docs.uavmatrix.com/fi/uavcast-pro/connectivity/vpn/), ellei SIM-kortissasi ole julkista (usein ”staattista” tai ”M2M”) IP-osoitetta.

Dynaaminen DNS ei muuta sitä, minne UAVcast-Pro lähettää telemetrian ja videon: ne menevät aina osoitteisiin, jotka on lisätty sivulla [Maa-asemat](https://docs.uavmatrix.com/fi/uavcast-pro/ground-stations/). Se on tarkoitettu dronen verkkokäyttöliittymään tai SSH-yhteyteen ulkopuolelta.

## Käyttöönotto

1. Luo isäntänimi DNS-palvelusi kanssa (No-IP, DynDNS tai DuckDNS).
2. Avaa UAVcast-Prossa **Dynaaminen DNS**. Aseta **Otetaanko dynaaminen DNS käyttöön?** arvoon **Kyllä**.
3. Valitse **DNS-järjestelmä**.
4. Kirjoita tilisi käyttäjätunnus (kentän nimi on **Dynaamisen DNS:n määritys**), **Salasana** ja isäntänimi kenttään **Alias**. DuckDNS-palvelussa laita token käyttäjätunnuskenttään ja mikä tahansa arvo kenttään **Salasana**: lomake vaatii sen, DuckDNS ei käytä sitä. Kentät tallentuvat, kun siirryt pois niistä.
5. Valitse **Yhdistä** käynnistääksesi päivittäjän. Se lähettää nykyisen IP-osoitteen heti ja tarkistaa sen jälkeen 5 minuutin välein. **Katkaise yhteys** pysäyttää sen.

![Dynaamisen DNS:n hallinta, jossa Otetaanko dynaaminen DNS käyttöön? on arvossa Ei, käyttäjätunnus, salasana ja alias ovat tyhjiä ja DNS-järjestelmä on noip](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/dynamic-dns.webp)

*Dynaamisen DNS:n hallinta ennen kuin se on otettu käyttöön.*

## Asetukset

| Asetus | Oletus | Arvot | Huomautukset |
| --- | --- | --- | --- |
| **Otetaanko dynaaminen DNS käyttöön?** | **Ei** | **Kyllä**, **Ei** |  |
| **DNS-järjestelmä** | **No-IP** | **No-IP**, **DynDNS**, **DuckDNS**, **yleinen** |  |
| **DNS-osoite** | tyhjä | päivitysosoite | Vain valinnalle **yleinen**. Palveluntarjoajan DynDNS-yhteensopiva päivitysosoite. |
| **Dynaamisen DNS:n määritys** (käyttäjätunnus) | tyhjä |  | Tilisi käyttäjätunnus tai DuckDNS-token. Käyttöliittymä nimeää kentän oudosti; se on käyttäjätunnus. |
| **Salasana** | tyhjä |  | DNS-tilisi salasana. Lomake vaatii sen; DuckDNS ei käytä sitä. |
| **Alias** | tyhjä | isäntänimi | Päivitettävä isäntänimi, esimerkiksi `mydrone.ddns.net`. |
| Päivitysväli | 5 minuuttia | kiinteä |  |

[Yleisnäkymän](https://docs.uavmatrix.com/fi/uavcast-pro/dashboard/) rivi **Dynaaminen DNS** kertoo, onko päivittäjä käynnissä. **Toimintolokit** näyttävät jokaisen päivityksen ja palveluntarjoajan vastauksen.

Source: https://docs.uavmatrix.com/fi/uavcast-pro/connectivity/dynamic-dns/
