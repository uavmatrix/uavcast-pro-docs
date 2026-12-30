# Share-Link und Datenschutz

> So funktioniert ein Share-Link von MavCraft GCS: Ende-zu-Ende-Verschlüsselung auf Ihrem Computer, das UAVmatrix-Relais bei view.uavmatrix.com, das die Daten nicht lesen kann, reine Zuschauer, das Ende des Links und genau das, was gespeichert wird und was nicht (DSGVO).

Die Seitenleiste **Teilen** erstellt einen privaten Weblink zu Ihrer Karte und den Fluggeräten, die Sie auswählen. Wer den Link bekommt, kann live im Browser zusehen, auf dem Handy oder am Computer, ohne etwas installieren zu müssen. Niemand, der zusieht, kann etwas steuern.

Diese Seite erklärt, wie der Link funktioniert, wer den Server betreibt, über den er läuft, und was genau gespeichert wird und was nicht.

## Einen Link erstellen

Öffnen Sie den Reiter **Teilen** am rechten Rand der Ansicht Fliegen und wählen Sie:

- **Titel:** wird oben auf der Seite angezeigt.
- **Fahrzeuge:** alle Fahrzeuge, auch solche, die sich später verbinden, oder nur die, die Sie auswählen.
- **Was geteilt wird:** Position und Spur, Höhe und Geschwindigkeit, Status, Mission und Geofence, Video und Home-Position. Home ist standardmäßig aus. Was Sie weglassen, wird nie gesendet.
- **Videoqualität:** Auto, Niedrig, Mittel oder Hoch.
- **Link endet nach:** 1, 4, 8 oder 24 Stunden. Sie können während des Teilens eine Stunde hinzufügen, bis insgesamt 24 Stunden erreicht sind.
- **Gleichzeitig zuschauende Personen:** standardmäßig 25, höchstens 100.
- **Teilen nach einem Neustart von MavCraft fortsetzen:** der Link wird im Schlüsselbund Ihres Computers gehalten und kommt zurück, wenn MavCraft wieder startet. Ohne diese Option endet der Link etwa 10 Minuten, nachdem MavCraft geschlossen wurde. Mit ihr etwa 1 Stunde.

Drücken Sie **Teilen starten** und kopieren Sie dann den Link oder zeigen Sie seinen QR-Code. **Teilen beenden** beendet den Link sofort für alle.

## So funktioniert es

![MavCraft verschlüsselt die Ansicht auf Ihrem Computer und sendet die verschlüsselten Daten an das UAVmatrix-Relais bei view.uavmatrix.com. Das Relais gibt sie an die Browser weiter, die den Link öffnen. Der Schlüssel reist nur in dem Link, den Sie selbst verschicken.](data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA4ODAgMzgwIiByb2xlPSJpbWciIGFyaWEtbGFiZWxsZWRieT0idCBkIiBmb250LWZhbWlseT0ic3lzdGVtLXVpLCAtYXBwbGUtc3lzdGVtLCBTZWdvZSBVSSwgUm9ib3RvLCBzYW5zLXNlcmlmIj4KICA8dGl0bGUgaWQ9InQiPkhvdyBhIE1hdkNyYWZ0IHNoYXJlIGxpbmsgd29ya3M8L3RpdGxlPgogIDxkZXNjIGlkPSJkIj5NYXZDcmFmdCBlbmNyeXB0cyB0aGUgdmlldyBvbiB5b3VyIGNvbXB1dGVyIGFuZCBzZW5kcyBvbmx5IGxvY2tlZCBkYXRhIHRvIHRoZSBVQVZtYXRyaXggcmVsYXkgYXQgdmlldy51YXZtYXRyaXguY29tLiBUaGUgcmVsYXkgcGFzc2VzIGl0IG9uIHRvIHRoZSBicm93c2VycyB0aGF0IG9wZW4gdGhlIGxpbmsuIFRoZSBrZXkgdHJhdmVscyBvbmx5IGluc2lkZSB0aGUgbGluayB5b3Ugc2VuZCB5b3Vyc2VsZiwgYWZ0ZXIgdGhlICMgc2lnbiwgYW5kIG5ldmVyIHJlYWNoZXMgdGhlIHJlbGF5LiBWaWV3ZXJzIGNhbiBvbmx5IHNlbmQgYSBrZWVwLWFsaXZlIHBpbmcgYmFjay48L2Rlc2M+CiAgPGRlZnM+CiAgICA8bWFya2VyIGlkPSJhIiB2aWV3Qm94PSIwIDAgMTAgMTAiIHJlZlg9IjkiIHJlZlk9IjUiIG1hcmtlcldpZHRoPSI3IiBtYXJrZXJIZWlnaHQ9IjciIG9yaWVudD0iYXV0by1zdGFydC1yZXZlcnNlIj48cGF0aCBkPSJNMCAwTDEwIDVMMCAxMHoiIGZpbGw9IiNmOTczMTYiLz48L21hcmtlcj4KICAgIDxtYXJrZXIgaWQ9ImciIHZpZXdCb3g9IjAgMCAxMCAxMCIgcmVmWD0iOSIgcmVmWT0iNSIgbWFya2VyV2lkdGg9IjciIG1hcmtlckhlaWdodD0iNyIgb3JpZW50PSJhdXRvLXN0YXJ0LXJldmVyc2UiPjxwYXRoIGQ9Ik0wIDBMMTAgNUwwIDEweiIgZmlsbD0iIzY0NzQ4YiIvPjwvbWFya2VyPgogICAgPG1hcmtlciBpZD0iayIgdmlld0JveD0iMCAwIDEwIDEwIiByZWZYPSI5IiByZWZZPSI1IiBtYXJrZXJXaWR0aD0iNyIgbWFya2VySGVpZ2h0PSI3IiBvcmllbnQ9ImF1dG8tc3RhcnQtcmV2ZXJzZSI+PHBhdGggZD0iTTAgMEwxMCA1TDAgMTB6IiBmaWxsPSIjMTZhMzRhIi8+PC9tYXJrZXI+CiAgPC9kZWZzPgogIDxyZWN0IHg9IjAiIHk9IjAiIHdpZHRoPSI4ODAiIGhlaWdodD0iMzgwIiByeD0iMTYiIGZpbGw9IiMwZjE3MmEiLz4KCiAgPCEtLSBNYXZDcmFmdCAtLT4KICA8cmVjdCB4PSIyNCIgeT0iOTYiIHdpZHRoPSIyMjAiIGhlaWdodD0iMTUwIiByeD0iMTIiIGZpbGw9IiMxZTI5M2IiIHN0cm9rZT0iI2Y5NzMxNiIgc3Ryb2tlLXdpZHRoPSIyIi8+CiAgPHRleHQgeD0iMTM0IiB5PSIxMjgiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiNmOGZhZmMiIGZvbnQtc2l6ZT0iMTgiIGZvbnQtd2VpZ2h0PSI3MDAiPk1hdkNyYWZ0PC90ZXh0PgogIDx0ZXh0IHg9IjEzNCIgeT0iMTUwIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmaWxsPSIjOTRhM2I4IiBmb250LXNpemU9IjEzIj5vbiB5b3VyIGNvbXB1dGVyPC90ZXh0PgogIDx0ZXh0IHg9IjEzNCIgeT0iMTg2IiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmaWxsPSIjZTJlOGYwIiBmb250LXNpemU9IjEzIj5NYWtlcyB0aGUgc2VjcmV0PC90ZXh0PgogIDx0ZXh0IHg9IjEzNCIgeT0iMjA2IiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmaWxsPSIjZTJlOGYwIiBmb250LXNpemU9IjEzIj5FbmNyeXB0cyBldmVyeXRoaW5nIGhlcmU8L3RleHQ+CiAgPHRleHQgeD0iMTM0IiB5PSIyMjYiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiNlMmU4ZjAiIGZvbnQtc2l6ZT0iMTMiPihBRVMtMjU2LUdDTSk8L3RleHQ+CgogIDwhLS0gUmVsYXkgLS0+CiAgPHJlY3QgeD0iMzMwIiB5PSI5NiIgd2lkdGg9IjIyMCIgaGVpZ2h0PSIxNTAiIHJ4PSIxMiIgZmlsbD0iIzFlMjkzYiIgc3Ryb2tlPSIjNjQ3NDhiIiBzdHJva2Utd2lkdGg9IjIiLz4KICA8dGV4dCB4PSI0NDAiIHk9IjEyOCIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZmlsbD0iI2Y4ZmFmYyIgZm9udC1zaXplPSIxOCIgZm9udC13ZWlnaHQ9IjcwMCI+VUFWbWF0cml4IHJlbGF5PC90ZXh0PgogIDx0ZXh0IHg9IjQ0MCIgeT0iMTUwIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmaWxsPSIjOTRhM2I4IiBmb250LXNpemU9IjEzIj52aWV3LnVhdm1hdHJpeC5jb208L3RleHQ+CiAgPHRleHQgeD0iNDQwIiB5PSIxODYiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiNlMmU4ZjAiIGZvbnQtc2l6ZT0iMTMiPlBhc3NlcyBvbiBsb2NrZWQgZGF0YTwvdGV4dD4KICA8dGV4dCB4PSI0NDAiIHk9IjIwNiIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZmlsbD0iI2UyZThmMCIgZm9udC1zaXplPSIxMyI+SGFzIG5vIGtleSwgY2FuJ3QgcmVhZCBpdDwvdGV4dD4KICA8dGV4dCB4PSI0NDAiIHk9IjIyNiIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZmlsbD0iI2UyZThmMCIgZm9udC1zaXplPSIxMyI+RW5kcyB0aGUgbGluayBvbiB0aW1lPC90ZXh0PgoKICA8IS0tIFZpZXdlcnMgLS0+CiAgPHJlY3QgeD0iNjM2IiB5PSI5NiIgd2lkdGg9IjIyMCIgaGVpZ2h0PSIxNTAiIHJ4PSIxMiIgZmlsbD0iIzFlMjkzYiIgc3Ryb2tlPSIjMTZhMzRhIiBzdHJva2Utd2lkdGg9IjIiLz4KICA8dGV4dCB4PSI3NDYiIHk9IjEyOCIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZmlsbD0iI2Y4ZmFmYyIgZm9udC1zaXplPSIxOCIgZm9udC13ZWlnaHQ9IjcwMCI+UGVvcGxlIHdhdGNoaW5nPC90ZXh0PgogIDx0ZXh0IHg9Ijc0NiIgeT0iMTUwIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmaWxsPSIjOTRhM2I4IiBmb250LXNpemU9IjEzIj5hbnkgd2ViIGJyb3dzZXI8L3RleHQ+CiAgPHRleHQgeD0iNzQ2IiB5PSIxODYiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiNlMmU4ZjAiIGZvbnQtc2l6ZT0iMTMiPlVubG9jayB3aXRoIHRoZSBrZXk8L3RleHQ+CiAgPHRleHQgeD0iNzQ2IiB5PSIyMDYiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiNlMmU4ZjAiIGZvbnQtc2l6ZT0iMTMiPmZyb20gdGhlIGxpbms8L3RleHQ+CiAgPHRleHQgeD0iNzQ2IiB5PSIyMjYiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiNlMmU4ZjAiIGZvbnQtc2l6ZT0iMTMiPlZpZXcgb25seSwgbm8gY29udHJvbHM8L3RleHQ+CgogIDwhLS0gZGF0YSBhcnJvd3MgLS0+CiAgPGxpbmUgeDE9IjI0OCIgeTE9IjE1MCIgeDI9IjMyNCIgeTI9IjE1MCIgc3Ryb2tlPSIjZjk3MzE2IiBzdHJva2Utd2lkdGg9IjMiIG1hcmtlci1lbmQ9InVybCgjYSkiLz4KICA8dGV4dCB4PSIyODYiIHk9IjE0MCIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZmlsbD0iI2ZkYmE3NCIgZm9udC1zaXplPSIxMiI+bG9ja2VkPC90ZXh0PgogIDxsaW5lIHgxPSI1NTQiIHkxPSIxNTAiIHgyPSI2MzAiIHkyPSIxNTAiIHN0cm9rZT0iI2Y5NzMxNiIgc3Ryb2tlLXdpZHRoPSIzIiBtYXJrZXItZW5kPSJ1cmwoI2EpIi8+CiAgPHRleHQgeD0iNTkyIiB5PSIxNDAiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiNmZGJhNzQiIGZvbnQtc2l6ZT0iMTIiPmxvY2tlZDwvdGV4dD4KICA8bGluZSB4MT0iNjMwIiB5MT0iMjAwIiB4Mj0iNTU0IiB5Mj0iMjAwIiBzdHJva2U9IiM2NDc0OGIiIHN0cm9rZS13aWR0aD0iMiIgc3Ryb2tlLWRhc2hhcnJheT0iNSA0IiBtYXJrZXItZW5kPSJ1cmwoI2cpIi8+CiAgPHRleHQgeD0iNTkyIiB5PSIyMjAiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiM5NGEzYjgiIGZvbnQtc2l6ZT0iMTIiPnBpbmcgb25seTwvdGV4dD4KCiAgPCEtLSBrZXkgcGF0aCAtLT4KICA8cGF0aCBkPSJNMTM0IDI1MCBWMzE2IEg3NDYgVjI1MCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjMTZhMzRhIiBzdHJva2Utd2lkdGg9IjIuNSIgc3Ryb2tlLWRhc2hhcnJheT0iNyA1IiBtYXJrZXItZW5kPSJ1cmwoI2spIi8+CiAgPHJlY3QgeD0iMjUwIiB5PSIzMDAiIHdpZHRoPSIzODAiIGhlaWdodD0iMzIiIHJ4PSIxNiIgZmlsbD0iIzA1MmUxNiIgc3Ryb2tlPSIjMTZhMzRhIi8+CiAgPHRleHQgeD0iNDQwIiB5PSIzMjEiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiNiYmY3ZDAiIGZvbnQtc2l6ZT0iMTMiPllvdSBzZW5kIHRoZSBsaW5rIHlvdXJzZWxmOiB2aWV3LnVhdm1hdHJpeC5jb20vIzx0c3BhbiBmb250LXdlaWdodD0iNzAwIj5rZXk8L3RzcGFuPjwvdGV4dD4KICA8dGV4dCB4PSI0NDAiIHk9IjM1NiIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZmlsbD0iIzk0YTNiOCIgZm9udC1zaXplPSIxMiI+QnJvd3NlcnMgbmV2ZXIgc2VuZCB0aGUgcGFydCBhZnRlciAjIHRvIGEgc2VydmVyLCBzbyB0aGUga2V5IG5ldmVyIHJlYWNoZXMgdGhlIHJlbGF5LjwvdGV4dD4KCiAgPHRleHQgeD0iNDQwIiB5PSI0OCIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZmlsbD0iI2Y4ZmFmYyIgZm9udC1zaXplPSIyMCIgZm9udC13ZWlnaHQ9IjcwMCI+SG93IGEgc2hhcmUgbGluayB3b3JrczwvdGV4dD4KICA8dGV4dCB4PSI0NDAiIHk9IjcyIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmaWxsPSIjOTRhM2I4IiBmb250LXNpemU9IjEzIj5DbG91ZGZsYXJlIHNpdHMgaW4gZnJvbnQgb2YgdGhlIHJlbGF5IGFuZCwgbGlrZSB0aGUgcmVsYXksIG9ubHkgZXZlciBzZWVzIGxvY2tlZCBkYXRhLjwvdGV4dD4KPC9zdmc+Cg==)

1. **MavCraft erzeugt ein Geheimnis** auf Ihrem Computer: 22 zufällige Zeichen. Daraus leitet MavCraft zwei Dinge ab: eine **Kanal-ID**, die dem Relais sagt, zu welchem Link dies gehört, und einen **AES-256-GCM-Schlüssel**, der die Daten verschlüsselt.
2. **MavCraft verschlüsselt alles auf Ihrem Computer**, die Fluggeräte, die Mission, die Geofences und das Video, bevor etwas ihn verlässt.
3. **Die verschlüsselten Daten gehen an das UAVmatrix-Relais** bei `view.uavmatrix.com`, das sie an alle weitergibt, die diesen Link ansehen. Das Relais kennt nur die Kanal-ID. Es hat nie den Schlüssel und kann deshalb keine Positionen, Namen, Videos oder anderes lesen, was Sie teilen.
4. **Sie schicken den Link selbst weiter**, per Chat, E-Mail oder QR-Code. Er sieht aus wie `https://view.uavmatrix.com/#…`. Der Schlüssel steht im Teil nach `#`. Browser senden diesen Teil nie an einen Server, deshalb erreicht der Schlüssel weder das Relais noch Cloudflare oder sonst jemanden dazwischen.
5. **Der Browser entschlüsselt die Daten** mit dem Schlüssel aus dem Link und zeigt die Karte, die Fahrzeuge und das Video.

### Nur ansehen

Der Browser eines Zuschauers kann nur eines zurücksenden: einen Keep-alive-Ping. Über einen Share-Link lassen sich keine Befehle senden, keine Einstellungen ändern und kein Fluggerät erreichen. MavCraft selbst erfährt nur, wie viele Personen zusehen und wann der Link endet.

### Links enden

Ein Link endet, wenn Sie **Teilen beenden** drücken, wenn seine Zeit abläuft (höchstens 24 Stunden) oder wenn MavCraft 10 Minuten lang nicht mehr läuft (1 Stunde mit **Teilen nach einem Neustart von MavCraft fortsetzen**). Danach sagt die Seite, dass der Link beendet ist. Ein beendeter Link lässt sich von niemandem wieder öffnen oder zurückholen. Erstellen Sie einen neuen, wenn Sie wieder teilen möchten.

### Wer das Relais betreibt

Das Relais wird von **UAVmatrix** betrieben, das von **Kodea Solutions Egeland ENK** (Norwegen, Org.-Nr. 911 782 162) geführt wird. Es läuft auf einem Server, der bei **Hetzner Online GmbH** gemietet ist, mit **Cloudflare** davor zum Schutz vor Angriffen. Cloudflare und Hetzner sehen nur verschlüsselte Share-Daten, genau wie das Relais.

Das Relais ist Teil des Dienstes UAVmatrix. MavCraft selbst ist kostenlos und quelloffen, und der Verschlüsselungscode steht im öffentlichen [MavCraft-Repository](https://github.com/uavmatrix/mavcraft) (`crates/mavcraft-share`).

## Datenschutz und DSGVO

Wir haben den Share-Link so gebaut, dass wir **nicht sehen können, was Sie teilen**. Wir speichern keine personenbezogenen Daten über die Person, die teilt, oder die Personen, die zusehen. Um den Dienst zu betreiben und vor Missbrauch zu schützen, verarbeitet das Relais jedoch eine kleine Menge technischer Daten, die hier vollständig aufgeführt ist.

### Was das Relais nicht sehen kann

- Fluggerätepositionen, Spuren, Höhen, Namen, Missionen, Geofences, Home-Position oder Video. Diese sind mit einem Schlüssel verschlüsselt, den wir nie haben.
- Der Schlüssel des Links oder der vollständige Link.
- Der Titel der Freigabe.

### Was das Relais speichert, solange ein Link offen ist

- **Die Kanal-ID** jedes offenen Links, ein Hash des geheimen Tokens, mit dem MavCraft ihn verwaltet, wann er erstellt wurde, wann er endet und die Zuschauergrenze. Das wird nur auf der Festplatte des Servers (`shares.json`) gespeichert, damit offene Links weiter funktionieren, wenn das Relais neu startet. Sie enthält keinen Schlüssel und nichts über Sie. Sie wird gelöscht, wenn der Link endet.
- **Die ID eines beendeten Links** bis zu 25 Stunden nach dem Ende, damit niemand einen neuen Link mit derselben ID anlegen kann. Danach wird sie gelöscht.
- **Der neueste verschlüsselte Frame** jeder Art (Fahrzeuge, Mission, Spuren), nur im Arbeitsspeicher, damit jemand, der den Link öffnet, die Karte sofort sieht. Er bleibt verschlüsselt und ist weg, sobald der Link endet.
- **IP-Adressen, nur im Arbeitsspeicher,** um zu begrenzen, wie viele Links eine Adresse pro Stunde erstellen und wie viele Ansichten sie offen haben kann. Sie werden nie auf die Festplatte oder in Protokolle geschrieben und vergessen, sobald die Ansicht schließt oder nach einer Stunde.

### Anonyme Nutzungszahlen

Das Relais führt **Zähler pro Tag**, ohne etwas, das eine Person, einen Link oder eine IP-Adresse identifiziert. Sie helfen uns zu sehen, ob die Funktion genutzt wird und gut funktioniert:

- Erstellte Links, angesehene Links, wie oft ein Link geöffnet wurde, die meisten gleichzeitig zusehenden Personen und wie lange die Links bestanden.
- Wie Links endeten (gestoppt, abgelaufen oder MavCraft nicht mehr da).
- Die MavCraft-Version des Senders und das Betriebssystem (zum Beispiel `0.2.30`, `windows`).
- **Land** des Senders und jedes Zuschauers als zwei Buchstaben (zum Beispiel `NO`). Es stammt aus dem Länder-Header von Cloudflare. Die IP-Adresse selbst wird nicht gespeichert.
- Der **Gerätetyp** des Zuschauers (Handy, Tablet oder Desktop) und der **Browser** (Chrome, Edge, Safari, Firefox oder anderer), aus dem User-Agent des Browsers gelesen. Der User-Agent selbst wird nicht gespeichert.
- Ob Video geteilt und angesehen wurde und wie viele verschlüsselte Daten weitergegeben wurden.

Diese Zähler werden **400 Tage** lang aufbewahrt und danach gelöscht. Da sie nur Summen pro Tag sind, lassen sie sich nicht auf Sie oder einen Link zurückführen.

### Was nicht gespeichert wird

- **Keine Zugriffsprotokolle.** Die Protokollierung des Webservers ist für `view.uavmatrix.com` abgeschaltet.
- **Keine Cookies und keine Tracking-Skripte** auf der Zuschauerseite. Sie merkt sich nur Ihre Wahl von heller oder dunkler Karte im eigenen Browser (lokaler Speicher).
- **Kein Konto.** Sie melden sich weder zum Teilen noch zum Zusehen an.

### Andere beteiligte Dienste

- **Cloudflare** übernimmt die Verbindung zu `view.uavmatrix.com` und sieht die IP-Adresse des Besuchers, wie bei jeder Website hinter Cloudflare. Es sieht nur verschlüsselte Share-Daten. Siehe [Datenschutzerklärung von Cloudflare](https://www.cloudflare.com/privacypolicy/).
- **Kartenkacheln** auf der Zuschauerseite werden von [OpenFreeMap](https://openfreemap.org/) geladen, direkt vom Browser des Zuschauers. Wie jeder Kartendienst sieht er die IP-Adresse des Zuschauers und welcher Kartenausschnitt angezeigt wird.

### Ihre Rechte

Die Rechtsgrundlage für die oben genannten technischen Daten ist unser berechtigtes Interesse, einen funktionierenden und sicheren Dienst zu betreiben (DSGVO Artikel 6 Absatz 1 Buchstabe f). Da wir keine personenbezogenen Daten über Sender oder Zuschauer speichern, gibt es normalerweise nichts, was wir über Sie nachschlagen, berichtigen oder löschen könnten. Wenn Sie Fragen haben, schreiben Sie uns an [uavmatrix@uavmatrix.com](mailto:uavmatrix@uavmatrix.com) oder lesen Sie die [Datenschutzerklärung von UAVmatrix](https://uavmatrix.com/privacy-policy).

### Halten Sie Ihren Link privat

Wer den Link hat, kann bis zu seinem Ende zusehen. Teilen Sie ihn deshalb nur mit Personen, denen Sie vertrauen. Wenn ein Link an die falsche Person gerät, drücken Sie **Teilen beenden** und erstellen Sie einen neuen.

Source: https://docs.uavmatrix.com/de/mavcraft/share/
