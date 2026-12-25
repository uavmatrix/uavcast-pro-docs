# Role a oprávnění

> Přesná matice oprávnění rolí Vlastník, Správce a Pozorovatel ve Fleet Manageru: párování, letové příkazy, terminál, mise, VPN a tým.

Fleet Manager má tři role, nastavené pro každou organizaci. Člověk může být správcem v jedné organizaci a pozorovatelem v jiné.

| Role | Stručně |
| --- | --- |
| **Vlastník** | Vše, co smí správce, plus smazání organizace a převod vlastnictví. Přesně jeden na organizaci: osoba, která ji založila, nebo ten, komu bylo vlastnictví převedeno. |
| **Správce** | Řídí flotilu: páruje a odebírá drony, posílá příkazy, otevírá terminál, plánuje a nahrává mise, spravuje VPN a přiřazení streamů a řídí tým. |
| **Pozorovatel** | Jen čtení. Vidí přehled, flotilu, živou mapu, historii letů, mise, síť a tým, ale nic nemění a nezadává příkazy. |

Nové členy se zvou jako správci nebo pozorovatelé. Roli vlastníka lze předat jen funkcí [Převést vlastnictví](https://docs.uavmatrix.com/cs/fleet-manager/team/#transfer-ownership).

## Matice oprávnění

Matice vychází z pravidel oprávnění, která Fleet Manager vynucuje na serveru, takže skryté tlačítko nikdy není jedinou překážkou.

| Akce | Vlastník | Správce | Pozorovatel |
| --- | --- | --- | --- |
| **Flotila a drony** |  |  |  |
| Zobrazení přehledu, seznamu flotily, stránek dronů a živé mapy | ✓ | ✓ | ✓ |
| Přehrávání historie letů | ✓ | ✓ | ✓ |
| Ukládání, přejmenování a mazání pojmenovaných letů | ✓ | ✓ | – |
| Spárování dronu (**Spárovat zařízení**) | ✓ | ✓ | – |
| Přejmenování dronu, změna jeho barvy na mapě | ✓ | ✓ | – |
| Odebrání dronu | ✓ | ✓ | – |
| **Příkazy** |  |  |  |
| Změna letového režimu, RTL, Loiter, Kružnice | ✓ | ✓ | – |
| Armování, odarmování, vynucené armování | ✓ | ✓ | – |
| Předletová kalibrace | ✓ | ✓ | – |
| Spuštění, zastavení a načtení misí na dronu | ✓ | ✓ | – |
| Restart nebo vypnutí palubního počítače | ✓ | ✓ | – |
| SSH **Terminál** na stránce dronu | ✓ | ✓ | – |
| **Otevřít přes proxy** (webové rozhraní UAVcast-Pro přes Fleet Manager) | ✓ | ✓ | – |
| **Mise** |  |  |  |
| Zobrazení uložených misí | ✓ | ✓ | ✓ |
| Vytváření, úprava a mazání misí | ✓ | ✓ | – |
| **Nahrát do dronu** | ✓ | ✓ | – |
| **Síť a VPN** |  |  |  |
| Zobrazení stránky Síť, zařízení a přiřazení streamů | ✓ | ✓ | ✓ |
| Zobrazení ověřovacího klíče VPN a **Příkaz pro připojení GCS** | ✓ | ✓ | – |
| Zapnutí VPN, generování ověřovacích klíčů, **Odeslat do dronu** | ✓ | ✓ | – |
| Přejmenování, změna typu nebo odebrání zařízení VPN | ✓ | ✓ | – |
| Přidání, pozastavení nebo odebrání přiřazení streamů | ✓ | ✓ | – |
| Smazání sítě VPN | ✓ | ✓ | – |
| **Tým** |  |  |  |
| Zobrazení členů a rolí | ✓ | ✓ | ✓ |
| Pozvání členů (jako správce nebo pozorovatel) | ✓ | ✓ | – |
| Změna role člena (kromě role vlastníka) | ✓ | ✓ | – |
| Odebrání členů (kromě vlastníka), zrušení pozvánek | ✓ | ✓ | – |
| Převod vlastnictví | ✓ | – | – |
| **Organizace a nastavení** |  |  |  |
| Přejmenování organizace a úprava jejího popisu | ✓ | ✓ | – |
| Změna uchovávání telemetrie, promazání nebo smazání historie | ✓ | ✓ | – |
| Smazání organizace | ✓ | – | – |
| **Všichni** |  |  |  |
| Použití FleetBotu, vytváření a zavírání vlastních požadavků na podporu | ✓ | ✓ | ✓ |
| Úprava vlastního profilu (v účtu UAVmatrix) | ✓ | ✓ | ✓ |

> **Správci mohou spravovat jiné správce**
>
> Správce může pozvat nové správce, degradovat jiného správce na pozorovatele a odebrat ostatní správce. Roli správce přidělujte jen lidem, kterým byste svěřili celou flotilu. Vlastník je jediný člen, kterého správce nemůže změnit.

> **Co vidí pozorovatelé**
>
> Pozorovatelé vidí stejné stránky bez ovládacích prvků. Ovládací panel dronu ukazuje pozorovateli živý stav a logy, ale žádná tlačítka pro letový režim, misi nebo armování a žádnou záložku Terminál. Na stránce **Síť** pozorovatelé nevidí ověřovací klíč VPN: *Ověřovací klíč VPN vidí pouze vlastníci a správci.* Fleet Manager navíc kontroluje každý příkaz na serveru, takže pozorovatel žádný příkaz nepošle ani jinou cestou.

## Výběr rolí pro firemní flotilu

| Osoba | Doporučená role |
| --- | --- |
| Vedoucí flotily nebo provozu | Vlastník (jeden člověk) |
| Piloti, technici, osoba, která páruje nové drony | Správce |
| Zákazníci sledující svou zakázku živě, vedení, auditoři | Pozorovatel |
| Dodavatelé, kteří mají létat s vašimi drony | Správce, odebraný po skončení zakázky |

## Není to role: superadministrátor

Zaměstnanci UAVmatrix mají zvláštní podpůrnou roli napříč všemi organizacemi. Používá se pro úkoly podpory, například pro [přidání dalších e-mailů k licencím](https://docs.uavmatrix.com/cs/fleet-manager/licenses/#licenses-bought-with-another-email) k účtu. Není součástí vaší organizace a nelze ji přidělit.

Source: https://docs.uavmatrix.com/cs/fleet-manager/team/roles-and-permissions/
