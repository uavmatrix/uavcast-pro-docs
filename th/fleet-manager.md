# Fleet Manager

> UAVmatrix Fleet Manager ติดตามโดรน UAVcast-Pro ทุกลำบนแผนที่สดเพียงแผนที่เดียว พร้อมการควบคุมระยะไกล ภารกิจ การเชื่อมต่อสถานีภาคพื้นดิน และบทบาทของสมาชิกในทีม

UAVmatrix Fleet Manager คือเว็บแอปที่ [fleet-manager.uavmatrix.com](https://fleet-manager.uavmatrix.com/) สำหรับดูแลโดรนจำนวนมากจากที่เดียว โดรนทุกลำที่รัน UAVcast-Pro จับคู่กับองค์กรของคุณได้ เมื่อจับคู่แล้ว คุณจะเห็นโดรนบนแผนที่สด เปิดเทอร์มินัลของโดรน ส่งคำสั่ง อัปโหลดภารกิจ และส่งวิดีโอกับเทเลเมทรีไปยังสถานีภาคพื้นดินที่นักบินของคุณใช้

![แดชบอร์ดของ Fleet Manager มีการ์ดสถิติ รายการสถานะโดรน และกิจกรรมล่าสุด](https://docs.uavmatrix.com/img/screenshots/fleet-manager/dashboard.webp)

*แดชบอร์ด: การ์ดสถิติ รายการสถานะโดรน และกิจกรรมล่าสุดจากสมาชิกหลายคนในทีม*

## ทำอะไรได้บ้าง

[เพิ่มโดรนลำแรกของคุณจับคู่โดรน UAVcast-Pro ด้วยรหัส 8 หลักในเวลาประมาณสองนาที](https://docs.uavmatrix.com/th/fleet-manager/pair-uav/)[ติดตามฝูงแบบสดโดรนทุกลำบนแผนที่เดียว พร้อมวงแหวนสถานะ เส้นทางย้อนหลัง 5 นาที และโหมดติดตาม](https://docs.uavmatrix.com/th/fleet-manager/map/)[ควบคุมโดรนจากระยะไกลโหมดการบิน อาร์มและปลดอาร์ม ภารกิจ และการสอบเทียบก่อนบินจากเบราว์เซอร์](https://docs.uavmatrix.com/th/fleet-manager/fleet/remote-control/)[เชื่อมต่อสถานีภาคพื้นดินบินจาก MavCraft ผ่าน direct link ของโดรน หรือจาก QGroundControl หรือ Mission Planner ผ่าน VPN ของคุณเอง](https://docs.uavmatrix.com/th/fleet-manager/connect-gcs/)[เชิญทีมของคุณบทบาท Owner, Admin และ Viewer ในแต่ละองค์กร](https://docs.uavmatrix.com/th/fleet-manager/team/)[วางแผนภารกิจวาดจุดนำทาง บันทึกภารกิจให้องค์กร และอัปโหลดไปยังโดรนลำใดก็ได้](https://docs.uavmatrix.com/th/fleet-manager/missions/)

## การทำงานร่วมกันของระบบ

Fleet Manager ไม่ได้คุยกับตัวควบคุมการบินโดยตรง UAVcast-Pro บนคอมพิวเตอร์ร่วมของโดรนเป็นผู้ทำหน้าที่นั้น และคงการเชื่อมต่อแบบเข้ารหัสไว้เพียงหนึ่งเส้นไปยัง Fleet Manager:

1. **การจับคู่** UAVcast-Pro ขอรหัสจับคู่จาก Fleet Manager คุณพิมพ์รหัสนั้นลงใน Fleet Manager จากนั้น Fleet Manager จะส่งใบรับรองไคลเอนต์ของโดรนลำนั้นให้โดรนเอง
2. **ช่องทางควบคุม** โดรนเชื่อมต่อกับโบรกเกอร์ MQTT ของ Fleet Manager ผ่าน TLS ที่พอร์ต **8883** โดยยืนยันตัวตนด้วยใบรับรองนั้น เทเลเมทรี heartbeat คำสั่ง เซสชันเทอร์มินัล และการเข้าถึงเว็บอินเทอร์เฟซของ UAVcast-Pro จากระยะไกล ทั้งหมดวิ่งผ่านการเชื่อมต่อนี้ ใช้งานได้ผ่าน NAT และเครือข่ายมือถือ เพราะโดรนจะเชื่อมต่อออกไปด้านนอกเสมอ
3. **ซอฟต์แวร์ควบคุมภาคพื้นดิน (ไม่บังคับ)** หากต้องการบินโดรนจากซอฟต์แวร์บนคอมพิวเตอร์ของคุณเองด้วย MavCraft จะเชื่อมต่อผ่าน direct link ของโดรน และ QGroundControl หรือ Mission Planner จะเชื่อมต่อผ่าน VPN ของโดรนเอง Fleet Manager ไม่ต้องใช้สิ่งเหล่านี้เพื่อแสดงและควบคุมโดรน ดู[เชื่อมต่อสถานีภาคพื้นดิน](https://docs.uavmatrix.com/th/fleet-manager/connect-gcs/)

## แนวคิด

| คำศัพท์ | ความหมายใน Fleet Manager |
| --- | --- |
| **องค์กร** | บริษัทหรือทีมของคุณ โดรน ภารกิจ และสมาชิกเป็นขององค์กรเดียว ผู้ใช้แต่ละคนเป็นเจ้าขององค์กรได้หนึ่งองค์กร และเป็นสมาชิกขององค์กรอื่นได้กี่องค์กรก็ได้ |
| **โดรน** | โดรน (หรือโรเวอร์ เรือ หรือยานพาหนะอื่น) ที่รัน UAVcast-Pro และจับคู่กับองค์กรเดียวในแต่ละครั้ง Fleet Manager ระบุโดรนด้วยรหัสอุปกรณ์ที่ UAVcast-Pro สร้างจากหมายเลขซีเรียลของ CPU และดิสก์สำหรับบูตของคอมพิวเตอร์ร่วม ดังนั้นตัวตนจะคงอยู่เมื่อรีบูตหรือเปลี่ยนเครือข่าย |
| **การจับคู่** | การเชื่อมโยงโดรนกับองค์กรด้วยรหัส 8 หลักที่ UAVcast-Pro แสดง รหัสนี้ใช้ได้ 5 นาที |
| **สถานีภาคพื้นดิน (GCS)** | แล็ปท็อปหรือพีซีที่รัน MavCraft, QGroundControl, Mission Planner หรือซอฟต์แวร์ที่คล้ายกัน ซึ่งรับวิดีโอและเทเลเมทรีของโดรน ดู[เชื่อมต่อสถานีภาคพื้นดิน](https://docs.uavmatrix.com/th/fleet-manager/connect-gcs/) |
| **Connect ID** | รหัสที่ระบุ direct link ของโดรน นำไปวางใน MavCraft เพื่อบินโดรนโดยไม่ต้องใช้ VPN |
| **บทบาท** | **เจ้าของ**, **ผู้ดูแลระบบ** หรือ **ผู้ชม** กำหนดต่อองค์กร ผู้ชมดูได้อย่างเดียว ส่วนผู้ดูแลระบบและเจ้าของจับคู่ ควบคุม และตั้งค่าได้ ดู[บทบาทและสิทธิ์](https://docs.uavmatrix.com/th/fleet-manager/team/roles-and-permissions/) |
| **ไลเซนส์และที่นั่ง** | โดรนที่จับคู่ทุกลำต้องมีไลเซนส์ UAVcast-Pro ที่เปิดใช้งานแล้วซึ่งเป็นของสมาชิกในองค์กร สมาชิกในทีมไม่ได้ใช้ที่นั่ง ดู[ไลเซนส์](https://docs.uavmatrix.com/th/fleet-manager/licenses/) |
| **สถานะและการแจ้งเตือน** | ตัวบ่งชี้ออนไลน์ ออฟไลน์ ไม่มี MAVLINK และ GPS บนแผนที่และรายการฝูง พร้อมประกาศของระบบ ดู[ตัวบ่งชี้สถานะและการแจ้งเตือน](https://docs.uavmatrix.com/th/fleet-manager/alerts-and-status/) |

## สิ่งที่ต้องมี

Fleet Manager รวมอยู่ในไลเซนส์ UAVcast-Pro ของคุณแล้ว ไม่มีค่าสมาชิกแยก และไม่มีที่นั่งเพิ่ม

> Fleet Manager รวมอยู่ในไลเซนส์ UAVcast-Pro โดรนทุกลำที่คุณจับคู่ต้องมีไลเซนส์หนึ่งชุด
>
> [ซื้อ UAVcast-Pro](https://uavmatrix.com/th/checkout) · [ดูแพ็กเกจและราคา](https://uavmatrix.com/th/products)

- บัญชี UAVmatrix (บัญชีเดียวกับที่ใช้ซื้อไลเซนส์ที่ [uavmatrix.com](https://uavmatrix.com/))
- คอมพิวเตอร์ร่วมอย่างน้อยหนึ่งเครื่องที่ติดตั้ง UAVcast-Pro และเปิดใช้งานไลเซนส์แล้ว ดู[การติดตั้ง](https://docs.uavmatrix.com/th/get-started/installation/) และ[เปิดใช้งานไลเซนส์](https://docs.uavmatrix.com/th/get-started/license-activation/)
- อินเทอร์เน็ตบนโดรนที่อนุญาต HTTPS ขาออก (443) และ TCP **8883**

## เริ่มที่นี่

1. [ตั้งค่าองค์กรของคุณ](https://docs.uavmatrix.com/th/fleet-manager/set-up-organization/)
2. [เพิ่มโดรนลำแรกของคุณ](https://docs.uavmatrix.com/th/fleet-manager/pair-uav/)
3. [เชื่อมต่อสถานีภาคพื้นดิน](https://docs.uavmatrix.com/th/fleet-manager/connect-gcs/)
4. [เชิญทีมของคุณ](https://docs.uavmatrix.com/th/fleet-manager/team/)

Source: https://docs.uavmatrix.com/th/fleet-manager/
