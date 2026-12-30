# Αντιμετώπιση προβλημάτων

> Λύστε προβλήματα με το βίντεο, τον κωδικό heartbeat MAVLink, το μόντεμ, το VPN, τις άδειες και τη σύζευξη στο Fleet Manager. Ξεκινήστε από αυτό που βλέπετε και ακολουθήστε τους ελέγχους.

Ξεκινήστε από το σύμπτωμα. Κάθε σελίδα παρακάτω αναφέρει τις πιθανές αιτίες με τη σειρά που εμφανίζονται στην πράξη, με αριθμημένους ελέγχους που χρησιμοποιούν τις ακριβείς ετικέτες των διεπαφών UAVcast-Pro και Fleet Manager.

> **Ελέγξτε πρώτα τον πίνακα ελέγχου**
>
> Ανοίξτε τον **Πίνακας ελέγχου** στο UAVcast-Pro. Η κάρτα κατάστασης συνοψίζει το drone σε μία γραμμή (**All systems normal**, ή το πλήθος των προβλημάτων και των προειδοποιήσεων) και έχει από μία γραμμή για τα **Ελεγκτής πτήσης**, **Σταθμός εδάφους**, **Κινητή σύνδεση**, **VPN**, **Διορθώσεις RTK**, **Βίντεο** και **Τροφοδοσία**. Η πρώτη κόκκινη γραμμή είναι συνήθως το σημείο από όπου πρέπει να ξεκινήσετε.

![Πίνακας ελέγχου του UAVcast-Pro με την κάρτα κατάστασης να δείχνει 2 προβλήματα: GPS χωρίς θέση και VPN μη συνδεδεμένο](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/dashboard.webp)

*Πίνακας ελέγχου → κάρτα κατάστασης. Οι γραμμές με πρόβλημα γίνονται κόκκινες και μετράνε στο σήμα προβλημάτων, εδώ το GPS (χωρίς θέση) και το VPN (μη συνδεδεμένο).*

## Αντιστοιχίστε το σύμπτωμά σας

| Τι βλέπετε | Πιθανή αιτία | Μεταβείτε στο |
| --- | --- | --- |
| Η τηλεμετρία λειτουργεί, αλλά η περιοχή βίντεο στο QGroundControl ή στο Mission Planner είναι μαύρη | Το **Ενεργοποίηση βίντεο** είναι απενεργοποιημένο για τον σταθμό εδάφους, λάθος IP ή τείχος προστασίας | [Χωρίς βίντεο στον σταθμό εδάφους](https://docs.uavmatrix.com/el/troubleshooting/no-video-in-gcs/) |
| Το βίντεο κολλάει, γίνεται γκρι με κηλίδες ή καθυστερεί δευτερόλεπτα | Το bitrate είναι πολύ υψηλό για τη σύνδεση, ή τα keyframes απέχουν πολύ μεταξύ τους | [Κολλημένο ή καθυστερημένο βίντεο](https://docs.uavmatrix.com/el/troubleshooting/choppy-or-delayed-video/) |
| Η σελίδα Ελεγκτής πτήσης δείχνει **No heartbeat**, **Waiting for device** ή **Detecting baud rate** | Καλώδιο, καλωδίωση, θύρα ή ρυθμός baud | [Χωρίς heartbeat MAVLink](https://docs.uavmatrix.com/el/troubleshooting/no-mavlink-heartbeat/) |
| Το UAVcast-Pro δείχνει τον ελεγκτή πτήσης ως **Connected**, ο σταθμός εδάφους περιμένει σύνδεση | Η τηλεμετρία δεν στέλνεται στον σταθμό εδάφους, ή ο σταθμός δεν ακούει | [Χωρίς τηλεμετρία στον σταθμό εδάφους](https://docs.uavmatrix.com/el/troubleshooting/no-telemetry-in-gcs/) |
| **No cameras available** στο **Επιλογή κάμερας** | Λείπει η στοίβα κάμερας CSI, ταινία σύνδεσης ή η κάμερα USB δεν εντοπίζεται | [Δεν εντοπίζεται κάμερα](https://docs.uavmatrix.com/el/troubleshooting/camera-not-detected/) |
| **Invalid license key**, **Maximum activations reached** ή **License activation failed** | Λάθος κλειδί, δεν υπάρχει ελεύθερη θέση συσκευής, ή δεν υπάρχει internet | [Η άδεια δεν ενεργοποιείται](https://docs.uavmatrix.com/el/troubleshooting/license-activation-failed/) |
| Το μόντεμ δείχνει σήμα και πάροχο, αλλά δεν φορτώνει τίποτα | APN, προτεραιότητα δικτύου ή δεδομένα της SIM | [Μόντεμ συνδεδεμένο, χωρίς internet](https://docs.uavmatrix.com/el/troubleshooting/modem-no-internet/) |
| Το πρόγραμμα περιήγησης δεν ανοίγει το `http://<device-ip>/` μετά την εγκατάσταση | Λάθος διεύθυνση, η υπηρεσία δεν τρέχει, ή η θύρα άλλαξε | [Το περιβάλλον web δεν ανοίγει](https://docs.uavmatrix.com/el/troubleshooting/web-interface-wont-open/) |
| Ο εγκαταστάτης σταματά με σφάλμα | Λειτουργικό σύστημα 32 bit, δεν υπάρχει internet, ή λίγος χώρος στο δίσκο | [Η εγκατάσταση αποτυγχάνει](https://docs.uavmatrix.com/el/troubleshooting/installation-fails/) |
| Το ZeroTier ή το Tailscale δείχνει σύνδεση, αλλά δεν μπορείτε να κάνετε ping ή να ανοίξετε το drone | Η συσκευή δεν είναι εξουσιοδοτημένη, λάθος δίκτυο, ή ο σταθμός εδάφους δεν είναι στο VPN | [Το VPN είναι συνδεδεμένο, αλλά δεν φτάνω στο drone](https://docs.uavmatrix.com/el/troubleshooting/vpn-cant-reach-drone/) |
| Η κατάσταση NTRIP δεν είναι **Streaming corrections**, ή η λήψη δεν φτάνει ποτέ στο **RTK Fixed** | Ρυθμίσεις caster, GGA, ή δέκτης που δεν κάνει RTK | [Οι διορθώσεις RTK δεν φτάνουν](https://docs.uavmatrix.com/el/troubleshooting/rtk-corrections-not-arriving/) |
| **Voltage too low - use a stronger power supply** ή **Slowed down (heat or power)** | Ασθενής τροφοδοσία ή καλώδιο, υπερθέρμανση | [Υποτάση και υποβάθμιση απόδοσης](https://docs.uavmatrix.com/el/troubleshooting/undervoltage-and-throttling/) |
| Το drone είναι **Offline** στο Fleet Manager | Το drone δεν έχει internet, η θύρα MQTT είναι μπλοκαρισμένη, ή απαιτείται νέα σύζευξη | [Το drone εμφανίζεται offline στο Fleet Manager](https://docs.uavmatrix.com/el/troubleshooting/drone-offline-fleet-manager/) |
| **Invalid pairing code**, **This pairing code has expired** ή **License is not owned by any member of this organization** | Ο κωδικός πληκτρολογήθηκε λάθος ή είναι παλιός, ή η άδεια ανήκει σε κάποιον εκτός του οργανισμού | [Ο κωδικός σύζευξης δεν είναι έγκυρος ή έχει λήξει](https://docs.uavmatrix.com/el/troubleshooting/pairing-code-invalid/) |

## Ακόμα κολλημένοι;

1. [Συλλέξτε τα αρχεία καταγραφής](https://docs.uavmatrix.com/el/troubleshooting/collect-logs/). Το αρχείο λήψης περιέχει ένα στιγμιότυπο `diagnostics.txt` με τις ρυθμίσεις και το υλικό σας, ώστε η υποστήριξη να μην χρειάζεται να τα ζητήσει.
2. Στείλτε τα στο **[support@uavmatrix.com](mailto:support@uavmatrix.com)** με την έκδοση του UAVcast-Pro, το υλικό που χρησιμοποιείτε και όσα έχετε ήδη δοκιμάσει. Μπορείτε επίσης να ρωτήσετε στο [Discord της UAVmatrix](https://discord.gg/xwqMTXh).

Σύντομες απαντήσεις σε συχνές ερωτήσεις υπάρχουν στις [Συχνές ερωτήσεις](https://docs.uavmatrix.com/el/troubleshooting/faq/).

Source: https://docs.uavmatrix.com/el/troubleshooting/
