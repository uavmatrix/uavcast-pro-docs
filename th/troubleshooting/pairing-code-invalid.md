# รหัสจับคู่ไม่ถูกต้องหรือหมดอายุ

> แก้ รหัสจับคู่ไม่ถูกต้อง, รหัสจับคู่นี้หมดอายุแล้ว และ ไม่มีสมาชิกคนใดในองค์กรนี้เป็นเจ้าของไลเซนส์ เมื่อจับคู่โดรนกับ Fleet Manager

ในวิซาร์ด **จับคู่อุปกรณ์** ของ Fleet Manager คุณป้อนรหัสจาก UAVcast-Pro แล้วรหัสถูกปฏิเสธ

การจับคู่ทำงานในทิศทางนี้: **UAVcast-Pro แสดงรหัส คุณพิมพ์ลงใน Fleet Manager** รหัสมี 8 หลักและใช้ได้ 5 นาที

![วิซาร์ด Connect a drone ของ Fleet Manager พร้อมข้อความแจ้งเตือนว่ารหัสจับคู่นี้หมดอายุแล้ว](https://docs.uavmatrix.com/img/screenshots/fleet-manager/pair-device--code-expired.webp)

*Fleet Manager ปฏิเสธรหัส: ข้อผิดพลาดแสดงเป็นข้อความแจ้งเตือนในขั้นรหัสจับคู่ ในที่นี้คือ รหัสจับคู่นี้หมดอายุแล้ว*

| ข้อผิดพลาดใน Fleet Manager | สาเหตุ | วิธีแก้ |
| --- | --- | --- |
| **รหัสจับคู่ต้องเป็นตัวเลข 8 หลัก** / **โปรดป้อนรหัส 8 หลักที่ถูกต้อง** | ตัวเลขไม่ครบ หรือมีตัวอักษร | [การตรวจที่ 1](https://docs.uavmatrix.com/th/troubleshooting/pairing-code-invalid/#check-1) |
| **รหัสจับคู่ไม่ถูกต้อง** | พิมพ์ผิด หรือเป็นรหัสที่ไม่เคยมีอยู่ | [การตรวจที่ 1](https://docs.uavmatrix.com/th/troubleshooting/pairing-code-invalid/#check-1) |
| **รหัสจับคู่นี้หมดอายุแล้ว** | เกิน 5 นาทีแล้ว | [การตรวจที่ 2](https://docs.uavmatrix.com/th/troubleshooting/pairing-code-invalid/#check-2) |
| **รหัสจับคู่นี้ถูกใช้ไปแล้ว** | รหัสถูกใช้ไปหนึ่งครั้งแล้ว | [การตรวจที่ 2](https://docs.uavmatrix.com/th/troubleshooting/pairing-code-invalid/#check-2) |
| **ไม่มีสมาชิกคนใดในองค์กรนี้เป็นเจ้าของไลเซนส์** | ไลเซนส์ของโดรนเป็นของบัญชีนอกองค์กร | [การตรวจที่ 3](https://docs.uavmatrix.com/th/troubleshooting/pairing-code-invalid/#check-3) |
| **คีย์ใบอนุญาตไม่ถูกต้อง** / **ไลเซนส์หมดอายุแล้ว** / **ไลเซนส์ถูกคืนเงินแล้ว** | ไลเซนส์ของโดรนใช้ไม่ได้ในร้านค้า | [การตรวจที่ 4](https://docs.uavmatrix.com/th/troubleshooting/pairing-code-invalid/#check-4) |
| **โดรนลำนี้จับคู่กับองค์กรหนึ่งอยู่แล้ว** | จับคู่กับองค์กรอื่นอยู่ | [การตรวจที่ 5](https://docs.uavmatrix.com/th/troubleshooting/pairing-code-invalid/#check-5) |
| **ลองหลายครั้งเกินไป โปรดรอสักหนึ่งนาทีแล้วลองใหม่** | จำกัดอัตราหลังลองหลายครั้ง | รอหนึ่งนาที |

## การตรวจที่ 1: พิมพ์รหัสปัจจุบัน

1. ใน UAVcast-Pro ไปที่ **การจัดการฝูง** แล้วกด **เชื่อมต่อกับ Fleet Manager**
2. คัดลอก 8 หลักที่แสดงใต้ **รหัสจับคู่**
3. ใน Fleet Manager ไปที่ **ฝูง → จับคู่อุปกรณ์** เลือกองค์กร แล้วป้อนรหัสใน **ป้อนรหัสจับคู่**

## การตรวจที่ 2: รับรหัสใหม่

รหัสใช้ได้ 5 นาทีและใช้ได้ครั้งเดียว เมื่อ **หมดอายุใน** ถึงศูนย์ ให้กด **เชื่อมต่อกับ Fleet Manager** อีกครั้งใน UAVcast-Pro เพื่อรับรหัสใหม่ ถ้า UAVcast-Pro รับรหัสไม่ได้เลย จะแสดง *Unable to connect to Fleet Manager. Please check your internet connection.* ให้แก้อินเทอร์เน็ตของโดรนก่อน

## การตรวจที่ 3: ไลเซนส์เป็นของบุคคลนอกองค์กร

Fleet Manager รับโดรนเฉพาะเมื่อไลเซนส์ UAVcast-Pro ถูกซื้อโดยสมาชิกขององค์กรที่คุณจับคู่เข้าไป การจับคู่ทำจากที่อยู่อีเมลของบัญชีร้านค้าที่เป็นเจ้าของไลเซนส์

แก้ไขได้ด้วยวิธีใดวิธีหนึ่งต่อไปนี้:

- เชิญบัญชีที่ซื้อไลเซนส์เข้าองค์กร (**ทีม**) แล้วจับคู่ใหม่
- จับคู่เข้าองค์กรที่เจ้าของไลเซนส์เป็นสมาชิกอยู่
- ถ้าซื้อไลเซนส์ด้วยอีเมลอีกอันของคุณ ให้ขอให้ **[support@uavmatrix.com](mailto:support@uavmatrix.com)** เพิ่มที่อยู่นั้นเป็นอีเมลไลเซนส์ในผู้ใช้ Fleet Manager ของคุณ

ดู [ไลเซนส์ใน Fleet Manager](https://docs.uavmatrix.com/th/fleet-manager/licenses/)

## การตรวจที่ 4: ไลเซนส์ใช้ไม่ได้

เปิด **แอปพลิเคชัน → ตัวจัดการไลเซนส์** บนโดรนแล้วตรวจ **สถานะไลเซนส์** ไลเซนส์ที่หมดอายุหรือถูกคืนเงินต้องต่ออายุบน [uavmatrix.com](https://uavmatrix.com/) ถ้า UAVcast-Pro ไม่มีไลเซนส์ที่ใช้งานอยู่ มันจะขอรหัสไม่ได้ (*No valid license found. Please activate your license first.*) ดู [ใบอนุญาตเปิดใช้งานไม่ได้](https://docs.uavmatrix.com/th/troubleshooting/license-activation-failed/)

## การตรวจที่ 5: จับคู่กับที่อื่นไปแล้ว

โดรนหนึ่งลำอยู่กับองค์กรเดียว ถ้าต้องย้าย ให้ลบออกจากองค์กรเดิมก่อน การจับคู่กลับเข้าองค์กรเดิมทำได้และเก็บประวัติของโดรนไว้ ดู [ลบหรือโอนโดรน](https://docs.uavmatrix.com/th/fleet-manager/fleet/remove-or-transfer/)

## ยังถูกปฏิเสธอยู่?

ส่งข้อความข้อผิดพลาดตามที่แสดง ชื่อโฮสต์ของโดรน และชื่อองค์กรไปที่ **[support@uavmatrix.com](mailto:support@uavmatrix.com)**

ที่เกี่ยวข้อง: [การจับคู่ Fleet Manager ใน UAVcast-Pro](https://docs.uavmatrix.com/th/uavcast-pro/fleet-pairing/) · [จับคู่โดรนลำแรกของคุณ](https://docs.uavmatrix.com/th/fleet-manager/pair-uav/)

Source: https://docs.uavmatrix.com/th/troubleshooting/pairing-code-invalid/
