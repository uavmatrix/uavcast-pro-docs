# VLC และ RTSP

> เล่นวิดีโอ H.264 RTP ของ UAVcast-Pro ใน VLC ด้วยไฟล์ SDP หรือดึงกล้องจากโดรนผ่าน RTSP พอร์ต 8554 สำหรับพีซีบันทึก วิดีโอวอลล์ หรือซอฟต์แวร์ของบุคคลที่สาม

VLC เล่นสตรีมของ UAVcast-Pro ได้ด้วยไฟล์ SDP ขนาดเล็กที่อธิบายสตรีมนั้น หากคุณต้องการดึงวิดีโอจากโดรนแทนที่จะให้ส่งมาหาคุณ เซิร์ฟเวอร์สื่อของโดรนก็มีกล้องแต่ละตัวให้ผ่าน RTSP ทั้งสองวิธีมีความหน่วงมากกว่า QGroundControl, Mission Planner หรือ GStreamer ดังนั้นใช้สำหรับการดูและการบันทึก ไม่ใช่สำหรับการบิน

## เล่นสตรีม UDP ใน VLC

1. บนโดรน เพิ่มปลายทางในหน้า[สถานีภาคพื้นดิน](https://docs.uavmatrix.com/th/uavcast-pro/ground-stations/) ด้วย IP ของคอมพิวเตอร์เครื่องนี้ และเปิด **เปิดใช้วิดีโอ**

2. บันทึกเป็น `uavcast.sdp`:

   ```text
   v=0
   o=- 0 0 IN IP4 127.0.0.1
   s=UAVcast-Pro
   c=IN IP4 0.0.0.0
   t=0 0
   m=video 5600 RTP/AVP 96
   a=rtpmap:96 H264/90000
   ```

3. เปิดไฟล์ใน VLC ด้วย **Media → Open File**

สำหรับกล้อง 2 ใน dual stream ให้ทำสำเนาโดยใช้ `m=video 5601` หากต้องการเพิ่มแทร็กเสียง ให้ต่อท้ายด้วย:

```text
m=audio 5602 RTP/AVP 97
a=rtpmap:97 opus/48000/2
```

เมื่อตั้ง **ฟอร์แมต** ของเสียงเป็น [AAC](https://docs.uavmatrix.com/th/uavcast-pro/camera/audio/#aac) ให้ต่อท้ายด้วยบรรทัดนี้แทน:

```text
m=audio 5602 RTP/AVP 98
a=rtpmap:98 MPEG4-GENERIC/48000/2
a=fmtp:98 streamtype=5;profile-level-id=1;mode=AAC-hbr;sizelength=13;indexlength=3;indexdeltalength=3;config=1190
```

เพื่อลดความหน่วง ให้ลด **Network caching** ใน VLC (**Tools → Preferences → Show settings: All → Input / Codecs**) อย่างไรก็ตามคาดว่าจะหน่วงมากกว่า GStreamer

## ดึงวิดีโอจากโดรนผ่าน RTSP

ขณะกล้องทำงานโดยติ๊ก **เปิดใช้ตัวอย่างสดหรือไม่?** หรือเปิดการบันทึกกล้องไว้ เซิร์ฟเวอร์สื่อของโดรนจะเผยแพร่กล้องแต่ละตัวผ่าน RTSP (TCP เท่านั้น) บนพอร์ต 8554:

```text
rtsp://<drone-ip>:8554/camera     # กล้อง 1
rtsp://<drone-ip>:8554/camera2    # กล้อง 2 (dual stream)
```

เมื่อเปิด **เสียง** เสียงจะอยู่ในสตรีมเดียวกัน ในรูปแบบ[ที่คุณเลือก](https://docs.uavmatrix.com/th/uavcast-pro/camera/audio/#aac)

เปิดใน VLC (**Media → Open Network Stream**) ในระบบจัดการวิดีโอ หรือด้วย GStreamer:

```bash
gst-launch-1.0 rtspsrc location=rtsp://192.168.1.50:8554/camera latency=100 ! rtph264depay ! avdec_h264 ! videoconvert ! autovideosink sync=false
```

ใช้บนเครือข่ายท้องถิ่นหรือผ่าน VPN อย่าส่งต่อพอร์ต 8554 ไปยังอินเทอร์เน็ต เพราะสตรีมนี้ไม่มีรหัสผ่าน

## ควรใช้วิธีไหน

| คุณต้องการ | ใช้ |
| --- | --- |
| บินพร้อมวิดีโอ | [QGroundControl](https://docs.uavmatrix.com/th/uavcast-pro/ground-stations/qgroundcontrol/) หรือ [Mission Planner](https://docs.uavmatrix.com/th/uavcast-pro/ground-stations/mission-planner/) |
| การทดสอบอย่างรวดเร็ว หน้าต่างกล้องตัวที่สอง หรือเสียง | GStreamer บน [Windows](https://docs.uavmatrix.com/th/uavcast-pro/ground-stations/gstreamer-windows/), [Linux](https://docs.uavmatrix.com/th/uavcast-pro/ground-stations/gstreamer-linux/) หรือ [macOS](https://docs.uavmatrix.com/th/uavcast-pro/ground-stations/gstreamer-macos/) |
| VLC เพราะติดตั้งอยู่แล้ว | ไฟล์ SDP ด้านบน |
| พีซีหรือระบบที่ควรดึงวิดีโอเอง | RTSP |

Source: https://docs.uavmatrix.com/th/uavcast-pro/ground-stations/vlc-and-rtsp/
