# I-update ang UAVcast-Pro

> I-update ang UAVcast-Pro mula sa web interface o command line, mag-install ng mas lumang version, at alamin kung ano ang nangyayari sa settings, server port at recording mo.

I-update ang UAVcast-Pro mula sa **Application → I-update ang Application** sa web interface, o sa pamamagitan ng pagpapatakbo ulit ng installer sa SSH. Parehong pinananatili ang settings, user, license at recording mo. Kailangan ng drone ng internet access, at kailangan mong mag-reboot kapag natapos ang update.

> **Huwag mag-update bago lumipad**
>
> Hihintuin ng update ang lahat ng service ng UAVcast-Pro, kasama ang telemetry at video, at kailangan nito ng reboot. Mag-update sa lupa habang naka-disarm ang aircraft.

## Mag-update mula sa web interface

1. Pumunta sa **Application**. Ipinapakita ng card na **Update Application** ang **Kasalukuyang Version** at **Pinakabagong Version**. Lalabas ang berdeng banner na *Available na ang bagong version …* kapag may mas bagong release.
2. Iwanan ang **Piliin ang version na i-a-update** sa pinakabagong version, o pumili ng iba.
3. Piliin ang **I-update sa …** (o **I-update ngayon**). Ipinapakita ng **Progreso** ang mga hakbang ng download at install. Tumatagal ito ng ilang minuto, mas matagal sa Pi Zero 2 W o Pi 3.
4. Kapag lumabas ang banner na **Naghihintay ng Restart**, piliin ang **I-restart ngayon**. Magre-reboot ang device.
5. Buksan ulit ang web interface at tingnan ang **Kasalukuyang Version**.

![Card na Update Application na may kasalukuyan at pinakabagong version, banner na Available na ang bagong version, at ang button na Update](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/application--update-available.webp)

*Application → Update Application kapag may mas bagong version na available.*

## Mag-update mula sa command line

Patakbuhin ulit ang installer. Pinapalitan nito ang mga program file at pinananatili ang database:

```bash
curl -fsSL https://install.uavmatrix.com | sudo bash
sudo reboot
```

Para mag-install ng partikular na version, ilista muna ang mga version (hindi kailangan ng root), tapos mag-install ng isa gamit ang `-b`:

```bash
# Ilista ang mga version na available para sa device na ito
curl -fsSL https://install.uavmatrix.com | bash -s -- -l

# I-install ang partikular na version
curl -fsSL https://install.uavmatrix.com | sudo bash -s -- -b 6.5.1
```

## Bumalik sa mas lumang version

Piliin ang mas lumang version sa **Piliin ang version na i-a-update** at mag-update gaya ng dati, o gamitin ang `-b` sa command line. Maaaring wala sa mas lumang version ang mga setting na ginawa sa mas bagong version.

## Ano ang pinananatili at pinapalitan ng update

| Pinananatili | Pinapalitan |
| --- | --- |
| Settings database (`/opt/uavcast-pro/uavcast.db`): mga ground station, camera, modem, VPN, user, license | Mga program file sa `/opt/uavcast-pro` (`build`, `dist`, `factory`, `install`) |
| Mga recording at telemetry log | Mga systemd service file |
| Membership sa ZeroTier at Tailscale | Mga system package na kailangan ng UAVcast-Pro (ina-update ng apt) |

Mula sa UAVcast-Pro 6.5.3, nananatili ang custom na **Port ng server** na itinakda sa Application page kapag nag-update ka. Ire-reset ito ng mas naunang bersyon sa 80: pagkatapos mag-update mula sa isa sa mga iyon, buksan ang web interface sa port 80 at i-save ulit ang port mo.

## Tingnan ang mga pagbabago

Nakalista ang bawat release kasama ng mga pagbabago nito sa [changelog](https://docs.uavmatrix.com/fil/reference/changelog/). Basahin ito bago mag-update ng drone na ginagamit sa operasyon.

Source: https://docs.uavmatrix.com/fil/get-started/updating/
