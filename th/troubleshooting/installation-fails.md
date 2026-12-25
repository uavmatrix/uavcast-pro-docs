# การติดตั้งล้มเหลว

> แก้ข้อผิดพลาดของตัวติดตั้ง UAVcast-Pro เช่น No installation candidate found หรือ failed dependencies ตรวจ OS 64 บิต อินเทอร์เน็ต ดิสก์ และบันทึกการติดตั้ง

คุณรัน `curl -fsSL https://install.uavmatrix.com | sudo bash` และหยุดพร้อมข้อผิดพลาด ค้าง หรือเสร็จโดยที่เว็บอินเทอร์เฟซใช้งานไม่ได้

| สิ่งที่คุณเห็น | สาเหตุที่เป็นไปได้ | เริ่มที่ |
| --- | --- | --- |
| No installation candidate for … found! | OS 32 บิต หรือสถาปัตยกรรมที่ไม่รองรับ | [ตรวจสอบ 1](https://docs.uavmatrix.com/th/troubleshooting/installation-fails/#check-1) |
| Failed to update package lists หรือ Failed to install dependencies | ไม่มีอินเทอร์เน็ต หรือการตั้งค่า apt เสียหาย | [ตรวจสอบ 2](https://docs.uavmatrix.com/th/troubleshooting/installation-fails/#check-2) |
| ค้างนานบน Pi Zero 2 W | หน่วยความจำต่ำและพื้นที่จัดเก็บช้า | [ตรวจสอบ 3](https://docs.uavmatrix.com/th/troubleshooting/installation-fails/#check-3) |
| Service failed to start | ส่วนประกอบบางตัวเริ่มทำงานไม่ได้หลังติดตั้ง | [ตรวจสอบ 4](https://docs.uavmatrix.com/th/troubleshooting/installation-fails/#check-4) |

## การตรวจที่ 1: ระบบปฏิบัติการ 64 บิต

UAVcast-Pro v6 ต้องใช้ OS 64 บิต คือ arm64 หรือ amd64 (พีซี x86) บน arm64 บอร์ดอื่นที่ไม่ใช่ Raspberry Pi (Jetson และบอร์ด ARM อื่นๆ) ต้องใช้ UAVcast-Pro 6.5.3 ขึ้นไป ตัวติดตั้งรุ่นเก่าจะหยุดพร้อมข้อความ *Device is not a Raspberry Pi*

```bash
dpkg --print-architecture   # ต้องแสดง arm64 หรือ amd64
uname -m                    # aarch64 หรือ x86_64
```

ถ้าเห็น `armhf`, `armv7l` หรือ `i686` แสดงว่าคุณใช้ OS 32 บิต ให้ติดตั้ง **Raspberry Pi OS (64-bit)** ด้วย Raspberry Pi Imager แล้วติดตั้งอีกครั้ง ระบบที่รองรับคือ Raspberry Pi OS, Debian และ Ubuntu ดู [ฮาร์ดแวร์ที่รองรับ](https://docs.uavmatrix.com/th/reference/supported-hardware/)

## การตรวจที่ 2: อินเทอร์เน็ตและ apt

ตัวติดตั้งดาวน์โหลด UAVcast-Pro และแพ็กเกจของระบบ และติดตั้ง ZeroTier กับ Tailscale

1. ตรวจการเข้าถึงอินเทอร์เน็ตด้วย `curl -I https://install.uavmatrix.com`
2. รัน `sudo apt update` ด้วยตนเองและแก้ข้อผิดพลาดที่แสดง เช่น repository ของบุคคลที่สามที่คีย์หมดอายุ
3. รันตัวติดตั้งอีกครั้ง การรันซ้ำปลอดภัย

## การตรวจที่ 3: บอร์ดพลังงานต่ำ

บน Raspberry Pi Zero 2 W การติดตั้งใช้เวลานานกว่า Pi 4 หรือ 5 มาก และตัวติดตั้งจะแสดงการประมาณเวลา ให้รอจนเสร็จ ใช้การ์ด SD ที่เร็วและแหล่งจ่ายไฟที่เสถียร เพราะการรีเซ็ตจากแรงดันต่ำระหว่างติดตั้งจะทำให้การติดตั้งค้างครึ่งทาง

## การตรวจที่ 4: อ่านบันทึกการติดตั้ง

ตัวติดตั้งจะเขียนทุกอย่างลงใน `/opt/uavcast-pro/installer.log`

```bash
sudo tail -n 100 /opt/uavcast-pro/installer.log
```

ดูบรรทัดข้อผิดพลาดท้ายสุด ถ้าตัวติดตั้งล้มเหลวก่อนจะสร้าง `/opt/uavcast-pro` ได้ บันทึกจะอยู่ใน `/tmp/uavcast-installer.log`

## ติดตั้งเวอร์ชันที่ระบุ

หากต้องการดูรายการเวอร์ชันที่มีสำหรับสถาปัตยกรรมของคุณ หรือติดตั้งเวอร์ชันใดเวอร์ชันหนึ่ง:

```bash
curl -fsSL https://install.uavmatrix.com | bash -s -- -l          # แสดงรายการเวอร์ชัน
curl -fsSL https://install.uavmatrix.com | sudo bash -s -- -b 6.5.2  # ติดตั้ง 6.5.2
```

## ยังติดตั้งไม่สำเร็จ?

ส่ง `/opt/uavcast-pro/installer.log` ผลลัพธ์ของ `cat /etc/os-release` และ `dpkg --print-architecture` และรุ่นบอร์ดของคุณไปที่ **[support@uavmatrix.com](mailto:support@uavmatrix.com)**

ที่เกี่ยวข้อง: [ติดตั้ง UAVcast-Pro](https://docs.uavmatrix.com/th/get-started/installation/)

Source: https://docs.uavmatrix.com/th/troubleshooting/installation-fails/
