# Το περιβάλλον web δεν ανοίγει

> Δεν ανοίγει το UAVcast-Pro στο http://device-ip μετά την εγκατάσταση; Βρείτε τη σωστή διεύθυνση, ελέγξτε την υπηρεσία uavcast-web, τη θύρα του διακομιστή και τη θύρα 80.

Ο εγκαταστάτης τελείωσε, αλλά το `http://<device-ip>/` λήγει, αρνείται τη σύνδεση ή δείχνει τη σελίδα άλλου προγράμματος.

| Τι βλέπετε | Πιθανή αιτία | Ξεκινήστε από |
| --- | --- | --- |
| Timeout, ή η σελίδα δεν φορτώνει ποτέ | Λάθος διεύθυνση, ή ο υπολογιστής σας είναι σε άλλο δίκτυο | [Έλεγχος 1](https://docs.uavmatrix.com/el/troubleshooting/web-interface-wont-open/#check-1) |
| Connection refused | Η υπηρεσία web δεν τρέχει | [Έλεγχος 2](https://docs.uavmatrix.com/el/troubleshooting/web-interface-wont-open/#check-2) |
| Άλλη σελίδα web, για παράδειγμα nginx ή Apache | Κάτι άλλο χρησιμοποιεί τη θύρα 80 | [Έλεγχος 3](https://docs.uavmatrix.com/el/troubleshooting/web-interface-wont-open/#check-3) |
| Δούλευε πριν, σταμάτησε μετά από αλλαγή ρυθμίσεων | Η θύρα του διακομιστή άλλαξε | [Έλεγχος 4](https://docs.uavmatrix.com/el/troubleshooting/web-interface-wont-open/#check-4) |
| Φορτώνει, αλλά κάθε σελίδα πάει στο Εφαρμογή | Δεν υπάρχει ακόμα ενεργή άδεια | [Έλεγχος 5](https://docs.uavmatrix.com/el/troubleshooting/web-interface-wont-open/#check-5) |

## Έλεγχος 1: Χρησιμοποιήστε τη σωστή διεύθυνση

Το περιβάλλον web τρέχει στη **θύρα 80** από προεπιλογή, οπότε η διεύθυνση είναι απλώς `http://<device-ip>/`.

1. Βρείτε τη διεύθυνση IP της συσκευής. Ο εγκαταστάτης τη γράφει στο τέλος. Στη συσκευή μπορείτε επίσης να τρέξετε `hostname -I`.
2. Σε Raspberry Pi με την προεπιλεγμένη ονομασία, δοκιμάστε `http://raspberrypi.local/`.
3. Χρησιμοποιήστε `http://`, όχι `https://`. Το περιβάλλον web δεν εξυπηρετεί HTTPS.
4. Βεβαιωθείτε ότι ο υπολογιστής σας είναι στο ίδιο δίκτυο με τη συσκευή, ή στο ίδιο VPN. Μέσω 4G πρέπει να χρησιμοποιήσετε τη διεύθυνση VPN του drone.

## Έλεγχος 2: Τρέχει η υπηρεσία web;

Στη συσκευή, τρέξτε:

```bash
sudo systemctl status uavcast-web
```

Πρέπει να γράφει **active (running)**. Αν όχι, ξεκινήστε την και διαβάστε γιατί σταμάτησε:

```bash
sudo systemctl restart uavcast-web
journalctl -u uavcast-web --since "1 hour ago"
```

Το περιβάλλον web χρειάζεται και τις υπηρεσίες παρασκηνίου. Ελέγξτε τις με τον ίδιο τρόπο: `uavcast-factory`, `mavlink-manager`, `uavcast-camera` και `redis-server`. Η πλήρης λίστα βρίσκεται στο [Υπηρεσίες και αρχεία](https://docs.uavmatrix.com/el/reference/services-and-files/).

## Έλεγχος 3: Η θύρα 80 είναι ήδη σε χρήση

Αν είναι εγκατεστημένος άλλος διακομιστής ιστού στη συσκευή, μπορεί να κρατά τη θύρα 80. Βρείτε ποιος ακούει:

```bash
sudo ss -ltnp | grep ':80 '
```

Σταματήστε και απενεργοποιήστε τον άλλο διακομιστή (για παράδειγμα `sudo systemctl disable --now nginx`), και μετά επανεκκινήστε το `uavcast-web`.

## Έλεγχος 4: Η θύρα του διακομιστή άλλαξε

Το **Εφαρμογή → Ρυθμίσεις → Θύρα διακομιστή** μετακινεί το περιβάλλον web σε άλλη θύρα, και η διεύθυνση γίνεται `http://<device-ip>:<port>/`. Αν δεν θυμάστε τη θύρα, διαβάστε την στη συσκευή:

```bash
grep SERVER_PORT /etc/systemd/system/uavcast-web.service
```

## Έλεγχος 5: Κάθε σελίδα πηγαίνει στο Εφαρμογή

Αυτό είναι αναμενόμενο μέχρι να υπάρχει ενεργή άδεια στη συσκευή. Ενεργοποιήστε την στο **Εφαρμογή → Διαχείριση αδειών**. Αν αποτύχει, δείτε [Η άδεια του UAVcast-Pro δεν ενεργοποιείται](https://docs.uavmatrix.com/el/troubleshooting/license-activation-failed/).

## Έλεγχος 6: Ο εγκαταστάτης δεν τελείωσε

Αν το `uavcast-web` δεν υπάρχει (`Unit uavcast-web.service could not be found`), η εγκατάσταση σταμάτησε νωρίς. Δείτε [Η εγκατάσταση αποτυγχάνει](https://docs.uavmatrix.com/el/troubleshooting/installation-fails/).

## Ακόμα δεν λειτουργεί;

Στείλτε την έξοδο του `systemctl status uavcast-web` και του `journalctl -u uavcast-web --since yesterday`, μαζί με το `/opt/uavcast-pro/installer.log`, στο **[support@uavmatrix.com](mailto:support@uavmatrix.com)**.

Σχετικά: [Εγκατάσταση UAVcast-Pro](https://docs.uavmatrix.com/el/get-started/installation/) · [Ρυθμίσεις εφαρμογής](https://docs.uavmatrix.com/el/uavcast-pro/application-settings/)

Source: https://docs.uavmatrix.com/el/troubleshooting/web-interface-wont-open/
