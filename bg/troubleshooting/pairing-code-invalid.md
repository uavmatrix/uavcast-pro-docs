# Кодът за сдвояване е невалиден или изтекъл

> Поправете Невалиден код за сдвояване, Този код за сдвояване е изтекъл и Лицензът не е притежаван от никой член на тази организация при сдвояване на UAV с Fleet Manager.

Въвеждате кода от UAVcast-Pro в съветника **Сдвояване на устройство** на Fleet Manager и той е отхвърлен.

Сдвояването работи в тази посока: UAVcast-Pro показва кода, а вие го въвеждате във Fleet Manager. Кодът има 8 цифри и е валиден 5 минути.

![Съветник Сдвояване на UAV във Fleet Manager с грешка: Този код за сдвояване е изтекъл](https://docs.uavmatrix.com/img/screenshots/fleet-manager/pair-device--code-expired.webp)

*Fleet Manager отхвърля код: грешката се показва като съобщение на стъпката Код за сдвояване, тук Този код за сдвояване е изтекъл.*

| Грешка във Fleet Manager | Причина | Корекция |
| --- | --- | --- |
| **Кодът за сдвояване трябва да е от 8 цифри** / **Въведете валиден 8-цифрен код** | Твърде малко цифри или букви | [Проверка 1](https://docs.uavmatrix.com/bg/troubleshooting/pairing-code-invalid/#check-1) |
| **Невалиден код за сдвояване** | Печатна грешка или код, който никога не е съществувал | [Проверка 1](https://docs.uavmatrix.com/bg/troubleshooting/pairing-code-invalid/#check-1) |
| **Този код за сдвояване е изтекъл** | Минаха повече от 5 минути | [Проверка 2](https://docs.uavmatrix.com/bg/troubleshooting/pairing-code-invalid/#check-2) |
| **Този код за сдвояване вече е използван** | Кодът е използван веднъж | [Проверка 2](https://docs.uavmatrix.com/bg/troubleshooting/pairing-code-invalid/#check-2) |
| **Лицензът не е притежаван от никой член на тази организация** | Лицензът на дрона е на акаунт извън организацията | [Проверка 3](https://docs.uavmatrix.com/bg/troubleshooting/pairing-code-invalid/#check-3) |
| **Невалиден лицензен ключ** / **Лицензът е изтекъл** / **Сумата за лиценза е възстановена** | Лицензът на дрона не е валиден в магазина | [Проверка 4](https://docs.uavmatrix.com/bg/troubleshooting/pairing-code-invalid/#check-4) |
| **Този UAV вече е сдвоен с организация** | UAV е сдвоен с друга организация | [Проверка 5](https://docs.uavmatrix.com/bg/troubleshooting/pairing-code-invalid/#check-5) |
| **Твърде много опити. Изчакайте минута и опитайте отново.** | Ограничение след повтарящи се опити | Изчакайте една минута |

## Проверка 1: Въведете текущия код

1. В UAVcast-Pro отидете на **Управление на флота** и натиснете **Свързване с Fleet Manager**.
2. Копирайте 8-те цифри под **Код за сдвояване**.
3. Във Fleet Manager отидете на **Флот → Сдвояване на устройство**, изберете организацията и въведете кода в **Въведете код за сдвояване**.

## Проверка 2: Вземете нов код

Кодът е валиден 5 минути и работи само веднъж. Когато **Изтича след** стигне нула, натиснете отново **Свързване с Fleet Manager** в UAVcast-Pro за нов код. Ако UAVcast-Pro изобщо не може да вземе код, показва *Unable to connect to Fleet Manager. Please check your internet connection.*: първо оправете интернета на дрона.

## Проверка 3: Лицензът е на някого извън организацията

Fleet Manager приема само дрон, чийто лиценз за UAVcast-Pro е купен от член на организацията, в която сдвоявате. Съвпадението се прави по имейл адреса на акаунта в магазина, който притежава лиценза.

Оправете го по един от тези начини:

- Поканете акаунта, който е купил лиценза, в организацията (**Екип**), след което сдвоете отново.
- Сдвоете в организация, където собственикът на лиценза е член.
- Ако лицензът е купен с друг ваш имейл адрес, помолете **[support@uavmatrix.com](mailto:support@uavmatrix.com)** да добави този адрес като лицензионен имейл към вашия потребител във Fleet Manager.

Вижте [Лицензи във Fleet Manager](https://docs.uavmatrix.com/bg/fleet-manager/licenses/).

## Проверка 4: Лицензът не е валиден

Отворете **Приложение → Управление на лицензи** на дрона и проверете **Състояние на лиценза**. Изтекъл или възстановен лиценз трябва да се поднови на [uavmatrix.com](https://uavmatrix.com/). Ако самият UAVcast-Pro няма активен лиценз, той не може да поиска код (*No valid license found. Please activate your license first.*): вижте [Лицензът не се активира](https://docs.uavmatrix.com/bg/troubleshooting/license-activation-failed/).

## Проверка 5: Вече е сдвоен другаде

UAV принадлежи към една организация. За да го преместите, първо го премахнете от старата организация. Повторното сдвояване в същата организация е разрешено и запазва историята на UAV. Вижте [Премахване или прехвърляне на UAV](https://docs.uavmatrix.com/bg/fleet-manager/fleet/remove-or-transfer/).

## Още отхвърлено?

Изпратете точния текст на грешката, името на хоста на UAV и името на организацията на **[support@uavmatrix.com](mailto:support@uavmatrix.com)**.

Свързано: [Сдвояване с Fleet Manager от UAVcast-Pro](https://docs.uavmatrix.com/bg/uavcast-pro/fleet-pairing/) · [Сдвоете първия си UAV](https://docs.uavmatrix.com/bg/fleet-manager/pair-uav/)

Source: https://docs.uavmatrix.com/bg/troubleshooting/pairing-code-invalid/
