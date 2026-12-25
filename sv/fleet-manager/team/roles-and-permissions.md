# Roller och behörigheter

> Den exakta behörighetsmatrisen för Fleet Managers roller Ägare, Admin och Betraktare: parkoppling, flygkommandon, terminal, uppdrag, VPN och team.

Fleet Manager har tre roller, som sätts per organisation. En person kan vara Admin i en organisation och Betraktare i en annan.

| Roll | Kort sagt |
| --- | --- |
| **Ägare** | Allt en Admin kan göra, plus att radera organisationen och överföra ägarskapet. Exakt en per organisation: den som skapade den, eller den som ägarskapet överfördes till. |
| **Admin** | Sköter flottan: parkopplar och tar bort drönare, skickar kommandon, öppnar terminalen, planerar och laddar upp uppdrag, hanterar VPN och strömbindningar samt hanterar teamet. |
| **Betraktare** | Skrivskyddad. Ser instrumentpanelen, flottan, live-kartan, flyghistoriken, uppdrag, nätverk och teamet, men kan inte ändra eller styra något. |

Nya medlemmar bjuds in som Admin eller Betraktare. Ägarrollen byter bara ägare via [Överför ägarskap](https://docs.uavmatrix.com/sv/fleet-manager/team/#transfer-ownership).

## Behörighetsmatris

Matrisen kommer från de behörighetsregler Fleet Manager tillämpar på servern, så en dold knapp är aldrig det enda som hindrar åtgärden.

| Åtgärd | Ägare | Admin | Betraktare |
| --- | --- | --- | --- |
| **Flotta och drönare** |  |  |  |
| Se instrumentpanelen, flottlistan, drönarsidor och live-kartan | ✓ | ✓ | ✓ |
| Titta på uppspelning av flyghistorik | ✓ | ✓ | ✓ |
| Spara, byta namn på och ta bort namngivna flygningar | ✓ | ✓ | – |
| Parkoppla en drönare (**Parkoppla enhet**) | ✓ | ✓ | – |
| Byta namn på en drönare, ändra dess kartfärg | ✓ | ✓ | – |
| Ta bort en drönare | ✓ | ✓ | – |
| **Kommandon** |  |  |  |
| Ändra flygläge, RTL, Loiter, Cirkel | ✓ | ✓ | – |
| Armera, avarmera, tvinga armering | ✓ | ✓ | – |
| Kalibrering före flygning | ✓ | ✓ | – |
| Starta, stoppa och läsa uppdrag i en drönare | ✓ | ✓ | – |
| Starta om eller stänga av följdatorn | ✓ | ✓ | – |
| SSH-**Terminal** på drönarsidan | ✓ | ✓ | – |
| **Öppna via proxy** (UAVcast-Pro:s webbgränssnitt via Fleet Manager) | ✓ | ✓ | – |
| **Uppdrag** |  |  |  |
| Se sparade uppdrag | ✓ | ✓ | ✓ |
| Skapa, redigera och ta bort uppdrag | ✓ | ✓ | – |
| **Ladda upp till drönaren** | ✓ | ✓ | – |
| **Nätverk och VPN** |  |  |  |
| Se nätverkssidan, enheter och strömbindningar | ✓ | ✓ | ✓ |
| Se VPN-autentiseringsnyckeln och **Anslutningskommando för GCS** | ✓ | ✓ | – |
| Aktivera VPN, skapa autentiseringsnycklar, **Skicka till drönaren** | ✓ | ✓ | – |
| Byta namn på, ändra typ av eller ta bort VPN-enheter | ✓ | ✓ | – |
| Lägga till, pausa eller ta bort strömbindningar | ✓ | ✓ | – |
| Ta bort VPN-nätverket | ✓ | ✓ | – |
| **Team** |  |  |  |
| Se medlemmar och roller | ✓ | ✓ | ✓ |
| Bjuda in medlemmar (som Admin eller Betraktare) | ✓ | ✓ | – |
| Ändra en medlems roll (utom ägarens) | ✓ | ✓ | – |
| Ta bort medlemmar (utom ägaren), återkalla inbjudningar | ✓ | ✓ | – |
| Överföra ägarskap | ✓ | – | – |
| **Organisation och inställningar** |  |  |  |
| Byta namn på organisationen, redigera dess beskrivning | ✓ | ✓ | – |
| Ändra lagringstid för telemetri, gallra eller ta bort historik | ✓ | ✓ | – |
| Ta bort organisationen | ✓ | – | – |
| **Alla** |  |  |  |
| Använda FleetBot, skapa och stänga egna supportärenden | ✓ | ✓ | ✓ |
| Redigera egen profil (i UAVmatrix-kontot) | ✓ | ✓ | ✓ |

> **Admins kan hantera andra admins**
>
> En Admin kan bjuda in nya admins, sänka en annan admin till Betraktare och ta bort andra admins. Ge bara rollen Admin till personer du litar på med hela flottan. Ägaren är den enda medlem som en Admin inte kan ändra.

> **Vad betraktare ser**
>
> Betraktare får samma sidor, utan kontrollerna. Kontrollpanelen för drönare visar för en betraktare live-status och loggar, men inga knappar för flygläge, uppdrag eller armering och ingen flik Terminal. På **Nätverk** ser betraktare inte VPN-autentiseringsnyckeln: *Endast ägare och admins kan se VPN-autentiseringsnyckeln.* Fleet Manager kontrollerar dessutom varje kommando på servern, så en betraktare kan inte skicka ett på annat sätt.

## Välja roller för en företagsflotta

| Person | Föreslagen roll |
| --- | --- |
| Flotte- eller driftchef | Ägare (en person) |
| Piloter, tekniker, den som parkopplar nya ramar | Admin |
| Kunder som följer sitt uppdrag live, ledning, revisorer | Betraktare |
| Entreprenörer som ska flyga era drönare | Admin, borttagen när uppdraget är slut |

## Inte en roll: superadmin

UAVmatrix-personal har en separat supportroll över alla organisationer. Den används för supportuppgifter, till exempel att [lägga till extra licens-e-postadresser](https://docs.uavmatrix.com/sv/fleet-manager/licenses/#licenses-bought-with-another-email) på ett konto. Den ingår inte i din organisation och kan inte tilldelas.

Source: https://docs.uavmatrix.com/sv/fleet-manager/team/roles-and-permissions/
