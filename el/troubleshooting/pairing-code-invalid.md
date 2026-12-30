# Ο κωδικός σύζευξης δεν είναι έγκυρος ή έχει λήξει

> Διορθώστε τα Invalid pairing code, This pairing code has expired και License is not owned by any member of this organization κατά τη σύζευξη ενός UAV με το Fleet Manager.

Πληκτρολογήσατε στον οδηγό **Σύζευξη συσκευής** του Fleet Manager τον κωδικό από το UAVcast-Pro, και αυτός απορρίφθηκε.

Η σύζευξη λειτουργεί προς αυτή την κατεύθυνση: **το UAVcast-Pro δείχνει τον κωδικό, και εσείς τον πληκτρολογείτε στο Fleet Manager**. Ο κωδικός έχει 8 ψηφία και ισχύει για 5 λεπτά.

![Οδηγός Σύζευξη UAV του Fleet Manager με το μήνυμα σφάλματος This pairing code has expired](https://docs.uavmatrix.com/img/screenshots/fleet-manager/pair-device--code-expired.webp)

*Το Fleet Manager απορρίπτει έναν κωδικό: το σφάλμα εμφανίζεται ως ειδοποίηση στο βήμα Κωδικός σύζευξης, εδώ This pairing code has expired.*

| Σφάλμα στο Fleet Manager | Αιτία | Διόρθωση |
| --- | --- | --- |
| **Pairing code must be 8 digits** / **Please enter a valid 8-digit code** | Λίγα ψηφία, ή γράμματα | [Έλεγχος 1](https://docs.uavmatrix.com/el/troubleshooting/pairing-code-invalid/#check-1) |
| **Invalid pairing code** | Λάθος πληκτρολόγηση, ή κωδικός που δεν υπήρξε ποτέ | [Έλεγχος 1](https://docs.uavmatrix.com/el/troubleshooting/pairing-code-invalid/#check-1) |
| **This pairing code has expired** | Πέρασαν περισσότερα από 5 λεπτά | [Έλεγχος 2](https://docs.uavmatrix.com/el/troubleshooting/pairing-code-invalid/#check-2) |
| **This pairing code has already been used** | Ο κωδικός έχει χρησιμοποιηθεί μία φορά | [Έλεγχος 2](https://docs.uavmatrix.com/el/troubleshooting/pairing-code-invalid/#check-2) |
| **License is not owned by any member of this organization** | Η άδεια του drone ανήκει σε λογαριασμό εκτός του οργανισμού | [Έλεγχος 3](https://docs.uavmatrix.com/el/troubleshooting/pairing-code-invalid/#check-3) |
| **Invalid license key** / **License has expired** / **License has been refunded** | Η άδεια του drone δεν ισχύει στο κατάστημα | [Έλεγχος 4](https://docs.uavmatrix.com/el/troubleshooting/pairing-code-invalid/#check-4) |
| **This UAV is already paired to an organization** | Είναι συζευγμένο με άλλο οργανισμό | [Έλεγχος 5](https://docs.uavmatrix.com/el/troubleshooting/pairing-code-invalid/#check-5) |
| **Too many attempts. Please wait a minute and try again.** | Όριο ρυθμού μετά από επαναλαμβανόμενες προσπάθειες | Περιμένετε ένα λεπτό |

## Έλεγχος 1: Πληκτρολογήστε τον τρέχοντα κωδικό

1. Στο UAVcast-Pro, μεταβείτε στο **Διαχείριση στόλου** και πατήστε **Σύνδεση με το Fleet Manager**.
2. Αντιγράψτε τα 8 ψηφία που εμφανίζονται κάτω από τον **Κωδικός σύζευξης**.
3. Στο Fleet Manager, μεταβείτε στο **Στόλος → Σύζευξη συσκευής**, επιλέξτε τον οργανισμό και εισαγάγετε τον κωδικό στο **Εισαγωγή κωδικού σύζευξης**.

## Έλεγχος 2: Πάρτε νέο κωδικό

Ο κωδικός ισχύει για 5 λεπτά και λειτουργεί μία φορά. Όταν το **Λήγει σε** φτάσει στο μηδέν, πατήστε ξανά **Σύνδεση με το Fleet Manager** στο UAVcast-Pro για νέο κωδικό. Αν το UAVcast-Pro δεν μπορεί καθόλου να πάρει κωδικό, εμφανίζει *Unable to connect to Fleet Manager. Please check your internet connection.*: διορθώστε πρώτα το internet του drone.

## Έλεγχος 3: Η άδεια ανήκει σε κάποιον εκτός του οργανισμού

Το Fleet Manager δέχεται μόνο drone του οποίου η άδεια UAVcast-Pro αγοράστηκε από μέλος του οργανισμού στον οποίο κάνετε σύζευξη. Η αντιστοίχιση γίνεται με τη διεύθυνση email του λογαριασμού στο κατάστημα που κατέχει την άδεια.

Διορθώστε το με έναν από αυτούς τους τρόπους:

- Προσκαλέστε τον λογαριασμό που αγόρασε την άδεια στον οργανισμό (**Ομάδα**), και μετά κάντε ξανά σύζευξη.
- Κάντε σύζευξη σε οργανισμό όπου ο κάτοχος της άδειας είναι μέλος.
- Αν η άδεια αγοράστηκε με άλλη διεύθυνση email που σας ανήκει, ζητήστε από το **[support@uavmatrix.com](mailto:support@uavmatrix.com)** να προσθέσει αυτή τη διεύθυνση ως email άδειας στον χρήστη σας στο Fleet Manager.

Δείτε [Άδειες στο Fleet Manager](https://docs.uavmatrix.com/el/fleet-manager/licenses/).

## Έλεγχος 4: Η άδεια δεν ισχύει

Ανοίξτε **Εφαρμογή → Διαχείριση αδειών** στο drone και ελέγξτε την **Κατάσταση άδειας**. Μια ληγμένη ή επιστραμμένη άδεια πρέπει να ανανεωθεί στο [uavmatrix.com](https://uavmatrix.com/). Αν το ίδιο το UAVcast-Pro δεν έχει ενεργή άδεια, δεν μπορεί να ζητήσει κωδικό (*No valid license found. Please activate your license first.*): δείτε [Η άδεια του UAVcast-Pro δεν ενεργοποιείται](https://docs.uavmatrix.com/el/troubleshooting/license-activation-failed/).

## Έλεγχος 5: Ήδη συζευγμένο αλλού

Ένα UAV ανήκει σε έναν οργανισμό. Για να το μετακινήσετε, αφαιρέστε το πρώτα από τον παλιό οργανισμό. Η σύζευξη ξανά στον ίδιο οργανισμό επιτρέπεται και κρατά το ιστορικό του UAV. Δείτε [Αφαίρεση ή μεταφορά ενός UAV](https://docs.uavmatrix.com/el/fleet-manager/fleet/remove-or-transfer/).

## Ακόμα απορρίπτεται;

Στείλτε το ακριβές κείμενο του σφάλματος, το όνομα υπολογιστή του UAV και το όνομα του οργανισμού στο **[support@uavmatrix.com](mailto:support@uavmatrix.com)**.

Σχετικά: [Σύζευξη του Fleet Manager στο UAVcast-Pro](https://docs.uavmatrix.com/el/uavcast-pro/fleet-pairing/) · [Σύζευξη του πρώτου UAV](https://docs.uavmatrix.com/el/fleet-manager/pair-uav/)

Source: https://docs.uavmatrix.com/el/troubleshooting/pairing-code-invalid/
