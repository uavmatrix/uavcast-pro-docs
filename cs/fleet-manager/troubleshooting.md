# Řešení problémů v aplikaci Fleet Manager

> Oprava častých problémů v aplikaci Fleet Manager: chyby párování, drony uvízlé na PÁROVÁNÍ nebo offline, nutné nové párování, chybějící streamy a neúspěšné příkazy.

Začněte tím, co vidíte. Každý řádek odkazuje na opravu, buď níže, nebo na společných stránkách [Řešení problémů](https://docs.uavmatrix.com/cs/troubleshooting/).

| Co vidíte | Pravděpodobná příčina | Kam jít |
| --- | --- | --- |
| **Neplatný párovací kód**, **Platnost tohoto párovacího kódu vypršela**, **Tento párovací kód už byl použit** | Překlep, kód starší než 5 minut, nebo už použitý | [Párovací kód je neplatný nebo vypršel](https://docs.uavmatrix.com/cs/troubleshooting/pairing-code-invalid/) |
| **Licenci nevlastní žádný člen této organizace** | Licence koupená e-mailem, který není členem | [Licence koupené s jiným e-mailem](https://docs.uavmatrix.com/cs/fleet-manager/licenses/#licenses-bought-with-another-email) |
| **Tento dron je už spárován s organizací** | Dron ještě patří jiné organizaci | [Přesun dronu](https://docs.uavmatrix.com/cs/fleet-manager/fleet/remove-or-transfer/#move-a-drone-to-another-organization) |
| UAVcast-Pro zobrazí **Nebyla nalezena platná licence** nebo **Neplatná nebo neaktivní licence** | Licence není na dronu aktivovaná, vypršela nebo byla vrácena | [Licenci nelze aktivovat](https://docs.uavmatrix.com/cs/troubleshooting/license-activation-failed/) |
| Chybí tlačítko **Spárovat zařízení** | Jste pozorovatel | [Role a oprávnění](https://docs.uavmatrix.com/cs/fleet-manager/team/roles-and-permissions/) |
| Dron uvízl na **PÁROVÁNÍ** | Dron se ještě nepřipojil k brokeru | [Uvízl na PÁROVÁNÍ](https://docs.uavmatrix.com/cs/fleet-manager/troubleshooting/#stuck-on-pairing) |
| Dron je **OFFLINE** | Bez internetu, port 8883 blokovaný, nebo UAVcast-Pro neběží | [Dron offline v aplikaci Fleet Manager](https://docs.uavmatrix.com/cs/troubleshooting/drone-offline-fleet-manager/) |
| **Nutné nové párování** | Starý certifikát připojení | [Znovu spárujte dron](https://docs.uavmatrix.com/cs/fleet-manager/fleet/remove-or-transfer/#re-pair-a-drone) |
| **BEZ MAVLINK** na mapě | UAVcast-Pro nemá data z řídicí jednotky | [Žádný heartbeat MAVLink](https://docs.uavmatrix.com/cs/troubleshooting/no-mavlink-heartbeat/) |
| Přiřazení selže: **Konfiguraci se nepodařilo odeslat do dronu – možná je offline** | Dron je offline, nebo nepotvrdil do 15 s | [Přiřazení se neuloží](https://docs.uavmatrix.com/cs/fleet-manager/troubleshooting/#binding-wont-save) |
| Přiřazení existuje, v pozemní stanici nejsou telemetrie ani video | Firewall, špatný port, nebo vypnutý stream | [Žádný stream v pozemní stanici](https://docs.uavmatrix.com/cs/fleet-manager/troubleshooting/#no-stream-at-the-ground-station) |
| Pozemní stanice je ve VPN, ale nedosáhne na dron | Typ zařízení, dron není ve VPN, nebo je blokovaný UDP | [VPN je připojená, ale k dronu se nelze dostat](https://docs.uavmatrix.com/cs/troubleshooting/vpn-cant-reach-drone/) |
| Příkazy nefungují, zobrazí se **Je nutná aktualizace UAVcast** | Dron offline, role Pozorovatel, nebo starší UAVcast-Pro | [Příkazy selhávají](https://docs.uavmatrix.com/cs/fleet-manager/troubleshooting/#commands-fail) |
| **Vypršel časový limit požadavku. UAVcast může být nedostupný.** při otevírání UAVcast-Pro na dálku | Pomalé spojení přes proxy | [Proxy je pomalá nebo neúplná](https://docs.uavmatrix.com/cs/fleet-manager/troubleshooting/#proxy-is-slow-or-incomplete) |
| E-mail s pozvánkou nikdy nedorazil | Spamový filtr nebo špatná adresa | [Pozvánka nedorazila](https://docs.uavmatrix.com/cs/fleet-manager/troubleshooting/#invitation-not-received) |

## Uvízl na PÁROVÁNÍ

**PÁROVÁNÍ** znamená, že Fleet Manager kód přijal a čeká na první heartbeat dronu přes MQTT.

1. Podívejte se na stránku **Správa flotily** v UAVcast-Pro. Pokud stále hlásí **Čeká se, až Manager potvrdí spárování...**, dron ještě nestáhl svůj certifikát. Zkontrolujte, že má internet.

2. Ověřte odchozí TCP 8883 z dronu:

   ```bash
   nc -vz fleet-manager.uavmatrix.com 8883
   ```

3. Pokud jste zadali **starší** kód ze stejného dronu (například po dvojím výběru **Připojit k Fleet Manager**), UAVcast-Pro na něj nečeká. Pokud se zobrazí, vyberte **Odpojit od Fleet**, získejte nový kód a spárujte znovu se stejnou organizací. Dron si svůj záznam ponechá.

Dron má na stažení certifikátu 15 minut od vypršení kódu. Potom spárujte znovu.

## Přiřazení se neuloží

Fleet Manager uloží přiřazení až po potvrzení dronem. Zkontrolujte, že dron ukazuje **ONLINE**, a zkuste to znovu. Pokud je dron online, ale přiřazení stále selhávají, dron pravděpodobně není ve VPN: zkontrolujte ho v **Síť → Připojená zařízení** s typem **UAV**, nebo použijte **Odeslat do dronu**.

## Žádný stream v pozemní stanici

1. Na **Síť → Přiřazení streamů** zkontrolujte, že jsou zapnuté **Video** a **Telemetrie**, a poznamenejte si **Porty**.
2. Zkontrolujte, že program pozemní stanice naslouchá přesně na těchto portech. Jen první dron na notebooku používá 5600 / 14550; každý další dron má vlastní porty.
3. Povolte příchozí UDP na těchto portech v firewallu notebooku. Ve Windows povolte QGroundControl nebo Mission Planner v sítích **Privátní** a **Veřejné**.
4. Spusťte na notebooku `tailscale status` a zkontrolujte, že je dron v seznamu.

Více podrobností: [Žádná telemetrie v pozemní stanici](https://docs.uavmatrix.com/cs/troubleshooting/no-telemetry-in-gcs/) a [Žádné video v pozemní stanici](https://docs.uavmatrix.com/cs/troubleshooting/no-video-in-gcs/).

## Příkazy selhávají

- Dron musí být **ONLINE**.
- Příkazy mohou posílat jen vlastníci a správci. Pozorovatelé tlačítka příkazů nevidí a server jejich příkazy odmítne.
- Armování, odarmování a předletová kalibrace vyžadují UAVcast-Pro 6.3.0_rc13 nebo novější. [Aktualizujte UAVcast-Pro](https://docs.uavmatrix.com/cs/get-started/updating/).
- Řídicí jednotka může příkaz odmítnout, například armování při neúspěšných předarmovacích kontrolách. Přečtěte si její hlášení ve vyskakovacím okně na mapě nebo v části **Logy**.

## Proxy je pomalá nebo neúplná

**Otevřít přes proxy** posílá každý požadavek na stránku přes spojení dronu, s limitem 30 sekund na požadavek, a nepřenáší živé funkce (WebSocket). Při slabém mobilním spojení počkejte, až se stránka načte, nebo se připojte k VPN a použijte **Otevřít přes VPN**. Viz [Vzdálené otevření UAVcast-Pro](https://docs.uavmatrix.com/cs/fleet-manager/fleet/remote-uavcast/).

## Pozvánka nedorazila

Požádejte dotyčného, aby zkontroloval spam. Na **Tým** zkontrolujte e-mail v části **Čekající pozvánky**. Pokud je špatný, **Odvolejte** ho a pozvěte znovu. Pozvánky vyprší po 7 dnech.

## Pořád nefunguje

Otevřete tiket tlačítkem podpory se snímkem obrazovky, nebo napište na [support@uavmatrix.com](mailto:support@uavmatrix.com). Uveďte název dronu a ID zařízení (na stránce dronu). Balík logů UAVcast-Pro (ZIP) pošlete e-mailem na [support@uavmatrix.com](mailto:support@uavmatrix.com) s číslem tiketu, protože tikety přijmou jen obrázek. Viz [Podpora](https://docs.uavmatrix.com/cs/fleet-manager/support/) a [Sběr logů](https://docs.uavmatrix.com/cs/troubleshooting/collect-logs/).

Source: https://docs.uavmatrix.com/cs/fleet-manager/troubleshooting/
