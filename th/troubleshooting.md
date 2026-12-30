# การแก้ไขปัญหา

> แก้ปัญหาไม่มีวิดีโอ ไม่มี MAVLink heartbeat ปัญหาโมเด็มและ VPN ข้อผิดพลาดของใบอนุญาต และการจับคู่กับ Fleet Manager เริ่มจากอาการที่เห็นแล้วทำตามขั้นตรวจสอบ

เริ่มจากอาการที่เห็น แต่ละหน้าด้านล่างแสดงสาเหตุที่เป็นไปได้ตามลำดับที่มักพบในสนาม พร้อมขั้นตรวจสอบที่มีหมายเลขกำกับ โดยใช้ชื่อบนหน้าจอของ UAVcast-Pro และ Fleet Manager ตามที่แสดงจริง

> **ตรวจแดชบอร์ดก่อน**
>
> เปิด **แดชบอร์ด** ใน UAVcast-Pro การ์ดสถานะจะสรุปสถานะของโดรนในบรรทัดเดียว (**ระบบทั้งหมดปกติ** หรือจำนวนปัญหาและคำเตือน) และมีแถวแยกสำหรับ **ตัวควบคุมการบิน**, **สถานีภาคพื้นดิน**, **เซลลูลาร์**, **VPN**, **การแก้ไข RTK**, **วิดีโอ** และ **แหล่งจ่ายไฟ** แถวสีแดงแรกมักเป็นจุดที่ควรเริ่มตรวจ

![แดชบอร์ด UAVcast-Pro พร้อมการ์ดสถานะที่แสดง 2 ปัญหา ได้แก่ GPS ยังไม่มีตำแหน่งและ VPN ไม่ได้เชื่อมต่อ](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/dashboard.webp)

*แดชบอร์ด → การ์ดสถานะ แถวที่มีปัญหาจะเป็นสีแดงและถูกนับในป้ายจำนวนปัญหา ในที่นี้คือ GPS (ยังไม่มีตำแหน่ง) และ VPN (ไม่ได้เชื่อมต่อ)*

## จับคู่กับอาการของคุณ

| สิ่งที่เห็น | สาเหตุที่เป็นไปได้ | ไปที่ |
| --- | --- | --- |
| เทเลเมทรีใช้งานได้ แต่พื้นที่วิดีโอใน QGroundControl หรือ Mission Planner เป็นสีดำ | **เปิดใช้วิดีโอ** ปิดอยู่สำหรับสถานีนั้น, IP ผิด หรือไฟร์วอลล์ | [ไม่มีวิดีโอในสถานีภาคพื้นดิน](https://docs.uavmatrix.com/th/troubleshooting/no-video-in-gcs/) |
| วิดีโอค้าง เป็นจุดสีเทา หรือหน่วงไปหลายวินาที | บิตเรตสูงเกินลิงก์ หรือคีย์เฟรมห่างกันเกินไป | [วิดีโอกระตุกหรือหน่วง](https://docs.uavmatrix.com/th/troubleshooting/choppy-or-delayed-video/) |
| หน้าตัวควบคุมการบินขึ้น **ไม่มี heartbeat**, **กำลังรออุปกรณ์** หรือ **กำลังตรวจหาอัตราบอด** | สาย การเดินสาย พอร์ต หรืออัตราบอด | [ไม่มี MAVLink heartbeat](https://docs.uavmatrix.com/th/troubleshooting/no-mavlink-heartbeat/) |
| UAVcast-Pro แสดงตัวควบคุมการบินเป็น **เชื่อมต่อแล้ว** แต่ GCS ยังรอการเชื่อมต่อ | เทเลเมทรีไม่ได้ส่งไปยัง GCS หรือ GCS ไม่ได้รับฟังพอร์ต | [ไม่มีเทเลเมทรีในสถานีภาคพื้นดิน](https://docs.uavmatrix.com/th/troubleshooting/no-telemetry-in-gcs/) |
| **ไม่มีกล้องที่พร้อมใช้งาน** ใน **เลือกกล้อง** | ไม่มีชุดซอฟต์แวร์กล้อง CSI, สายริบบอน หรือไม่เห็นกล้อง USB | [ไม่พบกล้อง](https://docs.uavmatrix.com/th/troubleshooting/camera-not-detected/) |
| **คีย์ใบอนุญาตไม่ถูกต้อง**, **ถึงจำนวนการเปิดใช้งานสูงสุดแล้ว** หรือ **เปิดใช้งานใบอนุญาตไม่สำเร็จ** | คีย์ผิด ไม่มีช่องอุปกรณ์ว่าง หรือไม่มีอินเทอร์เน็ต | [ใบอนุญาตเปิดใช้งานไม่ได้](https://docs.uavmatrix.com/th/troubleshooting/license-activation-failed/) |
| โมเด็มแสดงสัญญาณและผู้ให้บริการ แต่ไม่มีอะไรโหลด | APN, ลำดับความสำคัญของเครือข่าย หรือข้อมูลในซิม | [โมเด็มไม่มีอินเทอร์เน็ต](https://docs.uavmatrix.com/th/troubleshooting/modem-no-internet/) |
| เบราว์เซอร์เข้า `http://<device-ip>/` ไม่ได้หลังติดตั้ง | ที่อยู่ผิด บริการไม่ทำงาน หรือพอร์ตเปลี่ยนไป | [เว็บอินเทอร์เฟซเปิดไม่ได้](https://docs.uavmatrix.com/th/troubleshooting/web-interface-wont-open/) |
| ตัวติดตั้งหยุดพร้อมข้อผิดพลาด | OS 32 บิต ไม่มีอินเทอร์เน็ต หรือพื้นที่ดิสก์ต่ำ | [การติดตั้งล้มเหลว](https://docs.uavmatrix.com/th/troubleshooting/installation-fails/) |
| ZeroTier หรือ Tailscale แสดงว่าเชื่อมต่อแล้ว แต่ ping หรือเปิดโดรนไม่ได้ | สมาชิกยังไม่ได้รับอนุญาต เครือข่ายผิด หรือสถานีภาคพื้นดินไม่ได้อยู่บน VPN | [VPN เชื่อมต่อแต่เข้าถึงโดรนไม่ได้](https://docs.uavmatrix.com/th/troubleshooting/vpn-cant-reach-drone/) |
| สถานะ NTRIP ไม่ใช่ **กำลังส่งข้อมูลแก้ไข** หรือการแก้ไขไม่เคยถึง **RTK fixed** | การตั้งค่าของเซิร์ฟเวอร์ NTRIP, GGA หรือตัวรับสัญญาณที่ไม่รองรับ RTK | [การแก้ไข RTK ไม่เข้ามา](https://docs.uavmatrix.com/th/troubleshooting/rtk-corrections-not-arriving/) |
| **แรงดันต่ำเกินไป - ใช้แหล่งจ่ายไฟที่แรงกว่า** หรือ **ทำงานช้าลง (ความร้อนหรือพลังงาน)** | แหล่งจ่ายไฟหรือสายอ่อน ความร้อนสูง | [แรงดันต่ำและการลดความเร็ว CPU](https://docs.uavmatrix.com/th/troubleshooting/undervoltage-and-throttling/) |
| โดรนแสดง **ออฟไลน์** ใน Fleet Manager | โดรนไม่มีอินเทอร์เน็ต พอร์ต MQTT ถูกบล็อก หรือต้องจับคู่ใหม่ | [โดรนออฟไลน์ใน Fleet Manager](https://docs.uavmatrix.com/th/troubleshooting/drone-offline-fleet-manager/) |
| **รหัสจับคู่ไม่ถูกต้อง**, **รหัสจับคู่นี้หมดอายุแล้ว** หรือ **ไม่มีสมาชิกคนใดในองค์กรนี้เป็นเจ้าของไลเซนส์** | พิมพ์รหัสผิดหรือรหัสเก่าเกินไป หรือไลเซนส์เป็นของบัญชีนอกองค์กร | [รหัสจับคู่ไม่ถูกต้องหรือหมดอายุ](https://docs.uavmatrix.com/th/troubleshooting/pairing-code-invalid/) |

## ยังแก้ไม่ได้?

1. [รวบรวมไฟล์บันทึก](https://docs.uavmatrix.com/th/troubleshooting/collect-logs/) ไฟล์ดาวน์โหลดมี `diagnostics.txt` ที่เก็บค่าการตั้งค่าและฮาร์ดแวร์ของคุณ ฝ่ายสนับสนุนจึงไม่ต้องถามซ้ำ
2. ส่งไปที่ **[support@uavmatrix.com](mailto:support@uavmatrix.com)** พร้อมเวอร์ชัน UAVcast-Pro ฮาร์ดแวร์ที่ใช้ และสิ่งที่ลองแล้ว คุณยังถามได้ที่ [UAVmatrix Discord](https://discord.gg/xwqMTXh)

คำตอบสั้นๆ ของคำถามที่พบบ่อยอยู่ใน [คำถามที่พบบ่อย](https://docs.uavmatrix.com/th/troubleshooting/faq/)

Source: https://docs.uavmatrix.com/th/troubleshooting/
