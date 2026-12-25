# Licența UAVcast-Pro nu se activează

> Rezolvați Cheie de licență nevalidă, Numărul maxim de activări a fost atins și Activarea licenței a eșuat în UAVcast-Pro: cheia, internetul, locurile libere și hardware-ul înlocuit.

Introduceți cheia la **Aplicație → Manager de licențe**, apăsați **Validează** și primiți o eroare în loc de **Licența a fost activată cu succes**. Până când o licență este activă pe acest dispozitiv, fiecare pagină vă trimite înapoi la **Aplicație**.

> Aveți nevoie de o licență UAVcast-Pro ca să activați drona. Cumpărați una din magazinul UAVmatrix.
>
> [Cumpărați UAVcast-Pro](https://uavmatrix.com/ro/checkout) · [Vedeți planurile și prețurile](https://uavmatrix.com/ro/products)

![Pagina Aplicație, Manager de licențe cu câmpul pentru cheia de licență, Detaliile licenței și tabelul Dispozitive activate](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/application--license-activated.webp)

*Aplicație → Manager de licențe pe un dispozitiv activat: Detaliile licenței și tabelul Dispozitive activate, cu acest dispozitiv marcat cu eticheta Curent.*

| Ce vedeți | Cauza probabilă | Începeți la |
| --- | --- | --- |
| Cheie de licență nevalidă, sau Format al cheii de licență nevalid | Greșeală de scriere, spații în plus sau o cheie pentru alt produs | [Verificarea 1](https://docs.uavmatrix.com/ro/troubleshooting/license-activation-failed/#check-1) |
| Numărul maxim de activări a fost atins | Toate locurile pentru dispozitive ale cheii sunt ocupate | [Verificarea 2](https://docs.uavmatrix.com/ro/troubleshooting/license-activation-failed/#check-2) |
| Funcționa înainte, dar cere din nou după un card SD nou sau o placă nouă | Dispozitivul este numărat ca dispozitiv nou | [Verificarea 3](https://docs.uavmatrix.com/ro/troubleshooting/license-activation-failed/#check-3) |
| Activarea licenței a eșuat sau nu se întâmplă nimic | Lipsa internetului sau ora greșită pe dispozitiv | [Verificarea 4](https://docs.uavmatrix.com/ro/troubleshooting/license-activation-failed/#check-4) |
| Nu se poate conecta la serviciul de licențe | Serviciul de fundal al UAVcast-Pro nu rulează | [Verificarea 5](https://docs.uavmatrix.com/ro/troubleshooting/license-activation-failed/#check-5) |
| Starea licenței: Expirată | O licență cu durată limitată a expirat | [Verificarea 6](https://docs.uavmatrix.com/ro/troubleshooting/license-activation-failed/#check-6) |

## Verificarea 1: cheia în sine

1. Copiați cheia din e-mailul de comandă sau din contul dumneavoastră de pe [uavmatrix.com](https://uavmatrix.com/) și lipiți-o în câmpul **Cheie de licență**. Scrierea de mână este cea mai frecventă sursă de erori.
2. Asigurați-vă că nu există spații înainte sau după cheie.
3. Apăsați **Validează**.

## Verificarea 2: eliberați un loc pentru dispozitiv

Fiecare licență permite un număr fix de dispozitive (**Dispozitive permise**). Când **Dispozitive rămase** este 0, activarea eșuează cu **Numărul maxim de activări a fost atins. Dezactivează mai întâi alt dispozitiv sau treci la o licență mai mare.**

1. Pe orice dispozitiv unde licența este activă, deschideți **Aplicație → Manager de licențe → Dispozitive activate**.
2. Găsiți dispozitivul pe care nu îl mai folosiți și apăsați **Anulează înregistrarea**. Locul se eliberează imediat.
3. Activați noul dispozitiv.

Dacă nu puteți ajunge la niciun dispozitiv activat, scrieți la **[support@uavmatrix.com](mailto:support@uavmatrix.com)** cu cheia de licență, iar aceștia pot elibera un loc. Pentru locuri suplimentare, cumpărați mai multe dispozitive pentru licență pe [uavmatrix.com](https://uavmatrix.com/).

## Verificarea 3: ați înlocuit cardul SD sau placa

Licența este legată de hardware, inclusiv de dispozitivul de stocare. Un card SD nou, un SSD nou sau o placă nouă se numără ca dispozitiv nou și ocupă un loc nou. Anulați înregistrarea vechii intrări din **Dispozitive activate**, înainte sau după mutare, ca la verificarea 2. **Licența este deja activată pe acest dispozitiv** nu este o eroare: cheia era deja activă aici.

## Verificarea 4: acces la internet și ora

Activarea contactează serverul de licențe UAVmatrix prin HTTPS (portul 443), deci dispozitivul are nevoie de internet funcțional în acel moment.

1. Pe dispozitiv, rulați `curl -I https://uavmatrix.com`. Trebuie să primiți un răspuns HTTP, nu un timeout.
2. Dacă folosiți un modem mobil, verificați că are într-adevăr internet: [Modem conectat, dar fără internet](https://docs.uavmatrix.com/ro/troubleshooting/modem-no-internet/).
3. Verificați data cu `date`. Un dispozitiv cu ceasul greșit nu poate deschide conexiuni HTTPS. Plăcile fără ceas în timp real își iau ora de pe internet după pornire, deci așteptați un minut după pornire și încercați din nou.

## Verificarea 5: nu se poate conecta la serviciul de licențe

Acest mesaj înseamnă că interfața web nu poate ajunge la serviciul de fundal al UAVcast-Pro, nu la internet. Reporniți-l și încercați din nou:

```bash
sudo systemctl restart uavcast-factory
sudo systemctl status uavcast-factory
```

Dacă nu rămâne **active (running)**, [colectați jurnalele](https://docs.uavmatrix.com/ro/troubleshooting/collect-logs/) cu **Manager de licențe** selectat.

## Verificarea 6: licență expirată

Detaliile licenței afișează **Starea licenței:** și **Data expirării:**. O licență expirată trebuie reînnoită pe [uavmatrix.com](https://uavmatrix.com/).

> **Sistem de operare pe 64 de biți**
>
> UAVcast-Pro v6 rulează doar pe un sistem de operare pe 64 de biți. Dacă ați ajuns până aici, sistemul este în regulă; pe un sistem pe 32 de biți, instalatorul se oprește deja cu *No installation candidate*.

## Încă nu funcționează?

[Descărcați jurnalele](https://docs.uavmatrix.com/ro/troubleshooting/collect-logs/) cu **Manager de licențe** selectat. Acestea conțin codul de răspuns de la serverul de licențe, de exemplu `code 550` pentru lipsa locurilor libere. Trimiteți-le împreună cu primele și ultimele patru caractere ale cheii la **[support@uavmatrix.com](mailto:support@uavmatrix.com)**.

Folosiți Fleet Manager? O licență care se activează poate fi refuzată la asociere. Vezi [Codul de asociere nu este valid sau a expirat](https://docs.uavmatrix.com/ro/troubleshooting/pairing-code-invalid/).

Vezi și: [Activarea licenței](https://docs.uavmatrix.com/ro/get-started/license-activation/)

Source: https://docs.uavmatrix.com/ro/troubleshooting/license-activation-failed/
