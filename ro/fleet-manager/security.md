# Securitate și confidențialitate

> Cum protejează Fleet Manager dronele cu certificate TLS pentru fiecare dronă, izolează organizațiile în VPN-uri WireGuard private, aplică rolurile și stochează datele.

Această pagină este pentru cei care trebuie să aprobe Fleet Manager: responsabilii cu securitatea, administratorii IT și managerii de operațiuni.

## Conexiunea dronei

- **Certificate de client pentru fiecare dronă.** La asociere, Fleet Manager emite fiecărei drone propriul certificat TLS de client. Drona îl folosește ca să se conecteze la brokerul MQTT al Fleet Manager, pe portul **8883**, singurul punct public de ascultare al brokerului. Nu există o parolă comună.
- **Fiecare dronă poate folosi doar propriile teme.** Identitatea din certificat este ID-ul dispozitivului dronei, iar brokerul îi permite unei drone să publice și să se aboneze doar la propriile teme. O dronă compromisă nu poate citi sau comanda alta.
- **Doar conexiuni de ieșire.** Dronele se conectează spre Fleet Manager. Nu deschideți porturi de intrare pe dronă sau în rețeaua ei.
- **Fereastră scurtă de asociere.** Codurile de asociere sunt 8 cifre aleatoare, valabile 5 minute și folosibile o singură dată. Verificările codurilor sunt limitate în timp (10 verificări și 5 încercări de asociere per utilizator pe minut). Certificatul dronei și cheia VPN sunt livrate doar până când drona se conectează prima dată, și niciodată mai târziu de 15 minute după expirarea codului.
- **Actualizări ale certificatelor.** Când Fleet Manager întărește schema de certificate, dronele mai vechi primesc marcajul **Reasociere necesară**, în loc să fie acceptate automat.

## VPN privat pentru fiecare organizație

- Fiecare organizație primește propria rețea pe serverul VPN al Fleet Manager (`vpn-connect.uavmatrix.com`), un server de control compatibil cu Tailscale, găzduit propriu. Traficul dintre dispozitive este criptat de la un capăt la altul cu WireGuard. Dispozitivele unei organizații nu pot vedea dispozitivele altei organizații: serverul VPN aplică o regulă separată de acces pentru fiecare organizație. Dacă Fleet Manager nu poate confirma această izolare, ascunde cheia de autentificare (*Izolarea VPN nu a putut fi verificată, deci cheia de autentificare este ascunsă.*), în loc să elibereze o cheie.
- Alăturarea necesită o cheie de autentificare pe care o pot crea doar Proprietarii și Administratorii. Cheile expiră după 90 de zile. Dronele primesc cheia automat la asociere sau cu **Trimite pe dronă**, și doar cu acordul unui Proprietar sau Administrator.
- Eliminarea unui dispozitiv din **Rețea** îl scoate de pe serverul VPN.

## Controlul accesului

- Conectarea se face prin contul UAVmatrix. Fleet Manager nu stochează parole.
- Trei roluri pe organizație (Proprietar, Administrator, Observator), aplicate pe server pentru fiecare acțiune. Consultați [Roluri și permisiuni](https://docs.uavmatrix.com/ro/fleet-manager/team/roles-and-permissions/).
- Terminalul SSH și accesul de la distanță la UAVcast-Pro sunt limitate la Proprietari și Administratori.
- Linkurile de invitație sunt criptate, pot fi folosite o singură dată și expiră după 7 zile.
- UAVmatrix poate suspenda conturi sau organizații care încalcă termenii. Utilizatorii suspendați văd **Cont suspendat** sau **Organizație suspendată**, cu motivul și un contact de suport.

## Datele pe care le stochează Fleet Manager

| Date | Păstrate |
| --- | --- |
| Telemetria (poziție, altitudine, viteză, direcție, baterie, mod, stare de armare, GPS, starea serviciilor), o dată pe secundă | Conform setării de păstrare a organizației: între 7 zile și 1 an (implicit 1 an). Compactată după 7 zile. Ștearsă când drona este eliminată. |
| Nume de zboruri salvate și intervale de timp | Până la ștergere sau până la eliminarea dronei |
| Comenzile trimise dronelor, cu persoana care le-a trimis | Până la eliminarea dronei |
| Jurnalul de activitate (cine a asociat, eliminat, invitat sau schimbat roluri) | Se păstrează când dronele sau membrii sunt eliminați |
| Misiuni | Până la ștergere sau până la ștergerea organizației |
| Tichetele de suport și capturile de ecran | Păstrate pentru suport |

Fleet Manager nu stochează video. Video și MAVLink către stațiile de sol circulă prin VPN între dispozitive, iar Fleet Manager nu le înregistrează.

Terminalul și proxy-ul de la distanță către UAVcast-Pro trec prin conexiunea criptată a Fleet Manager către dronă; conținutul lor nu este stocat.

Traficul VPN merge direct între dispozitive când rețelele permit. Când nu permit (de exemplu în spatele unui NAT strict sau al unui operator mobil), trece pe serverele publice de releu (DERP) ale Tailscale. Traficul rămâne criptat de la un capăt la altul cu WireGuard în ambele cazuri; UAVmatrix nu administrează un releu.

## Terți

- **Hărți:** plăcile hărții vin de la Esri; stratul spațiului aerian vine de la OpenAIP, prin Fleet Manager.
- **FleetBot:** mesajele din chat sunt trimise la Anthropic pentru a genera răspunsuri. Nimic altceva din organizație nu este trimis. Consultați [Suport și FleetBot](https://docs.uavmatrix.com/ro/fleet-manager/support/#ask-fleetbot).
- **Analiza utilizării produsului și rapoartele de erori:** Fleet Manager folosește PostHog pentru analiza utilizării, de exemplu ce pagini se deschid și ce butoane se folosesc, și pentru a raporta erorile aplicației.

Source: https://docs.uavmatrix.com/ro/fleet-manager/security/
