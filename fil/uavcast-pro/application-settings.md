# Application settings, logs at backups

> Palitan ang web port at wika ng UAVcast-Pro, mag-download ng log para sa support gamit ang debug mode, at mag-backup, mag-restore o mag-reset ng settings database sa Application page.

Nasa **Application** page ang lahat tungkol sa mismong UAVcast-Pro: ang license, mga update, mga setting ng interface, pag-download ng log at ang settings database. Para lang ito sa mga admin, at ito lang ang page na gumagana kahit hindi pa na-license ang device. Buksan ang **Pamamahala → Application**.

![Application page na may License Manager at Update Application sa kaliwa, at mga card na Settings, Logging at Database sa kanan](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/application.webp)

*Pamamahala → Application.*

| Card | Tinalakay sa |
| --- | --- |
| **License Manager** | [Licensing at activation](https://docs.uavmatrix.com/fil/get-started/license-activation/) |
| **Update Application** | [Pag-update ng UAVcast-Pro](https://docs.uavmatrix.com/fil/get-started/updating/) |
| **Settings**, **Logging**, **Database** | Ang page na ito |

## Mga setting

| Setting | Default | Mga value | Tala |
| --- | --- | --- | --- |
| **Take a Tour** |  |  | Ini-restart ang guided tour ng interface. |
| **Dark Theme** | On | On, off | Naka-save sa bawat browser. Nasa theme toggle din sa top bar. |
| **Server Port** | `80` | 1–65535 | Port ng web interface. Tingnan sa ibaba. |
| **Language** | Wika ng browser, o English kung wala | English, Español, Français, Deutsch, Italiano, Nederlands, Polski, Português, Suomi, Русский, Українська, Türkçe, हिन्दी, ไทย, Tiếng Việt, Bahasa Indonesia, Bahasa Melayu, Filipino, 日本語, 한국어, Svenska, Dansk, Norsk bokmål, Čeština, Slovenčina, Magyar, Română, Български, Hrvatski, Srpski, Lietuvių, Ελληνικά, עברית, العربية, 简体中文, 繁體中文 | Nasa user menu din, sa ibaba ng sidebar. |

### Palitan ang port ng web interface

1. Ilagay ang bagong port sa **Port ng server**.
2. Piliin ang **Isumite at i-restart ang server**. Lalabas ang dialog na may **Bagong URL**, halimbawa `http://192.168.1.50:8080`.
3. Maghintay ng ilang segundo at buksan ang bagong URL.

Hihinto sa paggana ang mga bookmark at link sa lumang address. Lalabas ang warning na *Nabago na ang server port mula sa default na port 80.* Mula sa UAVcast-Pro 6.5.3, nananatili ang port kapag nag-update ka; sa mas lumang bersyon, bumabalik ito sa 80.

## Logging

Nagla-log ang UAVcast-Pro ng bawat service nang hiwalay. I-download ang mga ito kapag may problema at ipadala sa support.

1. I-on ang **Debug Mode** para mas maraming detalye. Ulitin ang problema.
2. Sa **Piliin ang mga log na i-download**, panatilihin ang **Lahat ng Log** o pumili ng isang service.
3. Sa **Piliin ang time range**, pumili ng window na sumasaklaw sa problema (mula **Huling 10 minuto** hanggang **Lahat ng panahon**).
4. Piliin ang **I-download**. Makakakuha ka ng zip file.
5. I-email ito sa [support@uavmatrix.com](mailto:support@uavmatrix.com) kasama ang maikling paglalarawan ng nangyari. I-off ulit ang **Debug Mode** pagkatapos.

Kasama sa download ang snapshot na `diagnostics.txt` (mga setting, serial port, power at USB event) na nagpapabilis ng support.

| Log | Sakop |
| --- | --- |
| **Mavlink Manager**, **Mavlink Publisher** | Koneksyon ng flight controller, routing papunta sa ground station |
| **Camera Server**, **Camera Detector** | Video pipeline, pag-detect ng camera |
| **Modem Manager**, **Modem Detector** | Koneksyon ng modem, mga APN attempt |
| **VPN Manager** | ZeroTier at Tailscale |
| **NTRIP Client** | Mga RTK correction |
| **DNS Manager** | Mga update ng Dynamic DNS |
| **License Manager** | Activation at license check kada 4 na oras |
| **Application Updater**, **Application Installer** | Mga update at install |
| **Backend API Server** | Ang internal API |

Binubura ng **Burahin ang Lahat ng Log** ang lahat ng log file. Hindi ito mababawi, kaya gawin ito bago ulitin ang problema kung gusto mo ng malinis na log. Sa drone, nasa `/opt/uavcast-pro/logs` ang mga log.

Bawat page ay may console na **Action Logs** na nagpapakita ng live log ng service ng page na iyon.

## Database

Nasa iisang SQLite database, `/opt/uavcast-pro/uavcast.db`, ang lahat ng setting (ground station, flight controller, camera, modem, VPN, NTRIP, mga user, dashboard, injector at license data).

| Aksyon | Ginagawa |
| --- | --- |
| **Backup Database** | Dina-download ang database bilang `uavcast_backup.db`. |
| **Restore Database** | Ina-upload ang `.db` na backup at pinapalitan ang kasalukuyang setting, kasama ang mga user. |
| **Reset Database** | Ibinabalik sa default ang settings ng ground station, flight controller, camera, VPN at Dynamic DNS. Nananatili ang mga user, license, modem, NTRIP, recording settings, dashboard, injector at Fleet Manager pairing. Hindi ito mababawi. |

Gamitin ang backup para mapanatili ang maayos na configuration bago ang mga pagbabago, o para i-set up ang pangalawang drone nang pareho. I-reboot ang drone pagkatapos ng restore para magsimula ang bawat service gamit ang naibalik na setting.

> **Pag-restore sa ibang hardware**
>
> Naka-tali sa device kung saan ito galing ang license data sa database. Pagkatapos mag-restore ng backup sa ibang Pi o SD card, i-activate ang license sa bagong device. Kasama rin sa restore ang mga user at password mula sa backup.

Source: https://docs.uavmatrix.com/fil/uavcast-pro/application-settings/
