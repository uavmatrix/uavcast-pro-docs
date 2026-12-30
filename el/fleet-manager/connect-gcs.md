# Σύνδεση σταθμού εδάφους

> Μετά τη σύζευξη, το Fleet Manager δείχνει το drone χωρίς VPN και χωρίς καμία ρύθμιση. Πετάξτε το από το MavCraft μέσω του direct link του drone, ή από το QGroundControl ή το Mission Planner μέσω του δικού VPN του drone.

Μόλις ένα drone [συζευχθεί](https://docs.uavmatrix.com/el/fleet-manager/pair-uav/), το Fleet Manager το εμφανίζει ήδη στον ζωντανό χάρτη, μεταδίδει την τηλεμετρία του και σας επιτρέπει να το ελέγχετε, χωρίς VPN και χωρίς καμία ρύθμιση. Αυτή η σύνδεση περνά από τη δική κρυπτογραφημένη σύνδεση του drone, οπότε για τις περισσότερες ομάδες **δεν υπάρχει τίποτα άλλο να κάνετε εδώ**: το ίδιο το Fleet Manager είναι ο σταθμός εδάφους σας, μέσα στο πρόγραμμα περιήγησης.

Χρειάζεστε το υπόλοιπο αυτής της σελίδας μόνο αν θέλετε να πετάτε το drone και από ξεχωριστό λογισμικό ground control στον δικό σας υπολογιστή.

> **Το VPN του Fleet Manager έχει αποσυρθεί**
>
> Το Fleet Manager δεν εκτελεί πλέον ιδιωτικό VPN για τον οργανισμό σας. Τα drone συνδέονται με το Fleet Manager μέσω της δικής τους κρυπτογραφημένης σύνδεσης, και ένας σταθμός εδάφους συνδέεται είτε μέσω του direct link του drone είτε μέσω του δικού VPN του drone, όπως περιγράφεται παρακάτω. Το Tailscale ή το ZeroTier του drone, που ρυθμίζεται στο UAVcast-Pro, εξακολουθεί να λειτουργεί.

## Πετάξτε από το MavCraft

[MavCraft](https://docs.uavmatrix.com/el/mavcraft/) είναι η εφαρμογή ground control της UAVmatrix για Windows, macOS και Linux. Συνδέεται απευθείας στο drone μέσω του **Direct link** του drone — χωρίς VPN, χωρίς προώθηση θυρών και χωρίς να ανοίξετε τίποτα στον δρομολογητή σας.

1. **Αντιγράψτε το Connect ID του drone.** Στο Fleet Manager, ανοίξτε το **Connect GCS** από την πλαϊνή γραμμή. Κάθε drone σας εμφανίζει ένα **Connect ID**, τον κωδικό που αναγνωρίζει το direct link του. Αντιγράψτε το Connect ID του drone που θέλετε να πετάξετε.
2. **Προσθέστε τη σύνδεση στο MavCraft.** Στο MavCraft, προσθέστε μια σύνδεση και επικολλήστε το Connect ID. (Αν ανοίξετε την κάρτα **Open in MavCraft** ενός drone στο Fleet Manager, το Connect ID συμπληρώνεται για εσάς.)
3. **Εγκρίνετε τον σταθμό εδάφους στο drone.** Ανοίξτε το UAVcast-Pro, μεταβείτε στα **Ground Control Stations** και, στην ενότητα **Direct link**, επιλέξτε **Allow** για τον σταθμό εδάφους που περιμένει. Επιβεβαιώστε τον 6ψήφιο κωδικό που εμφανίζει το MavCraft.

Το MavCraft λαμβάνει πλέον το βίντεο και την τηλεμετρία του drone μέσω του direct link. Κάθε σταθμός εδάφους εγκρίνεται ανά drone, οπότε κανένας χειριστής δεν φτάνει ποτέ στο drone ενός άλλου.

## Πετάξτε από το QGroundControl ή το Mission Planner

Το QGroundControl και το Mission Planner φτάνουν σε ένα drone μέσω ιδιωτικού δικτύου και όχι μέσω του direct link. Το Fleet Manager δεν παρέχει πλέον αυτό το δίκτυο, οπότε χρησιμοποιήστε το **δικό VPN του drone**:

1. **Ενεργοποιήστε ένα VPN στο UAVcast-Pro.** Στο drone, ανοίξτε το UAVcast-Pro και ενεργοποιήστε το **Tailscale** ή το **ZeroTier** στις ρυθμίσεις VPN. Δείτε [Πρόσβαση στο drone σας μέσω 4G με VPN](https://docs.uavmatrix.com/el/uavcast-pro/connectivity/vpn/).

2. **Βάλτε τον σταθμό εδάφους στο ίδιο δίκτυο.** Συνδέστε τον υπολογιστή με το QGroundControl ή το Mission Planner στο ίδιο tailnet Tailscale ή στο ίδιο δίκτυο ZeroTier, ώστε να έχει ιδιωτική διεύθυνση μαζί με το drone.

3. **Στείλτε τις ροές σε αυτόν.** Στο UAVcast-Pro, ανοίξτε το **Ground Control Stations** και προσθέστε τη διεύθυνση VPN του υπολογιστή ως προορισμό, με τις θύρες τηλεμετρίας και βίντεο. Δείτε [Αποστολή τηλεμετρίας και βίντεο σε σταθμό εδάφους](https://docs.uavmatrix.com/el/uavcast-pro/ground-stations/).

4. **Συνδέστε το λογισμικό ground control.**

   - **QGroundControl:** η τηλεμετρία στη θύρα UDP 14550 συνδέεται αυτόματα. Για το βίντεο, ανοίξτε **Application Settings → Video**, ορίστε το **Source** σε **UDP h.264 Video Stream** και τη θύρα UDP σε αυτήν που ορίσατε στο UAVcast-Pro.
   - **Mission Planner:** επιλέξτε **UDP** στην αναπτυσσόμενη λίστα σύνδεσης, πατήστε **Connect** και πληκτρολογήστε τη θύρα τηλεμετρίας.

Για πολλά drone σε έναν υπολογιστή και για τη διάταξη των θυρών, δείτε [Ροή προς πολλούς σταθμούς εδάφους](https://docs.uavmatrix.com/el/guides/multiple-ground-stations/).

Source: https://docs.uavmatrix.com/el/fleet-manager/connect-gcs/
