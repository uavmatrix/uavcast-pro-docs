# Dinaminis DNS

> Nukreipkite vardą į kintantį drono viešąjį IP adresą su UAVcast-Pro dinaminiu DNS (No-IP, DynDNS, DuckDNS ar bendras URL) ir sužinokite, kada geresnis pasirinkimas yra VPN.

Dinaminis DNS nukreipia vardą, pavyzdžiui, `mydrone.ddns.net`, į dabartinį drono viešąjį IP adresą. UAVcast-Pro kas 5 minutes patikrina viešąjį IP ir, jam pasikeitus, atnaujina jūsų DNS teikėją. Šoninėje juostoje atidarykite puslapį **Dinaminis DNS**.

> **Daugumai mobiliojo ryšio jungčių vietoj to reikia VPN**
>
> Dinaminis DNS padeda tik tada, kai drono viešasis IP gali priimti įeinančius ryšius. Daugelis mobiliojo ryšio operatorių SIM korteles įjungia už operatoriaus NAT, todėl viešasis IP priklauso operatoriui, o ne jūsų dronui. Naudokite [VPN](https://docs.uavmatrix.com/lt/uavcast-pro/connectivity/vpn/), nebent jūsų SIM kortelė turi viešąjį IP adresą (dažnai vadinamą „static“ arba „M2M“).

Dinaminis DNS nekeičia, kur UAVcast-Pro siunčia telemetriją ir vaizdą: jie visada siunčiami į IP adresus, nurodytus puslapyje [Antžeminės stotys](https://docs.uavmatrix.com/lt/uavcast-pro/ground-stations/). Dinaminis DNS skirtas pasiekti drono žiniatinklio sąsają ar SSH iš išorės.

## Nustatymas

1. Sukurkite vardą pas savo DNS teikėją (No-IP, DynDNS arba DuckDNS).
2. UAVcast-Pro programoje eikite į puslapį **Dinaminis DNS**. Nustatykite **Įjungti dinaminį DNS?** į **Taip**.
3. Pasirinkite **DNS sistema**.
4. Įveskite savo paskyros naudotojo vardą (laukelis pažymėtas **Dinaminio DNS konfigūracija**), **Slaptažodis** ir vardą, kurį reikia atnaujinti, laukelyje **Pseudonimas**. DuckDNS atveju žetoną įrašykite į naudotojo vardo laukelį, o į **Slaptažodis** įrašykite bet ką (forma jo reikalauja, DuckDNS jo nenaudoja). Laukeliai išsaugomi, kai iš jų išeinate.
5. Pasirinkite **Prisijungti**, kad paleistumėte atnaujinimo programą. Ji iš karto išsiunčia dabartinį IP adresą, o paskui tikrina kas 5 minutes. **Atjungti** ją sustabdo.

![Dinaminio DNS tvarkytuvė su Įjungti dinaminį DNS? nustatytu į Ne, tuščiais naudotojo vardo, slaptažodžio ir pseudonimo laukais bei DNS sistema noip](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/dynamic-dns.webp)

*Dinaminio DNS tvarkytuvė prieš ją įjungiant.*

## Nustatymų žinynas

| Nustatymas | Numatytoji reikšmė | Reikšmės | Pastabos |
| --- | --- | --- | --- |
| **Įjungti dinaminį DNS?** | **Ne** | **Taip**, **Ne** |  |
| **DNS sistema** | **No-IP** | **No-IP**, **DynDNS**, **DuckDNS**, **Generic** |  |
| **DNS URL** | tuščia | atnaujinimo URL | Tik **Generic** atveju. Teikėjo atnaujinimo URL, suderinamas su DynDNS. |
| **Dinaminio DNS konfigūracija** (naudotojo vardas) | tuščia |  | Jūsų DNS paskyros naudotojo vardas arba DuckDNS žetonas. Sąsaja šį laukelį pažymi keistai: tai iš tikrųjų naudotojo vardas. |
| **Slaptažodis** | tuščia |  | Jūsų DNS paskyros slaptažodis. Forma jo reikalauja; DuckDNS atveju jis ignoruojamas. |
| **Pseudonimas** | tuščia | vardas | Vardas, kurį reikia atnaujinti, pavyzdžiui, `mydrone.ddns.net`. |
| Atnaujinimo intervalas | 5 minutės | nekeičiamas |  |

Eilutė **Dinaminis DNS** puslapyje [Suvestinė](https://docs.uavmatrix.com/lt/uavcast-pro/dashboard/) rodo, ar atnaujinimo programa veikia. **Veiksmų žurnaluose** matomas kiekvienas atnaujinimas ir teikėjo atsakymas.

Source: https://docs.uavmatrix.com/lt/uavcast-pro/connectivity/dynamic-dns/
