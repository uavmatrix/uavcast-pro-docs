# Bezpečnosť a súkromie

> Ako Fleet Manager zabezpečuje drony certifikátmi TLS pre každý dron, izoluje organizácie v súkromných sieťach WireGuard, vynucuje roly a ukladá údaje.

Táto stránka je určená ľuďom, ktorí musia schváliť Fleet Manager: bezpečnostným pracovníkom a vedúcim IT a prevádzky.

## Pripojenie dronu

- **Klientske certifikáty pre každý dron.** Pri párovaní Fleet Manager vydá každému dronu vlastný klientsky certifikát TLS. Dron ho používa na pripojenie k sprostredkovateľovi MQTT na porte **8883**, ktorý je jediným verejne dostupným portom sprostredkovateľa. Nepoužíva sa žiadne spoločné heslo.
- **Každý dron používa iba svoje témy.** Identita certifikátu je ID zariadenia dronu a sprostredkovateľ dovolí dronu publikovať a odoberať iba pod vlastnými témami. Jeden kompromitovaný dron nemôže čítať ani ovládať iný.
- **Iba odchádzajúce spojenia.** Drony sa pripájajú smerom von k Fleet Manageru. Na dron ani jeho sieť neotvárate žiadne prichádzajúce porty.
- **Krátke okno na párovanie.** Párovacie kódy majú 8 náhodných číslic, platia 5 minút a dajú sa použiť iba raz. Kontroly kódu sú obmedzené (10 kontrol a 5 pokusov o párovanie na používateľa za minútu). Certifikát dronu a kľúč VPN sa vydajú len dovtedy, kým sa dron prvýkrát nepripojí, a najneskôr 15 minút po vypršaní kódu.
- **Aktualizácie certifikátov.** Keď Fleet Manager sprísni schému certifikátov, staršie drony sa označia **Treba znova spárovať** namiesto toho, aby sa im potichu dôverovalo.

## Súkromná VPN pre každú organizáciu

- Každá organizácia má vlastnú sieť na VPN serveri Fleet Manageru (`vpn-connect.uavmatrix.com`), vlastnom riadiacom serveri kompatibilnom s Tailscale. Premávka medzi zariadeniami je end-to-end šifrovaná cez WireGuard. Zariadenia jednej organizácie nevidia zariadenia inej: VPN server vynucuje samostatné pravidlo prístupu pre každú organizáciu. Ak Fleet Manager nevie túto izoláciu potvrdiť, autentifikačný kľúč skryje (*Izoláciu VPN nebolo možné overiť, preto je autentifikačný kľúč skrytý.*) a nevydá ho.
- Na pripojenie je potrebný autentifikačný kľúč, ktorý môžu vytvoriť iba vlastníci a správcovia. Kľúče vypršia po 90 dňoch. Drony dostanú kľúč automaticky pri párovaní alebo pri **Odoslať do dronu**, a iba so súhlasom vlastníka alebo správcu.
- Odstránenie zariadenia v **Sieť** ho odstráni aj zo servera VPN.

## Riadenie prístupu

- Prihlasovanie ide cez váš účet UAVmatrix. Fleet Manager neukladá heslá.
- Tri roly pre každú organizáciu (Vlastník, Správca, Pozorovateľ), vynucované na serveri pri každej akcii. Pozri [Roly a oprávnenia](https://docs.uavmatrix.com/sk/fleet-manager/team/roles-and-permissions/).
- Terminál SSH a vzdialený prístup k UAVcast-Pro sú obmedzené na vlastníkov a správcov.
- Odkazy na pozvánky sú šifrované, dajú sa použiť raz a platia 7 dní.
- UAVmatrix môže pozastaviť účty alebo organizácie, ktoré porušujú podmienky. Pozastavení používatelia uvidia **Účet je pozastavený** alebo **Organizácia je pozastavená** s dôvodom a kontaktom na podporu.

## Údaje, ktoré Fleet Manager ukladá

| Údaje | Uchovávanie |
| --- | --- |
| Telemetria (poloha, výška, rýchlosť, kurz, batéria, režim, stav armovania, GPS, stav služieb), raz za sekundu | Podľa nastavenia uchovávania organizácie: 7 dní až 1 rok (predvolene 1 rok). Po 7 dňoch sa komprimujú. Vymažú sa pri odstránení dronu. |
| Uložené názvy letov a časové rozsahy | Kým sa nevymažú alebo kým sa dron neodstráni |
| Príkazy odoslané dronom, s tým, kto ich odoslal | Kým sa dron neodstráni |
| Záznam aktivity (kto spároval, odstránil, pozval alebo zmenil roly) | Zachová sa pri odstránení dronov alebo členov |
| Misie | Kým sa nevymažú, alebo kým sa neodstráni organizácia |
| Tikety podpory a ich snímky obrazovky | Uchovávajú sa pre podporu |

Fleet Manager neukladá video. Video a MAVLink do pozemných staníc putujú cez VPN medzi vašimi zariadeniami a Fleet Manager ich nenahráva.

Terminál a vzdialený proxy server UAVcast-Pro prechádzajú šifrovaným spojením Fleet Manageru k dronu; ich obsah sa neukladá.

Premávka VPN ide priamo medzi vašimi zariadeniami, keď to siete dovolia. Keď nie (napríklad za prísnym NAT alebo u mobilného operátora), prejde cez verejné relé servery Tailscale (DERP). Premávka zostáva end-to-end šifrovaná cez WireGuard v oboch prípadoch; UAVmatrix relé neprevádzkuje.

## Tretie strany

- **Mapy:** mapové dlaždice poskytuje Esri; vrstvu vzdušného priestoru z OpenAIP cez Fleet Manager.
- **FleetBot:** správy v chate sa posielajú spoločnosti Anthropic na vytvorenie odpovedí. Nič iné z vašej organizácie sa neposiela. Pozri [Podpora a FleetBot](https://docs.uavmatrix.com/sk/fleet-manager/support/#ask-fleetbot).
- **Analytika produktu a hlásenia chýb:** Fleet Manager používa PostHog na analytiku používania, napríklad ktoré stránky sa otvárajú a ktoré tlačidlá sa používajú, a na hlásenie chýb aplikácie.

Source: https://docs.uavmatrix.com/sk/fleet-manager/security/
