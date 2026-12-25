# UAVcast-Pro atidarymas nuotoliniu būdu

> Pasiekite drono UAVcast-Pro nustatymus iš bet kur per Fleet Manager: per integruotą tarpinį serverį be VPN arba tiesiogiai per organizacijos VPN.

Drono UAVcast-Pro nustatymus (kamerą, modemą, antžemines stotis ir t. t.) galite keisti nebūdami tame pačiame tinkle kaip dronas. [Drono puslapyje](https://docs.uavmatrix.com/lt/fleet-manager/fleet/uav-details/) kortelėje **UAVcast programa** yra du mygtukai:

| Mygtukas | Kaip prisijungiama | Kam naudoti |
| --- | --- | --- |
| **Atidaryti per tarpinį serverį** | Per šifruotą Fleet Manager ryšį su dronu. Veikia su bet kuriuo prisijungusiu dronu, VPN nereikia. | Konfigūracijos keitimui ir pagrindiniam valdymui. |
| **Atidaryti per VPN** | Tiesiogiai atidaro `http://<drone VPN address>`. Rodoma tik tada, kai dronas yra organizacijos VPN, ir jūsų kompiuteris taip pat turi būti tame VPN. | Viskam, įskaitant gyvą skrydžio žemėlapį ir telemetriją. |

Tarpiniu serveriu gali naudotis tik savininkai ir administratoriai. Stebėtojams Fleet Manager jį atmeta su pranešimu **Prieiga draudžiama. UAVcast nuotoliniu būdu gali pasiekti tik administratoriai.**

## Atidarymas per tarpinį serverį

1. Drono puslapyje pasirinkite **Atidaryti per tarpinį serverį**.
2. Perskaitykite langą **Nuotolinė prieiga prie UAVcast per tarpinį serverį** ir pasirinkite **Tęsti**.
3. UAVcast-Pro atsidaro naujame skirtuke, puslapyje **Programa**. Prisijunkite naudodami drono UAVcast-Pro naudotoją: tarpinis serveris nepersiunčia jūsų Fleet Manager prisijungimo duomenų. (Dronas, kuriame dar nėra UAVcast-Pro naudotojų, atsidaro be prisijungimo.)

![Langas Nuotolinė prieiga prie UAVcast per tarpinį serverį su sąrašu funkcijų, kurios nepasiekiamos](https://docs.uavmatrix.com/img/screenshots/fleet-manager/drone-detail--proxy-warning.webp)

*Langas Nuotolinė prieiga prie UAVcast per tarpinį serverį su sąrašu „WebSocket funkcijos nepasiekiamos“: gyva telemetrija, MAVLink ryšio būsena ir skrydžio žemėlapis.*

Tarpinis serveris perduoda įprastas puslapio užklausas, o ne gyvus ryšius. **WebSocket funkcijos nepasiekiamos** reiškia, kad per jį neveikia:

- gyva telemetrija ir atnaujinimai realiuoju laiku
- MAVLink ryšio būsena
- skrydžio žemėlapis

Kiekvienai užklausai skiriama 30 sekundžių. Lėtame ryšyje dideli puslapiai gali nespėti įsikrauti ir rodomas pranešimas **Baigėsi užklausos laikas. UAVcast gali būti nepasiekiama.** Jei dronas neprisijungęs, matysite **Dronas neprisijungęs. UAVcast sąsaja nepasiekiama.**

> **Būkite atsargūs keisdami tinklo nustatymus per tarpinį serverį**
>
> Tarpinis serveris veikia per paties drono interneto ryšį. Jei pakeisite modemo, tinklo prioriteto ar VPN nustatymus ir dronas praras internetą, kartu nebeveiks ir tarpinis serveris, o taisyti reikės vietoje.

## Atidarymas per VPN

Prijunkite kompiuterį prie organizacijos VPN taip pat, kaip prijungiate antžeminę stotį (žr. [Antžeminės stoties prijungimas](https://docs.uavmatrix.com/lt/fleet-manager/connect-gcs/)). Tada **Atidaryti per VPN** tiesiogiai atidaro drono sąsają su visomis gyvosiomis funkcijomis. Tai geresnis pasirinkimas, jei reikia bet ko, kas viršija vieno nustatymo keitimą.

Source: https://docs.uavmatrix.com/lt/fleet-manager/fleet/remote-uavcast/
