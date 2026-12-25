# Utilizatori și acces

> Protejați interfața web UAVcast-Pro cu autentificare de administrator, adăugați utilizatori cu acces doar la citire, care pot urmări telemetria și video-ul, dar nu pot controla drona, și schimbați sau resetați parolele.

O instalare nouă de UAVcast-Pro nu are utilizatori și nici autentificare: oricine poate deschide interfața web are drepturi depline de administrator. Adăugați un utilizator administrator ca să activați autentificarea. După aceea, puteți adăuga utilizatori cu **Doar citire** pentru observatori, clienți sau operatori de sarcină utilă, care trebuie să vadă totul, dar nu pot modifica nimic. Deschideți **Administrare → Utilizatori**.

![Pagina Utilizatori, cu dialogul Adaugă utilizator nou deschis, cu câmpurile pentru nume de utilizator, parolă, confirmarea parolei și rol](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/users.webp)

*Administrare → Utilizatori, cu dialogul Adaugă utilizator nou deschis.*

## Activarea autentificării

1. Mergeți la **Utilizatori** și selectați **Adaugă utilizator**.
2. Introduceți un **Nume de utilizator** (cel puțin 3 caractere), o **Parolă** (cel puțin 6 caractere) și **Confirmă parola**.
3. Selectați **Creează utilizator**. Primul utilizator este întotdeauna **Administrator** (*Primul utilizator trebuie să fie administrator*).

De acum, fiecare vizitator primește o pagină de autentificare. O autentificare durează 7 zile în acel browser sau până selectați **Deconectare** din meniul utilizatorului din partea de jos a barei laterale.

> **Interfața web folosește HTTP simplu**
>
> Autentificările și setările circulă necriptate. Asta este în regulă în propria rețea locală sau într-un [VPN](https://docs.uavmatrix.com/ro/uavcast-pro/connectivity/vpn/), dar nu redirecționați niciodată portul interfeței web către internet.

## Roluri

| Poate… | **Administrator** | **Doar citire** |
| --- | --- | --- |
| Vedea paginile Panou de control, Fluxuri de date, Controler de zbor, Harta de zbor, Stații la sol și Cameră | Da | Da |
| Urmări video-ul și telemetria în direct, vedea panourile și înregistrările | Da | Da |
| Schimba orice setare | Da | Nu |
| Arma, dezarma, schimba modul de zbor sau porni ori șterge misiuni | Da | Nu |
| Porni sau opri înregistrările | Da | Nu |
| Deschide Modem, Rețea privată virtuală, DNS dinamic, Rețele, Gestionarea flotei, Utilizatori și Aplicație | Da | Nu (ascunse) |

Nu puteți crea un utilizator **Doar citire** înainte să existe un administrator (*Mai întâi creează un utilizator administrator, înainte de a adăuga utilizatori cu acces doar la citire*).

Utilizatorii web cu acces doar la citire sunt altceva decât comutatorul **Doar citire** de la o destinație de stație de sol, care blochează comenzile venite de la un program de stație de sol. Vezi [Stații la sol](https://docs.uavmatrix.com/ro/uavcast-pro/ground-stations/).

## Schimbarea parolei

Selectați **Schimbă parola**, introduceți **Parola actuală** și **Parolă nouă** de două ori, apoi selectați **Actualizează parola**. Parolele sunt stocate ca hash-uri bcrypt.

## Ștergerea unui utilizator

Selectați **Șterge** de pe rândul utilizatorului și confirmați.

- Nu vă puteți șterge propriul cont cât timp există alți utilizatori.
- Ștergerea **ultimului** utilizator dezactivează din nou autentificarea: *După ștergere, aplicația va fi deschisă fără autentificare până când se creează un utilizator nou.*

## Ați uitat parola de administrator

Nu există un link de resetare, pentru că drona nu are e-mail, iar recuperarea parolei nu se face singur.

- Dacă alt administrator se mai poate autentifica, acesta vă poate șterge utilizatorul din **Utilizatori** și îl poate crea din nou.
- Dacă niciun utilizator cu rol de administrator nu se mai poate autentifica, contactați suportul la **[support@uavmatrix.com](mailto:support@uavmatrix.com)**. Includeți cheia de licență (sau e-mailul cu care ați cumpărat-o), numele gazdei dispozitivului, așa cum apare la **Aplicație → Manager de licențe → Dispozitive activate**, versiunea UAVcast-Pro și dacă puteți ajunge la dispozitiv prin SSH.

Source: https://docs.uavmatrix.com/ro/uavcast-pro/users/
