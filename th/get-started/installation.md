# ติดตั้ง UAVcast-Pro

> ติดตั้ง UAVcast-Pro ด้วยคำสั่งเดียวบน Raspberry Pi OS, Debian หรือ Ubuntu 64 บิต (arm64 หรือ amd64) จากนั้นเปิดเว็บอินเทอร์เฟซและสร้างผู้ดูแลระบบ

ติดตั้งด้วยคำสั่งเดียว

```bash
curl -fsSL https://install.uavmatrix.com | sudo bash
```

รันบนคอมพิวเตอร์ร่วม (Raspberry Pi OS 64 บิต, Debian หรือ Ubuntu ที่มีอินเทอร์เน็ต) ขั้นตอนด้านล่างอธิบายว่าคำสั่งทำอะไรและวิธีเตรียมอุปกรณ์

> คุณต้องมีไลเซนส์ UAVcast-Pro เพื่อเปิดใช้งานโดรน ซื้อได้ในร้านค้า UAVmatrix
>
> [ซื้อ UAVcast-Pro](https://uavmatrix.com/th/checkout) · [ดูแพ็กเกจและราคา](https://uavmatrix.com/th/products)

UAVcast-Pro ติดตั้งได้ด้วยคำสั่งเดียวบนระบบ Linux 64 บิตที่ใช้ Debian ไม่ว่าจะเป็น Raspberry Pi OS, Debian หรือ Ubuntu บน arm64 หรือ amd64 ตัวติดตั้งจะดาวน์โหลดรุ่นล่าสุด ติดตั้งแพ็กเกจและเซอร์วิสที่จำเป็น แล้วแสดงที่อยู่ของเว็บอินเทอร์เฟซเมื่อเสร็จ ใช้เวลาประมาณ 10 นาที หรือประมาณ 30 นาทีบน Raspberry Pi Zero 2 W, 2 หรือ 3

## ก่อนเริ่ม

- ระบบ 64 บิตบนคอมพิวเตอร์ร่วม ตรวจด้วย `uname -m` ผลลัพธ์ต้องเป็น `aarch64` หรือ `x86_64`
- มีพื้นที่ว่างอย่างน้อย 500 MB บนดิสก์หลัก (`df -h /`)
- มีการเชื่อมต่ออินเทอร์เน็ตบนอุปกรณ์ระหว่างการติดตั้ง
- SSH หรือคีย์บอร์ดกับจอของอุปกรณ์ และผู้ใช้ที่มีสิทธิ์ `sudo`

## ขั้นตอนที่ 1: เขียนระบบปฏิบัติการ

**Raspberry Pi**

1. เปิด [Raspberry Pi Imager](https://www.raspberrypi.com/software/) แล้วเลือกรุ่น Pi ของคุณ
2. เลือก **Raspberry Pi OS (64-bit)** เวอร์ชัน Lite ก็เพียงพอ และจะเหลือ CPU ให้วิดีโอมากขึ้น
3. เปิดการตั้งค่าการปรับแต่ง OS ตั้งชื่อโฮสต์ ชื่อผู้ใช้และรหัสผ่าน Wi-Fi และประเทศ แล้วเปิด SSH
4. เขียนลงการ์ด ใส่การ์ดลงใน Pi แล้วเปิดเครื่อง

Ubuntu Server 64 บิตสำหรับ Raspberry Pi ก็ใช้ได้เช่นกัน

**บอร์ด arm64 อื่น ๆ**

เขียนอิมเมจ Ubuntu หรือ Debian 64 บิตของผู้ผลิต (เช่น Ubuntu ของ JetPack บน NVIDIA Jetson) ตั้งค่าเริ่มต้นตอนบูตครั้งแรกให้เสร็จ แล้วเปิด SSH

บอร์ด arm64 ที่ไม่ใช่ Raspberry Pi ต้องใช้ UAVcast-Pro 6.5.3 ขึ้นไป ตัวติดตั้งรุ่นเก่าจะหยุดพร้อมข้อความ *Device is not a Raspberry Pi*

**พีซี x86-64**

ติดตั้ง Debian หรือ Ubuntu 64 บิต (Server หรือ Desktop) ตัวติดตั้งไม่ตรวจเวอร์ชันของระบบ จึงควรใช้รุ่นปัจจุบันที่ยังได้รับการสนับสนุน เช่น Ubuntu 22.04 LTS หรือใหม่กว่า

จากนั้นเข้าสู่ระบบผ่าน SSH และอัปเดตระบบ:

```bash
sudo apt update && sudo apt full-upgrade -y
```

## ขั้นตอนที่ 2: รันตัวติดตั้ง

บนโดรน:

```bash
curl -fsSL https://install.uavmatrix.com | sudo bash
```

ตัวติดตั้งจะ:

1. ตรวจสถาปัตยกรรมและดาวน์โหลดรุ่นที่ตรงกันไปยัง `/opt/uavcast-pro`
2. ติดตั้งแพ็กเกจระบบที่ต้องใช้ ได้แก่ NetworkManager, ModemManager, GStreamer, v4l-utils, Redis, Python และอื่น ๆ
3. บน Raspberry Pi จะปล่อย GPIO UART ให้ตัวควบคุมการบินใช้งาน (ลบคอนโซลอนุกรมออกจาก `cmdline.txt` และย้าย Bluetooth ออกจาก UART) และเพิ่มพื้นที่หน่วยความจำสำหรับกล้องในกรณีที่ใช้กล้องสองตัว ไฟล์ `config.txt` และ `cmdline.txt` เดิมจะถูกสำรองไว้ก่อน
4. ติดตั้ง ZeroTier, Tailscale, mavlink-router และ MediaMTX
5. ติดตั้งและเริ่มเซอร์วิสของ UAVcast-Pro
6. ตรวจว่าเครื่องมือสำคัญมีครบ แล้วแสดงที่อยู่เว็บ

เมื่อติดตั้งเสร็จ คุณจะเห็นข้อความดังนี้:

```text
✅ Installation completed successfully!

Please reboot your device to complete the installation.

To access the UAVcast-Pro web interface, open your browser and navigate to:
http://192.168.1.50
```

รีบูตเพื่อให้การเปลี่ยนแปลงของ UART และกล้องมีผล:

```bash
sudo reboot
```

> **ให้บอร์ดที่ช้ารันจนเสร็จ**
>
> บน Pi Zero 2 W แถบความคืบหน้าอาจค้างนานเป็นนาทีขณะที่ apt ทำงาน อย่าเริ่มการติดตั้งอีกครั้ง ตัวติดตั้งจะไม่รันสองครั้ง และการรันซ้ำจะยิ่งทำให้ตัวแรกช้าลง บันทึกฉบับเต็มอยู่ที่ `/opt/uavcast-pro/installer.log`

### ติดตั้งเวอร์ชันที่ต้องการ

แสดงรายการเวอร์ชันที่มีสำหรับสถาปัตยกรรมของคุณ:

```bash
curl -fsSL https://install.uavmatrix.com | bash -s -- -l
```

ติดตั้งเวอร์ชันหนึ่งด้วย `-b`:

```bash
curl -fsSL https://install.uavmatrix.com | sudo bash -s -- -b 6.5.2
```

คุณยังสลับเวอร์ชันภายหลังได้จากเว็บอินเทอร์เฟซ ดู [อัปเดต UAVcast-Pro](https://docs.uavmatrix.com/th/get-started/updating/)

## ขั้นตอนที่ 3: เปิดเว็บอินเทอร์เฟซ

บนคอมพิวเตอร์ที่อยู่ในเครือข่ายเดียวกัน เปิดเบราว์เซอร์แล้วไปที่ที่อยู่ที่ตัวติดตั้งแสดง เช่น `http://192.168.1.50` เว็บอินเทอร์เฟซทำงานบนพอร์ต **80**

หากไม่ทราบที่อยู่:

- ลองใช้ชื่อโฮสต์ที่คุณตั้งไว้ใน Raspberry Pi Imager เช่น `http://raspberrypi.local` วิธีนี้ต้องใช้ mDNS ซึ่งใช้ได้ในเครือข่ายบ้านส่วนใหญ่ และบน macOS, Linux และ Windows 10 ขึ้นไป
- ดูอุปกรณ์ในรายการไคลเอนต์ที่เชื่อมต่อกับเราเตอร์ของคุณ
- บนอุปกรณ์ ให้รัน `hostname -I`

หน้าแรกที่คุณเห็นคือ **แอปพลิเคชัน** เพราะ UAVcast-Pro ยังไม่มีไลเซนส์ แถบด้านข้างจะเป็นสีเทาและแสดง *ฟีเจอร์นี้ต้องใช้ไลเซนส์* จนกว่าอุปกรณ์จะได้รับไลเซนส์

## ขั้นตอนที่ 4: เปิดใช้งานไลเซนส์

ที่ **แอปพลิเคชัน → ตัวจัดการไลเซนส์** ให้วางคีย์ของคุณลงในช่อง **ป้อนคีย์ไลเซนส์** แล้วเลือก **ตรวจสอบ** อุปกรณ์ต้องมีอินเทอร์เน็ตสำหรับขั้นตอนนี้ ขั้นตอนทั้งหมด ช่องอุปกรณ์ และการย้ายไลเซนส์อธิบายไว้ใน [ไลเซนส์และการเปิดใช้งาน](https://docs.uavmatrix.com/th/get-started/license-activation/)

## ขั้นตอนที่ 5: สร้างผู้ดูแลระบบ

การติดตั้งใหม่ **ไม่มีผู้ใช้และไม่มีการล็อกอิน** ทุกคนที่เข้าถึงเว็บอินเทอร์เฟซได้จะมีสิทธิ์ผู้ดูแลระบบเต็มรูปแบบ สร้างบัญชีผู้ดูแลระบบก่อนที่โดรนจะเชื่อมต่อกับเครือข่ายที่ใช้ร่วมกันหรืออินเทอร์เน็ต

1. ไปที่ **ผู้ใช้** ในแถบด้านข้าง (ภายใต้ **การจัดการ**)
2. เลือก **เพิ่มผู้ใช้**
3. กรอก **ชื่อผู้ใช้** (อย่างน้อย 3 ตัวอักษร) และ **รหัสผ่าน** (อย่างน้อย 6 ตัวอักษร) ผู้ใช้คนแรกจะเป็น **ผู้ดูแลระบบ** เสมอ
4. เลือก **สร้างผู้ใช้**

ตั้งแต่นี้ไป เว็บอินเทอร์เฟซจะขอให้ล็อกอิน เซสชันมีอายุ 7 วัน ดู [ผู้ใช้และการเข้าถึง](https://docs.uavmatrix.com/th/uavcast-pro/users/) สำหรับบัญชีแบบอ่านอย่างเดียว

## สิ่งที่ถูกติดตั้ง

| รายการ | ตำแหน่ง |
| --- | --- |
| โปรแกรม ไบนารี ฐานข้อมูล (`uavcast.db`) และบันทึก | `/opt/uavcast-pro` |
| บันทึกการติดตั้ง | `/opt/uavcast-pro/installer.log` |
| เซอร์วิส systemd | `uavcast-web`, `uavcast-factory`, `mavlink-manager`, `uavcast-camera`, `uavcast-ntrip`, `uavcast-dns`, `mediamtx`, `internet-check` |
| ไฟล์ตั้งค่า MAVLink router | `/etc/mavlink-router/main.conf` (สร้างโดย UAVcast-Pro ห้ามแก้ไข) |

ตรวจว่าเซอร์วิสเว็บกำลังทำงาน:

```bash
sudo systemctl status uavcast-web
```

## ถอนการติดตั้ง

ไบนารีของตัวติดตั้งมีโหมดถอนการติดตั้ง โหมดนี้จะหยุดและลบเซอร์วิสทั้งหมดของ UAVcast-Pro ฐานข้อมูลการตั้งค่า และไฟล์โปรแกรมใน `/opt/uavcast-pro` รวมถึงลบ ZeroTier, Tailscale และ Redis ออกทั้งหมด หาก UAVcast-Pro เป็นผู้ติดตั้งไว้ แพ็กเกจทั่วไปอย่าง NetworkManager, ModemManager และ GStreamer จะยังคงอยู่

```bash
sudo /opt/uavcast-pro/factory/ApplicationInstaller --uninstall
```

ตั้งแต่ UAVcast-Pro 6.5.3 การบันทึกการบินใน `/opt/uavcast-pro/recordings` จะถูกเก็บไว้ เพิ่ม `--delete-recordings` เพื่อลบด้วย หรือเพิ่ม `--purge-deps` เพื่อลบ ZeroTier, Tailscale และ Redis ที่ติดตั้งไว้ก่อน UAVcast-Pro ด้วย ในเวอร์ชันก่อนหน้า การถอนการติดตั้งจะลบโฟลเดอร์ `/opt/uavcast-pro` ทั้งโฟลเดอร์ รวมถึงการบันทึก ดังนั้นให้คัดลอกการบันทึกที่ต้องการเก็บไว้ก่อน

> **ยกเลิกการลงทะเบียนไลเซนส์ก่อน**
>
> การถอนการติดตั้งไม่ได้คืนช่องอุปกรณ์ของไลเซนส์ ให้ยกเลิกการลงทะเบียนอุปกรณ์ที่ **แอปพลิเคชัน → ตัวจัดการไลเซนส์** ก่อนล้างอุปกรณ์ มิฉะนั้นคุณจะคืนช่องนั้นไม่ได้ หากไม่มีอุปกรณ์อื่นในไลเซนส์ ดู [ไลเซนส์และการเปิดใช้งาน](https://docs.uavmatrix.com/th/get-started/license-activation/#unregister-a-device)

## อัปเกรดจาก UAVcast-Pro 4.x หรือ 5.x

เวอร์ชัน 6 เป็นการเขียนใหม่ทั้งหมด และไม่สามารถนำเข้าการตั้งค่าจาก 4.x หรือ 5.x ได้ จดการตั้งค่าสถานีภาคพื้น กล้อง และโมเด็มของคุณไว้ เขียนระบบปฏิบัติการ 64 บิตใหม่ แล้วติดตั้งเวอร์ชัน 6

หากตัวติดตั้งรายงาน *An older version of UAVcast-Pro has been detected at /opt/UAVcast-Pro* ให้ลบโฟลเดอร์เดิมก่อน การลบนี้จะลบการตั้งค่าเก่า:

```bash
sudo rm -rf /opt/UAVcast-Pro
```

## หากการติดตั้งล้มเหลว

| ข้อความหรืออาการ | วิธีแก้ไข |
| --- | --- |
| *No installation candidate for … found!* | ระบบเป็น 32 บิตหรือไม่รองรับสถาปัตยกรรม ตรวจด้วย `uname -m` แล้วเขียนอิมเมจ 64 บิตใหม่ |
| *Not enough free space. … need 500MB* | เพิ่มพื้นที่ว่างหรือใช้การ์ดที่ใหญ่กว่า |
| *Another process is currently using the system package manager* | มีการอัปเดตอัตโนมัติทำงานอยู่ รอสักสองสามนาทีแล้วรันตัวติดตั้งอีกครั้ง |
| *Another installer is already running* | ให้ตัวติดตั้งตัวแรกทำงานจนเสร็จ |
| *Installation completed with errors* พร้อมเครื่องหมาย ✗ สีแดง | รันตัวติดตั้งอีกครั้ง หากยังเกิดซ้ำ ส่ง `/opt/uavcast-pro/installer.log` ไปที่ [support@uavmatrix.com](mailto:support@uavmatrix.com) |
| หน้าเว็บไม่โหลด | ตรวจด้วย `sudo systemctl status uavcast-web` ลองใช้ IP แทนชื่อโฮสต์ และตรวจว่าไม่มีโปรแกรมอื่นใช้พอร์ต 80 |

ดูวิธีแก้เพิ่มเติมได้ที่ [การติดตั้งไม่สำเร็จ](https://docs.uavmatrix.com/th/troubleshooting/installation-fails/) และ [เว็บอินเทอร์เฟซเปิดไม่ได้](https://docs.uavmatrix.com/th/troubleshooting/web-interface-wont-open/)

Source: https://docs.uavmatrix.com/th/get-started/installation/
