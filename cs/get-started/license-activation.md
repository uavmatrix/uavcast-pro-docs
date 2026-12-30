# Licence a aktivace

> Jak koupit licenci UAVcast-Pro, aktivovat ji na dronu, zkontrolovat místa pro zařízení, licenci prodloužit a přesunout ji na nové Raspberry Pi nebo SD kartu odregistrováním starého zařízení.

Každý dron potřebuje aktivovaný licenční klíč UAVcast-Pro. Licenci koupíte v obchodě UAVmatrix, klíč vložíte na dronu do **Aplikace → Správa licencí** a vyberete **Ověřit**. Každá licence má určitý počet míst pro zařízení. Aktivace dronu zabere jedno místo a odregistrací se místo uvolní pro další dron.

> Pro aktivaci dronu potřebujete licenci UAVcast-Pro. Koupíte ji v obchodě UAVmatrix.
>
> [Koupit UAVcast-Pro](https://uavmatrix.com/cs/checkout) · [Zobrazit tarify a ceny](https://uavmatrix.com/cs/products)

## Koupě licence

Licence se prodávají na [uavmatrix.com/products](https://uavmatrix.com/products/). Každá licence zahrnuje aktualizace po celou dobu platnosti a [Fleet Manager](https://docs.uavmatrix.com/cs/fleet-manager/), včetně VPN pro přístup k dronu přes 4G.

| Tarif | Místa pro zařízení | Platnost |
| --- | --- | --- |
| Basic | 1 | 1 rok |
| Silver | 2 | 1 rok |
| Gold | 4 | 2 roky |

Na stránce obchodu jsou vždy aktuální tarify a ceny. Zkušební licence zdarma neexistuje.

Po zaplacení dostanete e-mail s potvrzením objednávky a **licenčním klíčem**, který má pět skupin po čtyřech znacích.

Klíč najdete také ve vašem účtu v obchodě v sekci **Licence**, spolu s místy pro zařízení a datem vypršení.

> **Platnost licence začíná první aktivací**
>
> Licence koupená dnes a aktivovaná příští měsíc vyprší jedno období po datu aktivace, ne po datu nákupu.

## Aktivace licence na dronu

Dron během aktivace potřebuje přístup k internetu (Wi-Fi, Ethernet nebo modem).

1. Otevřete webové rozhraní UAVcast-Pro. Nelicencované zařízení se vždy otevře na **Aplikace**.
2. Na **Správa licencí** vložte klíč do pole **Zadejte licenční klíč**.
3. Vyberte **Ověřit**. Uvidíte *Licence byla úspěšně aktivována* a zbytek bočního panelu se odemkne.

![Správa licencí v UAVcast-Pro s aktivní licencí, registrovaným jménem, povolenými a zbývajícími zařízeními, datem vypršení a tabulkou aktivovaných zařízení](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/application--license-activated.webp)

*Aplikace → Správa licencí po aktivaci. Zařízení, na kterém jste, je v Aktivovaná zařízení označeno jako Proud.*

**Podrobnosti licence** zobrazují:

| Pole | Význam |
| --- | --- |
| **Registrovaný název** | Účet v obchodě, ke kterému licence patří. |
| **Stav licence** | **Aktivní**, **Neaktivní** nebo **Vypršela**. |
| **Povolená zařízení** | Celkový počet míst pro zařízení. |
| **Zbývající zařízení** | Volná místa. |
| **Datum aktivace** / **Datum vypršení platnosti** | Kdy platnost licence začala a kdy skončí. |

**Aktivovaná zařízení** vypisují každý dron s touto licencí, jeho **Název zařízení**, **Název hostitele** a **Datum aktivace**. Dron, u kterého jste, je označen **Aktuální**. Vyberte **Upravit** a dejte zařízení název, podle kterého ho poznáte.

### Chyby aktivace

| Hlášení | Co dělat |
| --- | --- |
| *Dosažen maximální počet aktivací. Nejdřív deaktivujte jiné zařízení, nebo upgradujte licenci.* | Všechna místa jsou obsazená. [Odregistrujte zařízení](https://docs.uavmatrix.com/cs/get-started/license-activation/#unregister-a-device) nebo přidejte místa. |
| *Neplatný licenční klíč* | Zkontrolujte překlepy a přebytečné mezery. Klíč zkopírujte ze svého účtu v obchodě. |
| *Licence je na tomto zařízení již aktivována* | Nic dělat nemusíte. Zařízení už místo má (například po přeinstalaci na stejné SD kartě). |
| *Chyba sítě! Nepodařilo se načíst údaje o licenci…* | Zařízení nemá internet. Zkontrolujte **Sítě** a zkuste to znovu. |

## Jak se licence kontroluje

- Dron kontroluje licenci na licenčním serveru UAVmatrix každé **4 hodiny**.
- Pokud server není dostupný, dron si zachová poslední známý stav. Létat můžete i bez internetového připojení vůbec. Když jste offline, nic se nezamkne.
- Zařízení se rozpoznává podle sériového čísla procesoru a sériového čísla spouštěcího disku (SD karta nebo SSD). Přeinstalace na stejném Pi a stejné kartě zachová stejnou identitu i místo. Nová SD karta nebo SSD se počítá jako **nové zařízení**.
- Údaje o licenci na dronu jsou šifrované touto identitou, takže [záloha databáze](https://docs.uavmatrix.com/cs/uavcast-pro/application-settings/#database) obnovená na jiný hardware potřebuje licenci aktivovat znovu.

## Odregistrace zařízení

Odregistrací se místo uvolní okamžitě. Můžete odregistrovat **libovolné** zařízení s touto licencí z **libovolného** dronu, kde je licence aktivní, nejen z dronu, u kterého jste.

1. Přejděte na **Aplikace → Správa licencí → Aktivovaná zařízení**.
2. Najděte zařízení a vyberte **Zrušit registraci**. Uvidíte *Zařízení bylo úspěšně odregistrováno*.

Pokud odregistrujete dron, se kterým pracujete, ztratí licenci a webové rozhraní se zamkne na stránku **Aplikace**, dokud znovu nezadáte a neaktivujete klíč.

> **Odregistrovat nelze v obchodě**
>
> Obchod registrovaná zařízení zobrazí, ale odstranit je nedokáže. Odregistrujte je v UAVcast-Pro na některém zařízení s touto licencí. Pokud jsou všechna zařízení s licencí ztracena nebo vymazána, napište na [support@uavmatrix.com](mailto:support@uavmatrix.com) a uveďte licenční klíč.

## Přesun na nový hardware

Použijte, když vyměníte Pi, vyměníte SD kartu nebo přesunete zařízení z testovacího stolu do dronu.

1. Na **starém** zařízení přejděte na **Aplikace → Správa licencí** a vyberte **Zrušit registraci** u něj. Udělejte to dřív, než kartu vymažete.
2. Nainstalujte UAVcast-Pro na nový hardware. Viz [Instalace](https://docs.uavmatrix.com/cs/get-started/installation/).
3. Aktivujte stejný klíč na novém zařízení.

Pokud je staré zařízení nefunkční, odregistrujte ho z jiného dronu s touto licencí, nebo kontaktujte podporu.

## Prodloužení nebo upgrade

Ve svém účtu v obchodě otevřete licenci a vyberte **Možnosti upgradu**:

- **Prodloužit předplatné** přidá další období. Pokud je licence stále platná, nové období se připočte k aktuálnímu datu vypršení. Pokud už vypršela, začne dnem prodloužení. Klíč zůstane stejný.
- **Přidat zařízení** přidá místa k licenci. Licenci, která vypršela, je nejdřív potřeba prodloužit.
- **Upgrade tarifu** přesune licenci na tarif s více místy.

Dron převezme nové datum vypršení a místa při další kontrole, nejpozději do 4 hodin. Chcete-li ho aktualizovat hned, vyberte v **Správa licencí** tlačítko **Změnit**, zadejte stejný klíč a vyberte **Ověřit**.

## Když licence vyprší

> **Vypršelá licence zamkne UAVcast-Pro**
>
> Když licence vyprší, nelze UAVcast-Pro používat na žádném z jejích dronů. Nezůstane v provozu na nainstalované verzi.

Když licenční server nahlásí, že licence vypršela, dron se označí jako nelicencovaný. Webové rozhraní se otevře jen na **Aplikace** a telemetrie, video, NTRIP a dynamické DNS se zastaví při dalším restartu jejich služeb. Licenci prodlužte před datem vypršení, aby nedošlo k výpadku. Klíč na dronu pak ověřte znovu (nebo počkejte na jeho další kontrolu, nejpozději do 4 hodin), čímž ho odemknete.

## Licence a Fleet Manager

Fleet Manager je součástí vaší licence UAVcast-Pro a používá stejnou licenci. Dron lze spárovat s organizací, jen pokud jeho licence patří členovi této organizace. Pokud jste licenci koupili s jiným e-mailem, než s jakým se přihlašujete do Fleet Manager, přidejte tento e-mail ve Fleet Manager (viz [Licence ve Fleet Manager](https://docs.uavmatrix.com/cs/fleet-manager/licenses/)). Viz [Spárování dronu s Fleet Manager](https://docs.uavmatrix.com/cs/uavcast-pro/fleet-pairing/).

Problémy s aktivací: viz [Aktivace licence se nezdařila](https://docs.uavmatrix.com/cs/troubleshooting/license-activation-failed/).

Source: https://docs.uavmatrix.com/cs/get-started/license-activation/
