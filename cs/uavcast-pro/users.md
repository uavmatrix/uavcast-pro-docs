# Uživatelé a přístup

> Zabezpečte webové rozhraní UAVcast-Pro přihlášením správce, přidejte uživatele jen pro čtení, kteří vidí telemetrii a video, ale dron nemohou ovládat, a změňte nebo obnovte hesla.

Čerstvá instalace UAVcast-Pro nemá žádné uživatele ani přihlášení: každý, kdo může otevřít webové rozhraní, má plná administrátorská práva. Přidáním uživatele správce zapnete přihlašování. Potom můžete přidat uživatele **Jen ke čtení** pro pozorovatele, zákazníky nebo operátory nákladu, kteří mají vidět všechno, ale nic neměnit. Otevřete **Správa → Uživatelé**.

![Stránka Uživatelé s otevřeným dialogem Přidat uživatele, s poli pro uživatelské jméno, heslo, potvrzení hesla a roli](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/users.webp)

*Správa → Uživatelé s otevřeným dialogem Přidat uživatele.*

## Zapnutí přihlašování

1. Přejděte na **Uživatelé** a vyberte **Přidat uživatele**.
2. Zadejte **Uživatelské jméno** (alespoň 3 znaky), **Heslo** (alespoň 6 znaků) a **Potvrďte heslo**.
3. Vyberte **Vytvořit uživatele**. Prvním uživatelem je vždy **Správce** (*První uživatel musí být správce*).

Od této chvíle dostane každý návštěvník přihlašovací stránku. Přihlášení vydrží 7 dní v daném prohlížeči, nebo dokud nevyberete **Odhlásit se** v uživatelské nabídce ve spodní části bočního panelu.

> **Webové rozhraní používá prosté HTTP**
>
> Přihlášení a nastavení putují nešifrovaně. To je v pořádku ve vlastní místní síti nebo uvnitř [VPN](https://docs.uavmatrix.com/cs/uavcast-pro/connectivity/vpn/), ale port webového rozhraní nikdy nepřeposílejte na internet.

## Role

| Může… | **Správce** | **Jen ke čtení** |
| --- | --- | --- |
| Vidět stránky Přehled, Datové toky, Řídicí jednotka, Letová mapa, Pozemní stanice a Kamera | Ano | Ano |
| Sledovat živé video a telemetrii, zobrazovat přehledy a nahrávky | Ano | Ano |
| Měnit jakékoli nastavení | Ano | Ne |
| Armovat, odarmovat, měnit režim, spouštět nebo mazat mise | Ano | Ne |
| Spouštět nebo zastavovat nahrávání | Ano | Ne |
| Otevřít Modem, Virtuální privátní síť, Dynamický DNS, Sítě, Správa flotily, Uživatelé a Aplikace | Ano | Ne (skryto) |

Uživatele **Jen ke čtení** nejde vytvořit, dokud neexistuje správce (*Nejprve vytvořte uživatele správce, než přidáte uživatele jen pro čtení*).

Uživatelé webu jen pro čtení jsou něco jiného než přepínač **Jen ke čtení** u cíle pozemní stanice, který blokuje příkazy z programu pozemní stanice. Viz [Pozemní stanice](https://docs.uavmatrix.com/cs/uavcast-pro/ground-stations/).

## Změna hesla

Vyberte **Změnit heslo**, zadejte **Současné heslo** a dvakrát **Nové heslo** a vyberte **Aktualizovat heslo**. Hesla se ukládají jako hash bcrypt.

## Smazání uživatele

Na řádku uživatele vyberte **Smazat** a potvrďte.

- Vlastní účet nejde smazat, dokud existují další uživatelé.
- Smazání **posledního** uživatele přihlašování znovu vypne: *Po smazání bude aplikace přístupná bez ověření, dokud nebude vytvořen nový uživatel.*

## Zapomenuté heslo správce

Odkaz na obnovení není, protože dron nemá e-mail a obnovení hesla nelze provést samoobslužně.

- Pokud se může přihlásit jiný správce, může váš účet smazat v **Uživatelé** a vytvořit ho znovu.
- Pokud se žádný správce nemůže přihlásit, kontaktujte podporu na **[support@uavmatrix.com](mailto:support@uavmatrix.com)**. Uveďte svůj licenční klíč (nebo e-mail, kterým jste ho koupili), název hostitele nebo jméno zařízení, jak je vidět v **Aplikace → Správa licencí → Aktivovaná zařízení**, verzi UAVcast-Pro a to, zda se k zařízení dostanete přes SSH.

Source: https://docs.uavmatrix.com/cs/uavcast-pro/users/
