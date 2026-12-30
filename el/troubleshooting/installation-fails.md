# Η εγκατάσταση αποτυγχάνει

> Διορθώστε σφάλματα του εγκαταστάτη του UAVcast-Pro, όπως No installation candidate found ή failed dependencies: ελέγξτε το λειτουργικό 64 bit, το internet, τον δίσκο και το αρχείο καταγραφής του εγκαταστάτη.

Εκτελέσατε `curl -fsSL https://install.uavmatrix.com | sudo bash` και σταμάτησε με σφάλμα, κόλλησε, ή τελείωσε χωρίς να λειτουργεί το περιβάλλον web.

| Τι βλέπετε | Πιθανή αιτία | Ξεκινήστε από |
| --- | --- | --- |
| No installation candidate for … found! | Λειτουργικό σύστημα 32 bit ή μη υποστηριζόμενη αρχιτεκτονική | [Έλεγχος 1](https://docs.uavmatrix.com/el/troubleshooting/installation-fails/#check-1) |
| Failed to update package lists, ή Failed to install dependencies | Δεν υπάρχει internet, ή χαλασμένη ρύθμιση apt | [Έλεγχος 2](https://docs.uavmatrix.com/el/troubleshooting/installation-fails/#check-2) |
| Κολλάει για πολύ ώρα σε Pi Zero 2 W | Λίγη μνήμη και αργή αποθήκευση | [Έλεγχος 3](https://docs.uavmatrix.com/el/troubleshooting/installation-fails/#check-3) |
| Service failed to start | Ένα στοιχείο δεν μπόρεσε να ξεκινήσει μετά την εγκατάσταση | [Έλεγχος 4](https://docs.uavmatrix.com/el/troubleshooting/installation-fails/#check-4) |

## Έλεγχος 1: Λειτουργικό σύστημα 64 bit

Το UAVcast-Pro v6 χρειάζεται λειτουργικό 64 bit: arm64 ή amd64 (PC x86). Σε arm64, οι πλακέτες που δεν είναι Raspberry Pi (Jetson και άλλες πλακέτες ARM) χρειάζονται UAVcast-Pro 6.5.3 ή νεότερο· οι παλαιότεροι εγκαταστάτες σταματούν με *Device is not a Raspberry Pi*.

```bash
dpkg --print-architecture   # must print arm64 or amd64
uname -m                    # aarch64 or x86_64
```

Αν δείτε `armhf`, `armv7l` ή `i686`, έχετε λειτουργικό 32 bit. Γράψτε το **Raspberry Pi OS (64-bit)** με το Raspberry Pi Imager και εγκαταστήστε ξανά. Τα υποστηριζόμενα συστήματα είναι Raspberry Pi OS, Debian και Ubuntu· δείτε [Υποστηριζόμενο υλικό](https://docs.uavmatrix.com/el/reference/supported-hardware/).

## Έλεγχος 2: Internet και apt

Ο εγκαταστάτης κατεβάζει το UAVcast-Pro και πακέτα συστήματος, και εγκαθιστά το ZeroTier και το Tailscale.

1. Ελέγξτε την πρόσβαση στο internet: `curl -I https://install.uavmatrix.com`.
2. Τρέξτε το `sudo apt update` με το χέρι και διορθώστε όποια σφάλματα εμφανίσει, για παράδειγμα ένα αποθετήριο τρίτου με ληγμένο κλειδί.
3. Τρέξτε ξανά τον εγκαταστάτη. Είναι ασφαλές να τον τρέξετε περισσότερες από μία φορές.

## Έλεγχος 3: Πλακέτες χαμηλής ισχύος

Σε Raspberry Pi Zero 2 W η εγκατάσταση διαρκεί πολύ περισσότερο απ' ό,τι σε Pi 4 ή 5, και ο εγκαταστάτης δείχνει εκτίμηση χρόνου. Αφήστε την να τελειώσει. Χρησιμοποιήστε γρήγορη κάρτα SD και σταθερή τροφοδοσία: μια επανεκκίνηση από υποτάση κατά την εγκατάσταση αφήνει μισοτελειωμένη εγκατάσταση.

## Έλεγχος 4: Διαβάστε το αρχείο καταγραφής του εγκαταστάτη

Ο εγκαταστάτης γράφει τα πάντα στο `/opt/uavcast-pro/installer.log`.

```bash
sudo tail -n 100 /opt/uavcast-pro/installer.log
```

Κοιτάξτε τις τελευταίες γραμμές σφάλματος. Αν ο εγκαταστάτης αποτύχει πριν μπορέσει να δημιουργήσει το `/opt/uavcast-pro`, το αρχείο καταγραφής βρίσκεται στο `/tmp/uavcast-installer.log`.

## Εγκατάσταση συγκεκριμένης έκδοσης

Για να δείτε τις εκδόσεις που υπάρχουν για την αρχιτεκτονική σας, ή για να εγκαταστήσετε μία από αυτές:

```bash
curl -fsSL https://install.uavmatrix.com | bash -s -- -l          # list versions
curl -fsSL https://install.uavmatrix.com | sudo bash -s -- -b 6.5.2  # install 6.5.2
```

## Ακόμα αποτυγχάνει;

Στείλτε το `/opt/uavcast-pro/installer.log`, την έξοδο του `cat /etc/os-release` και του `dpkg --print-architecture`, και το μοντέλο της πλακέτας σας στο **[support@uavmatrix.com](mailto:support@uavmatrix.com)**.

Σχετικά: [Εγκατάσταση UAVcast-Pro](https://docs.uavmatrix.com/el/get-started/installation/)

Source: https://docs.uavmatrix.com/el/troubleshooting/installation-fails/
