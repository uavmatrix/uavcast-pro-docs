# เว็บอินเทอร์เฟซเปิดไม่ได้

> เปิด UAVcast-Pro ที่ http://device-ip ไม่ได้หลังติดตั้ง? หาที่อยู่ที่ถูกต้อง ตรวจบริการ uavcast-web พอร์ตเซิร์ฟเวอร์ และพอร์ต 80

ตัวติดตั้งเสร็จแล้ว แต่ `http://<device-ip>/` หมดเวลา ปฏิเสธการเชื่อมต่อ หรือแสดงหน้าของโปรแกรมอื่น

| สิ่งที่คุณเห็น | สาเหตุที่เป็นไปได้ | เริ่มที่ |
| --- | --- | --- |
| หมดเวลา หรือหน้าไม่เคยโหลด | ที่อยู่ผิด หรือคอมพิวเตอร์ของคุณอยู่คนละเครือข่าย | [ตรวจสอบ 1](https://docs.uavmatrix.com/th/troubleshooting/web-interface-wont-open/#check-1) |
| การเชื่อมต่อถูกปฏิเสธ | บริการเว็บไม่ทำงาน | [ตรวจสอบ 2](https://docs.uavmatrix.com/th/troubleshooting/web-interface-wont-open/#check-2) |
| หน้าเว็บของโปรแกรมอื่น เช่น nginx หรือ Apache | มีบริการอื่นใช้พอร์ต 80 อยู่ | [ตรวจสอบ 3](https://docs.uavmatrix.com/th/troubleshooting/web-interface-wont-open/#check-3) |
| เคยใช้ได้ แต่หยุดหลังเปลี่ยนการตั้งค่า | พอร์ตเซิร์ฟเวอร์ถูกเปลี่ยน | [ตรวจสอบ 4](https://docs.uavmatrix.com/th/troubleshooting/web-interface-wont-open/#check-4) |
| โหลดได้ แต่ทุกหน้ากระโดดไปที่แอปพลิเคชัน | ยังไม่มีใบอนุญาตที่ใช้งานอยู่ | [ตรวจสอบ 5](https://docs.uavmatrix.com/th/troubleshooting/web-interface-wont-open/#check-5) |

## การตรวจที่ 1: ใช้ที่อยู่ที่ถูกต้อง

เว็บอินเทอร์เฟซทำงานบน **พอร์ต 80** เป็นค่าเริ่มต้น ดังนั้นที่อยู่คือ `http://<device-ip>/`

1. หา IP ของอุปกรณ์ ตัวติดตั้งจะแสดงไว้ตอนท้าย บนอุปกรณ์คุณยังรัน `hostname -I` ได้
2. บน Raspberry Pi ที่ใช้ชื่อโฮสต์เริ่มต้น ลอง `http://raspberrypi.local/`
3. ใช้ `http://` ไม่ใช่ `https://` เว็บอินเทอร์เฟซไม่ให้บริการ HTTPS
4. ตรวจว่าคอมพิวเตอร์ของคุณอยู่บนเครือข่ายเดียวกับอุปกรณ์ หรือ VPN เดียวกัน ผ่าน 4G คุณต้องใช้ที่อยู่ VPN ของโดรน

## การตรวจที่ 2: บริการเว็บทำงานอยู่หรือไม่?

บนอุปกรณ์ รันคำสั่ง:

```bash
sudo systemctl status uavcast-web
```

ควรแสดง **active (running)** ถ้าไม่ ให้เริ่มใหม่และอ่านว่าทำไมมันหยุด:

```bash
sudo systemctl restart uavcast-web
journalctl -u uavcast-web --since "1 hour ago"
```

เว็บอินเทอร์เฟซต้องใช้บริการเบื้องหลังด้วย ตรวจด้วยวิธีเดียวกัน ได้แก่ `uavcast-factory`, `mavlink-manager`, `uavcast-camera` และ `redis-server` รายการทั้งหมดอยู่ใน [บริการและไฟล์](https://docs.uavmatrix.com/th/reference/services-and-files/)

## การตรวจที่ 3: พอร์ต 80 ถูกใช้งานอยู่แล้ว

ถ้ามีเว็บเซิร์ฟเวอร์อื่นติดตั้งบนอุปกรณ์ มันอาจถือพอร์ต 80 อยู่ ให้ดูว่าใครกำลังรับฟังอยู่:

```bash
sudo ss -ltnp | grep ':80 '
```

หยุดและปิดการทำงานของเซิร์ฟเวอร์นั้น (เช่น `sudo systemctl disable --now nginx`) แล้วรีสตาร์ต `uavcast-web`

## การตรวจที่ 4: พอร์ตเซิร์ฟเวอร์ถูกเปลี่ยน

**แอปพลิเคชัน → การตั้งค่า → พอร์ตเซิร์ฟเวอร์** จะย้ายเว็บอินเทอร์เฟซไปยังพอร์ตอื่น และที่อยู่จะกลายเป็น `http://<device-ip>:<port>/` ถ้าคุณจำพอร์ตไม่ได้ ให้อ่านจากอุปกรณ์:

```bash
grep SERVER_PORT /etc/systemd/system/uavcast-web.service
```

## การตรวจที่ 5: ทุกหน้าไปที่แอปพลิเคชัน

นั่นเป็นพฤติกรรมที่คาดไว้จนกว่าจะมีใบอนุญาตที่ใช้งานอยู่บนอุปกรณ์ เปิดใช้งานภายใต้ **แอปพลิเคชัน → ตัวจัดการไลเซนส์** ถ้าไม่สำเร็จ ดู [ใบอนุญาตเปิดใช้งานไม่ได้](https://docs.uavmatrix.com/th/troubleshooting/license-activation-failed/)

## การตรวจที่ 6: ตัวติดตั้งยังไม่เสร็จ

ถ้า `uavcast-web` ไม่มีอยู่ (`Unit uavcast-web.service could not be found`) แสดงว่าการติดตั้งหยุดก่อนกำหนด ดู [การติดตั้งล้มเหลว](https://docs.uavmatrix.com/th/troubleshooting/installation-fails/)

## ยังไม่ได้ผล?

ส่งผลลัพธ์ของ `systemctl status uavcast-web` และ `journalctl -u uavcast-web --since yesterday` พร้อม `/opt/uavcast-pro/installer.log` ไปที่ **[support@uavmatrix.com](mailto:support@uavmatrix.com)**

ที่เกี่ยวข้อง: [ติดตั้ง UAVcast-Pro](https://docs.uavmatrix.com/th/get-started/installation/) · [การตั้งค่าแอปพลิเคชัน](https://docs.uavmatrix.com/th/uavcast-pro/application-settings/)

Source: https://docs.uavmatrix.com/th/troubleshooting/web-interface-wont-open/
