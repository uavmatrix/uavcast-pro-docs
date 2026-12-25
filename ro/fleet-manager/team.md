# Invitarea echipei

> Invitați piloți, operatori și clienți în organizația dumneavoastră Fleet Manager prin e-mail, schimbați roluri, revocați invitații și transferați proprietatea.

Fiecare persoană se conectează cu propriul cont UAVmatrix și primește un rol în organizația dumneavoastră: **Administrator** sau **Observator** (există exact un singur **Proprietar**). Fleet Manager nu limitează numărul de membri, iar membrii nu consumă licențe. Vezi [Roluri și permisiuni](https://docs.uavmatrix.com/ro/fleet-manager/team/roles-and-permissions/) pentru ce poate face exact fiecare rol.

Toate acestea se fac la **Echipă** (titlul paginii **Gestionarea echipei**). Proprietarii și administratorii pot gestiona membrii. Observatorii văd doar lista membrilor.

![Pagina Gestionarea echipei cu membrii organizației, rolurile și invitațiile în așteptare](https://docs.uavmatrix.com/img/screenshots/fleet-manager/team.webp)

*Gestionarea echipei pentru un operator cu 13 membri: un Proprietar, patru Administratori și opt Observatori.*

## Invitarea unui membru

1. Pe **Echipă**, selectați **Invită membru**.
2. În **Invită un membru în echipă**, introduceți **Adresa de e-mail** a persoanei, alegeți **Organizația** (dacă gestionați mai multe) și **Rolul**: **Administrator** sau **Observator**.
3. Selectați **Trimite invitația**.

![Dialogul Invită un membru în echipă cu câmpuri pentru e-mail, organizație și rol](https://docs.uavmatrix.com/img/screenshots/fleet-manager/team--invite.webp)

*Dialogul Invită un membru în echipă cu Rolul setat pe Observator pentru un contact din partea clientului.*

Fleet Manager trimite prin e-mail un link de invitație. Invitația apare la **Invitații în așteptare** până este acceptată și expiră după **7 zile**. Nu puteți trimite o a doua invitație către o adresă care are deja una în așteptare: revocați mai întâi pe cea veche.

> **Invitați cu adresa de e-mail folosită la cumpărarea licențelor**
>
> Dacă această persoană deține licențe UAVcast-Pro pentru dronele pe care vreți să le asociați, invitați aceeași adresă de e-mail pe care a folosit-o în magazinul UAVmatrix. Fleet Manager potrivește proprietarii licențelor cu membrii după adresa de e-mail. Vezi [Licențele](https://docs.uavmatrix.com/ro/fleet-manager/licenses/).

## Acceptarea unei invitații

Persoana invitată deschide linkul din e-mail. Pagina invitației arată organizația, **Invitație trimisă către** și **Rolul dumneavoastră**, cu o scurtă descriere a acestuia.

- Dacă sunteți deja conectat: selectați **Acceptă invitația**.
- Dacă nu sunteți conectat: selectați **Conectare** sub **Conectați-vă pentru a accepta această invitație**. Utilizatorii noi selectează **Creează cont**, care deschide înregistrarea UAVmatrix cu adresa de e-mail completată, iar apoi revin la invitație.

![Pagina invitației cu numele organizației, e-mailul invitat, descrierea rolului și butonul Acceptă invitația](https://docs.uavmatrix.com/img/screenshots/fleet-manager/invite.webp)

*Pagina invitației așa cum o vede invitatul: Rolul dumneavoastră Observator, acces doar pentru vizualizare la drone și la datele flotei, și Acceptă invitația.*

Dacă pagina afișează **Invitație expirată**, **Invitație deja folosită** sau **Sunteți deja membru**, cereți unui proprietar sau unui administrator o invitație nouă, sau pur și simplu conectați-vă.

## Schimbarea rolului unui membru

Deschideți meniul de lângă un membru și selectați **Schimbă rolul → Administrator** sau **Observator**. Modificarea se aplică imediat; poate fi nevoie ca persoana să reîncarce pagina ca s-o vadă. Administratorii pot schimba rolul altor administratori. Nimeni nu poate schimba rolul Proprietarului: în schimb, [transferați proprietatea](https://docs.uavmatrix.com/ro/fleet-manager/team/#transfer-ownership).

![Meniul membrului cu Schimbă rolul, Transferă proprietatea și Elimină membrul](https://docs.uavmatrix.com/img/screenshots/fleet-manager/team--member-menu.webp)

*Meniul membrului deschis de Proprietar, cu Schimbă rolul, Transferă proprietatea și Elimină membrul.*

## Eliminarea unui membru sau revocarea unei invitații

- **Eliminați un membru:** deschideți meniul membrului și selectați **Elimină membrul**. Își pierde accesul imediat. Proprietarul nu poate fi eliminat.
- **Revocați o invitație:** la **Invitații în așteptare**, selectați **Revocă**. Linkul nu mai funcționează.

> **Fără pas de confirmare**
>
> **Elimină membrul** și **Transferă proprietatea** acționează imediat ce le selectați. Verificați numele înainte să faceți clic.

Eliminarea unui membru nu afectează dronele. Dar dacă acea persoană deține licențele dronelor pe care vreți să le asociați ulterior, asocierea acestora va eșua până când persoana redevine membru.

## Transferul proprietății

Doar proprietarul poate face acest lucru. Deschideți meniul membrului care ar trebui să preia și selectați **Transferă proprietatea**. Acel membru devine **Proprietar**, iar dumneavoastră deveniți **Administrator**.

Folosiți această procedură când persoana care a configurat organizația pleacă sau înainte să vă ștergeți contul UAVmatrix: Fleet Manager nu șterge un cont care mai deține o organizație.

## Lucrul cu clienții și partenerii

Un utilizator poate fi membru în oricâte organizații, cu un rol diferit în fiecare. Configurări tipice:

- **Furnizor de servicii:** personalul dumneavoastră este Administrator în organizația dumneavoastră. Fiecare client primește rolul Observator, ca să-și urmărească zborurile în timp real pe hartă.
- **Subcontractor:** un partener vă invită pilotul ca Administrator în organizația sa. Pilotul comută între ambele cu selectorul de organizație.

Source: https://docs.uavmatrix.com/ro/fleet-manager/team/
