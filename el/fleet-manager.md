# Fleet Manager

> Το UAVmatrix Fleet Manager παρακολουθεί κάθε drone με UAVcast-Pro σε έναν ζωντανό χάρτη, με τηλεχειρισμό, αποστολές, σύνδεση σταθμών εδάφους και ρόλους ομάδας.

Το UAVmatrix Fleet Manager είναι εφαρμογή web στη διεύθυνση [fleet-manager.uavmatrix.com](https://fleet-manager.uavmatrix.com/) για τη διαχείριση πολλών drone από ένα σημείο. Κάθε drone με UAVcast-Pro μπορεί να συζευχθεί με τον οργανισμό σας. Έπειτα το βλέπετε σε έναν ζωντανό χάρτη, ανοίγετε το τερματικό του, στέλνετε εντολές, ανεβάζετε αποστολές και δρομολογείτε το βίντεο και την τηλεμετρία του προς τους σταθμούς εδάφους που χρησιμοποιούν οι πιλότοι σας.

![Πίνακας ελέγχου του Fleet Manager με κάρτες στατιστικών, λίστα Κατάσταση drone και Πρόσφατη δραστηριότητα](https://docs.uavmatrix.com/img/screenshots/fleet-manager/dashboard.webp)

*Πίνακας ελέγχου: κάρτες στατιστικών, η λίστα Κατάσταση drone και η Πρόσφατη δραστηριότητα από αρκετά μέλη της ομάδας.*

## Τι μπορείτε να κάνετε

[Προσθήκη του πρώτου droneΣυζεύξτε ένα drone με UAVcast-Pro με κωδικό 8 ψηφίων, σε περίπου δύο λεπτά.](https://docs.uavmatrix.com/el/fleet-manager/pair-uav/)[Παρακολούθηση του στόλου ζωντανάΌλα τα drone σε έναν χάρτη, με κύκλους κατάστασης, ίχνος 5 λεπτών και λειτουργία ακολούθησης.](https://docs.uavmatrix.com/el/fleet-manager/map/)[Τηλεχειρισμός των droneΛειτουργίες πτήσης, οπλισμός και αφοπλισμός, αποστολές και βαθμονόμηση πριν από την πτήση, από το πρόγραμμα περιήγησης.](https://docs.uavmatrix.com/el/fleet-manager/fleet/remote-control/)[Σύνδεση σταθμού εδάφουςΠετάξτε από το MavCraft μέσω του direct link του drone, ή από QGroundControl ή Mission Planner μέσω του δικού σας VPN.](https://docs.uavmatrix.com/el/fleet-manager/connect-gcs/)[Πρόσκληση της ομάδας σαςΡόλοι Κάτοχος, Διαχειριστής και Θεατής ανά οργανισμό.](https://docs.uavmatrix.com/el/fleet-manager/team/)[Σχεδιασμός αποστολώνΣχεδιάστε σημεία διαδρομής, αποθηκεύστε αποστολές για τον οργανισμό και ανεβάστε τις σε οποιοδήποτε drone.](https://docs.uavmatrix.com/el/fleet-manager/missions/)

## Πώς λειτουργούν μαζί

Το Fleet Manager δεν επικοινωνεί ποτέ απευθείας με τον ελεγκτή πτήσης. Το κάνει το UAVcast-Pro στον συνοδευτικό υπολογιστή του drone, και κρατά μία κρυπτογραφημένη σύνδεση με το Fleet Manager:

1. **Σύζευξη.** Το UAVcast-Pro ζητά από το Fleet Manager έναν κωδικό σύζευξης. Εσείς πληκτρολογείτε τον κωδικό στο Fleet Manager. Έπειτα, το Fleet Manager δίνει στο drone το δικό του πιστοποιητικό πελάτη.
2. **Κανάλι ελέγχου.** Το drone συνδέεται με τον broker MQTT του Fleet Manager μέσω TLS, στη θύρα **8883**, με ταυτοποίηση με εκείνο το πιστοποιητικό. Η τηλεμετρία, τα heartbeat, οι εντολές, οι συνεδρίες τερματικού και η απομακρυσμένη πρόσβαση στο περιβάλλον web του UAVcast-Pro περνούν όλα από αυτή τη σύνδεση. Λειτουργεί μέσω NAT και δικτύων κινητής, επειδή το drone συνδέεται πάντα προς τα έξω.
3. **Λογισμικό σταθμού εδάφους (προαιρετικό).** Για να πετάξετε το drone και από λογισμικό στον δικό σας υπολογιστή, το MavCraft συνδέεται μέσω του direct link του drone, και το QGroundControl ή το Mission Planner μέσω του δικού VPN του drone. Το Fleet Manager δεν χρειάζεται τίποτα από αυτά για να δείχνει και να ελέγχει το drone. Δείτε [Σύνδεση σταθμού εδάφους](https://docs.uavmatrix.com/el/fleet-manager/connect-gcs/).

## Έννοιες

| Όρος | Τι σημαίνει στο Fleet Manager |
| --- | --- |
| **Οργανισμός** | Η εταιρεία ή η ομάδα σας. Τα drone, οι αποστολές και τα μέλη ανήκουν σε έναν οργανισμό. Κάθε χρήστης μπορεί να κατέχει έναν οργανισμό και να είναι μέλος όσων θέλει άλλων. |
| **Drone** | Ένα drone (ή ρόβερ, σκάφος ή άλλο όχημα) με UAVcast-Pro, συζευγμένο με έναν οργανισμό τη φορά. Το Fleet Manager το αναγνωρίζει με ένα αναγνωριστικό συσκευής που το UAVcast-Pro παράγει από τον σειριακό αριθμό της CPU του συνοδευτικού υπολογιστή και τον δίσκο εκκίνησης, ώστε να διατηρεί την ταυτότητά του μετά από επανεκκινήσεις και αλλαγές δικτύου. |
| **Σύζευξη** | Σύνδεση ενός drone με έναν οργανισμό, με κωδικό 8 ψηφίων που εμφανίζει το UAVcast-Pro. Ο κωδικός ισχύει για 5 λεπτά. |
| **Σταθμός εδάφους (GCS)** | Ένας φορητός ή επιτραπέζιος υπολογιστής με MavCraft, QGroundControl, Mission Planner ή παρόμοιο πρόγραμμα που λαμβάνει το βίντεο και την τηλεμετρία ενός drone. Δείτε [Σύνδεση σταθμού εδάφους](https://docs.uavmatrix.com/el/fleet-manager/connect-gcs/). |
| **Connect ID** | Ο κωδικός που αναγνωρίζει το direct link ενός drone. Επικολλήστε τον στο MavCraft για να πετάξετε το drone χωρίς VPN. |
| **Ρόλοι** | **Κάτοχος**, **Διαχειριστής** ή **Θεατής**, ορισμένοι ανά οργανισμό. Οι Θεατές μπορούν να παρακολουθούν· οι Διαχειριστές και ο Κάτοχος μπορούν να κάνουν σύζευξη, να ελέγχουν και να ρυθμίζουν. Δείτε [Ρόλοι και δικαιώματα](https://docs.uavmatrix.com/el/fleet-manager/team/roles-and-permissions/). |
| **Άδειες και θέσεις** | Κάθε συζευγμένο drone χρειάζεται ενεργή άδεια UAVcast-Pro που ανήκει σε μέλος του οργανισμού. Τα μέλη της ομάδας δεν καταναλώνουν θέσεις. Δείτε [Άδειες](https://docs.uavmatrix.com/el/fleet-manager/licenses/). |
| **Κατάσταση και ειδοποιήσεις** | Ενδείξεις σε σύνδεση, εκτός σύνδεσης, χωρίς MAVLink και GPS στον χάρτη και στη λίστα του στόλου, καθώς και ανακοινώσεις συστήματος. Δείτε [Ενδείξεις κατάστασης και ειδοποιήσεις](https://docs.uavmatrix.com/el/fleet-manager/alerts-and-status/). |

## Τι χρειάζεστε

Το Fleet Manager περιλαμβάνεται στην άδεια του UAVcast-Pro σας: χωρίς ξεχωριστή συνδρομή και χωρίς επιπλέον θέσεις.

> Το Fleet Manager περιλαμβάνεται με την άδεια UAVcast-Pro. Κάθε drone που συζεύγνετε χρειάζεται μία.
>
> [Αγορά UAVcast-Pro](https://uavmatrix.com/el/checkout) · [Δείτε πακέτα και τιμές](https://uavmatrix.com/el/products)

- Ένας λογαριασμός UAVmatrix (ο ίδιος που χρησιμοποιείτε στο [uavmatrix.com](https://uavmatrix.com/) για να αγοράζετε άδειες).
- Τουλάχιστον ένας συνοδευτικός υπολογιστής με εγκατεστημένο το UAVcast-Pro και ενεργοποιημένη άδεια. Δείτε [Εγκατάσταση](https://docs.uavmatrix.com/el/get-started/installation/) και [Ενεργοποίηση της άδειας σας](https://docs.uavmatrix.com/el/get-started/license-activation/).
- Σύνδεση στο internet στο drone, με εξερχόμενο HTTPS (443) και ανοιχτή θύρα TCP **8883**.

## Ξεκινήστε εδώ

1. [Ρυθμίστε τον οργανισμό σας](https://docs.uavmatrix.com/el/fleet-manager/set-up-organization/)
2. [Προσθέστε το πρώτο σας drone](https://docs.uavmatrix.com/el/fleet-manager/pair-uav/)
3. [Συνδέστε έναν σταθμό εδάφους](https://docs.uavmatrix.com/el/fleet-manager/connect-gcs/)
4. [Προσκαλέστε την ομάδα σας](https://docs.uavmatrix.com/el/fleet-manager/team/)

Source: https://docs.uavmatrix.com/el/fleet-manager/
