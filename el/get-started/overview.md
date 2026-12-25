# Τι είναι το UAVcast-Pro;

> Το UAVcast-Pro μετατρέπει έναν υπολογιστή Raspberry Pi ή Linux σε σύνδεση 4G/LTE για τηλεμετρία MAVLink και βίντεο H.264. Δείτε πώς λειτουργεί με το Fleet Manager.

Το UAVcast-Pro είναι λογισμικό για τον συνοδευτικό υπολογιστή στο drone σας, συνήθως ένα Raspberry Pi. Διαβάζει MAVLink από οποιονδήποτε ελεγκτή πτήσης MAVLink (ArduPilot ή PX4), μεταδίδει βίντεο H.264 από μία ή δύο κάμερες και στέλνει και τα δύο στον σταθμό εδάφους σας, μέσω Wi-Fi, Ethernet ή modem 4G/LTE. Το ρυθμίζετε και το παρακολουθείτε από ένα περιβάλλον web που τρέχει στο ίδιο το drone.

Το UAVmatrix Fleet Manager είναι ο πίνακας ελέγχου στο cloud που συνοδεύει το UAVcast-Pro. Συζεύξτε ένα drone με το UAVcast-Pro με το Fleet Manager και μπορείτε να δείτε ολόκληρο τον στόλο σε έναν χάρτη, να ανοίξετε απομακρυσμένο τερματικό, να σχεδιάσετε αποστολές και να δρομολογήσετε βίντεο και τηλεμετρία στους σταθμούς εδάφους χωρίς προώθηση θυρών. Το Fleet Manager περιλαμβάνεται σε κάθε άδεια UAVcast-Pro.

## Πώς συνδέονται τα μέρη

```text
 Ελεγκτής πτήσης ──USB/UART──►  Συνοδευτικός υπολογιστής με UAVcast-Pro
 (ArduPilot, PX4)                  │  δρομολογητής MAVLink, διακομιστής κάμερας, modem,
 Κάμερα(ες) ──CSI/USB───────────►  │  VPN, πελάτης NTRIP, εγγραφέας, περιβάλλον web
                                   │
                                   ├── UDP 14550 (τηλεμετρία)─┐
                                   ├── UDP 5600  (βίντεο)   ──┼─► Mission Planner / QGroundControl
                                   │                          │   μέσω LAN, VPN ή 4G
                                   └── MQTT/TLS 8883 ─────────┴─► Fleet Manager (προαιρετικό)
```

- **Στο drone**: το UAVcast-Pro ελέγχει τη σειριακή θύρα του ελεγκτή πτήσης και προωθεί το MAVLink σε κάθε σταθμό εδάφους που προσθέτετε. Ο διακομιστής κάμερας κωδικοποιεί το H.264 και στέλνει RTP μέσω UDP στους ίδιους σταθμούς εδάφους. Τίποτα δεν ακούει για εισερχόμενες συνδέσεις τηλεμετρίας, εκτός αν το προσθέσετε εσείς.
- **Ανάμεσα στο drone και στο έδαφος**: σε τοπικό δίκτυο αρκεί η IP του σταθμού εδάφους. Μέσω 4G το drone δεν έχει δημόσια διεύθυνση, γι’ αυτό βάζετε και τα δύο άκρα σε VPN. Το [VPN του Fleet Manager](https://docs.uavmatrix.com/el/uavcast-pro/connectivity/vpn/), που περιλαμβάνεται σε κάθε άδεια, το κάνει για εσάς. Το UAVcast-Pro μπορεί επίσης να συνδεθεί στο δικό σας δίκτυο Tailscale ή ZeroTier.
- **Στο cloud**: όταν είναι συζευγμένο, το drone διατηρεί μια εξερχόμενη σύνδεση MQTT με πιστοποιητικό προς το Fleet Manager. Δείτε [Σύζευξη ενός drone με το Fleet Manager](https://docs.uavmatrix.com/el/uavcast-pro/fleet-pairing/).

## Τι μπορείτε να κάνετε

| Ενότητα | Τι κάνει | Σελίδα |
| --- | --- | --- |
| Τηλεμετρία | Εντοπίζει αυτόματα τη θύρα και τον ρυθμό baud του ελεγκτή πτήσης, δρομολογεί το MAVLink σε όσους σταθμούς εδάφους θέλετε και υποστηρίζει προαιρετικούς προορισμούς μόνο ανάγνωσης | [Ελεγκτής πτήσης](https://docs.uavmatrix.com/el/uavcast-pro/flight-controller/), [Σταθμοί εδάφους](https://docs.uavmatrix.com/el/uavcast-pro/ground-stations/) |
| Βίντεο | Κάμερες CSI και USB του Raspberry Pi, δύο κάμερες με εναλλαγή RC ή διπλή ροή, ήχος, προσαρμοσμένα pipeline GStreamer | [Κάμερα και βίντεο](https://docs.uavmatrix.com/el/uavcast-pro/camera/) |
| Εγγραφή | Εγγράφει το βίντεο και την τηλεμετρία κάθε πτήσης στο drone, με πρόγραμμα αναπαραγωγής για ανασκόπηση πτήσης | [Εγγραφές](https://docs.uavmatrix.com/el/uavcast-pro/camera/recordings/) |
| Χάρτης πτήσης | Ζωντανός χάρτης, HUD, οπλισμός και αφοπλισμός, RTL και Loiter, σχεδιαστής αποστολών, επιθεωρητής MAVLink, ανάλυση αρχείων καταγραφής | [Χάρτης πτήσης](https://docs.uavmatrix.com/el/uavcast-pro/flight-map/) |
| Συνδεσιμότητα | Modem 4G/LTE με αυτόματο APN, το VPN του Fleet Manager ή το δικό σας δίκτυο Tailscale ή ZeroTier, δυναμικό DNS, προτεραιότητα Wi-Fi ή modem | [Συνδεσιμότητα](https://docs.uavmatrix.com/el/uavcast-pro/connectivity/) |
| RTK | Πελάτης NTRIP που στέλνει διορθώσεις RTCM3 στον ελεγκτή πτήσης | [NTRIP / RTK](https://docs.uavmatrix.com/el/uavcast-pro/flight-controller/ntrip-rtk/) |
| Προσαρμοσμένα δεδομένα | Μεταφέρει τις τιμές των δικών σας αισθητήρων και σεναρίων στο MAVLink και τις σχεδιάζει σε γράφημα | [Injectors](https://docs.uavmatrix.com/el/uavcast-pro/flight-controller/injectors/), [Ροές δεδομένων](https://docs.uavmatrix.com/el/uavcast-pro/data-streams/) |

## Τι χρειάζεστε

- Έναν συνοδευτικό υπολογιστή Linux 64-bit (arm64 ή amd64). Τα Raspberry Pi 3, 4, 5 και Zero 2 W είναι η συνηθισμένη επιλογή· τα mini PC x86 λειτουργούν επίσης, όπως και οι Jetson, Orange Pi και άλλες πλακέτες arm64 από το UAVcast-Pro 6.5.3. Δείτε [Απαιτήσεις υλικού](https://docs.uavmatrix.com/el/get-started/hardware-requirements/).
- Έναν ελεγκτή πτήσης MAVLink: ArduPilot ή PX4. Τα κουμπιά λειτουργίας πτήσης ακολουθούν τα ονόματα λειτουργιών του ArduPilot.
- Μια άδεια UAVcast-Pro από το [κατάστημα της UAVmatrix](https://uavmatrix.com/products/). Δείτε [Άδειες και ενεργοποίηση](https://docs.uavmatrix.com/el/get-started/license-activation/).
- Για πτήσεις πέρα από την εμβέλεια του Wi-Fi: ένα modem 4G/LTE και μια SIM δεδομένων.

## Επόμενα βήματα

[Γρήγορη εκκίνησηΑπό ένα νέο Raspberry Pi σε τηλεμετρία και βίντεο στο Mission Planner ή στο QGroundControl.](https://docs.uavmatrix.com/el/get-started/quick-start/)[Εγκατάσταση του UAVcast-ProΜία εντολή σε Raspberry Pi OS, Debian ή Ubuntu (arm64 και amd64).](https://docs.uavmatrix.com/el/get-started/installation/)[Ενεργοποίηση της άδειάς σαςΕνεργοποιήστε την σε μια συσκευή, ελέγξτε τις θέσεις συσκευών και μεταφέρετε την άδεια σε νέο υλικό.](https://docs.uavmatrix.com/el/get-started/license-activation/)

Source: https://docs.uavmatrix.com/el/get-started/overview/
