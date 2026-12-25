# Roluri și permisiuni

> Matricea exactă de permisiuni pentru rolurile Proprietar, Administrator și Observator din Fleet Manager: asociere, comenzi de zbor, terminal, misiuni, VPN și echipă.

Fleet Manager are trei roluri, stabilite pe organizație. O persoană poate fi Administrator într-o organizație și Observator în alta.

| Rol | Pe scurt |
| --- | --- |
| **Proprietar** | Tot ce poate face un Administrator, plus ștergerea organizației și transferul proprietății. Exact unul pe organizație: persoana care a creat-o sau cea către care a fost transferată proprietatea. |
| **Administrator** | Conduce flota: asociază și elimină drone, trimite comenzi, deschide terminalul, planifică și încarcă misiuni, gestionează VPN-ul și atribuirile de fluxuri și gestionează echipa. |
| **Observator** | Doar citire. Vede panoul de control, flota, harta în timp real, istoricul zborurilor, misiunile, rețeaua și echipa, dar nu poate modifica sau comanda nimic. |

Membrii noi sunt invitați ca Administrator sau Observator. Rolul de Proprietar se schimbă doar prin [Transferă proprietatea](https://docs.uavmatrix.com/ro/fleet-manager/team/#transfer-ownership).

## Matricea de permisiuni

Matricea provine din regulile de permisiuni pe care Fleet Manager le aplică pe server, așa că un buton ascuns nu este niciodată singura piedică.

| Acțiune | Proprietar | Administrator | Observator |
| --- | --- | --- | --- |
| **Flotă și drone** |  |  |  |
| Vezi panoul de control, lista flotei, paginile dronelor și harta în timp real | ✓ | ✓ | ✓ |
| Urmărește redarea istoricului zborurilor | ✓ | ✓ | ✓ |
| Salvează, redenumește și șterge zborurile cu nume | ✓ | ✓ | – |
| Asociază o dronă (**Asociază dispozitiv**) | ✓ | ✓ | – |
| Redenumește o dronă, schimbă culoarea ei pe hartă | ✓ | ✓ | – |
| Elimină o dronă | ✓ | ✓ | – |
| **Comenzi** |  |  |  |
| Schimbă modul de zbor, RTL, Loiter, Cerc | ✓ | ✓ | – |
| Armează, dezarmează, armare forțată | ✓ | ✓ | – |
| Calibrare pre-zbor | ✓ | ✓ | – |
| Pornește, oprește și citește misiunile de pe o dronă | ✓ | ✓ | – |
| Repornește sau oprește calculatorul companion | ✓ | ✓ | – |
| **Terminal** SSH pe pagina dronei | ✓ | ✓ | – |
| **Deschide prin proxy** (interfața web UAVcast-Pro prin Fleet Manager) | ✓ | ✓ | – |
| **Misiuni** |  |  |  |
| Vezi misiunile salvate | ✓ | ✓ | ✓ |
| Creează, editează și șterge misiuni | ✓ | ✓ | – |
| **Încarcă pe dronă** | ✓ | ✓ | – |
| **Rețea și VPN** |  |  |  |
| Vezi pagina Rețea, dispozitivele și atribuirile de fluxuri | ✓ | ✓ | ✓ |
| Vezi cheia de autentificare VPN și **Comanda de conectare GCS** | ✓ | ✓ | – |
| Activează VPN-ul, generează chei de autentificare, **Trimite pe dronă** | ✓ | ✓ | – |
| Redenumește, schimbă tipul sau elimină dispozitivele VPN | ✓ | ✓ | – |
| Adaugă, pune pe pauză sau elimină atribuiri de fluxuri | ✓ | ✓ | – |
| Șterge rețeaua VPN | ✓ | ✓ | – |
| **Echipă** |  |  |  |
| Vezi membrii și rolurile | ✓ | ✓ | ✓ |
| Invită membri (ca Administrator sau Observator) | ✓ | ✓ | – |
| Schimbă rolul unui membru (cu excepția Proprietarului) | ✓ | ✓ | – |
| Elimină membri (cu excepția Proprietarului), revocă invitații | ✓ | ✓ | – |
| Transferă proprietatea | ✓ | – | – |
| **Organizație și setări** |  |  |  |
| Redenumește organizația, editează descrierea ei | ✓ | ✓ | – |
| Schimbă păstrarea telemetriei, șterge istoricul vechi sau tot istoricul | ✓ | ✓ | – |
| Șterge organizația | ✓ | – | – |
| **Toată lumea** |  |  |  |
| Folosește FleetBot, creează și închide propriile tichete de suport | ✓ | ✓ | ✓ |
| Editează propriul profil (în contul UAVmatrix) | ✓ | ✓ | ✓ |

> **Administratorii pot gestiona alți administratori**
>
> Un Administrator poate invita noi Administratori, poate retrograda un alt Administrator la Observator și poate elimina alți Administratori. Acordați rolul de Administrator doar persoanelor în care aveți încredere pentru întreaga flotă. Proprietarul este singurul membru pe care un Administrator nu îl poate modifica.

> **Ce vede un Observator**
>
> Observatorii văd aceleași pagini, fără comenzi. Panoul de control dronă îi arată unui Observator starea în timp real și jurnalele, dar nu și butoanele pentru modul de zbor, misiune sau armare și nici fila Terminal. Pe **Rețea**, Observatorii nu văd cheia de autentificare VPN: *Doar proprietarii și administratorii pot vedea cheia de autentificare VPN.* Fleet Manager verifică și el fiecare comandă pe server, așa că un Observator nu poate trimite una pe alte căi.

## Alegerea rolurilor pentru o flotă comercială

| Persoană | Rol recomandat |
| --- | --- |
| Managerul flotei sau al operațiunilor | Proprietar (o singură persoană) |
| Piloți, tehnicieni, persoana care asociază noile aeronave | Administrator |
| Clienții care urmăresc lucrarea în timp real, conducerea, auditorii | Observator |
| Contractorii care trebuie să zboare cu dronele dumneavoastră | Administrator, eliminat la finalul lucrării |

## Nu este un rol: super administrator

Angajații UAVmatrix au un rol separat de suport în toate organizațiile. Este folosit pentru sarcini de suport, precum [adăugarea de adrese de e-mail suplimentare pentru licențe](https://docs.uavmatrix.com/ro/fleet-manager/licenses/#licenses-bought-with-another-email) la un cont. Nu face parte din organizația dumneavoastră și nu poate fi atribuit.

Source: https://docs.uavmatrix.com/ro/fleet-manager/team/roles-and-permissions/
