# Go live

> Where to find your YouTube stream key, where to paste it in MavCraft GCS, and how to go live with the HUD over the video. Also Twitch, Facebook, any RTMP server and SRT.

**Go live** sends the drone's video, with the HUD drawn over it, straight from MavCraft to YouTube, Twitch, Facebook, your own server or a broadcast receiver. You don't need OBS or any other program.

Open the **Video** tab on the right edge and open the **Go live** section.

## Stream to YouTube

You need one thing from YouTube: your **stream key**. It tells YouTube which channel the video belongs to.

### 1. Copy the stream key

*Illustration of YouTube Studio: 1 the Create button at the top right with Go live in its menu, 2 Stream in the menu on the left, 3 the Stream key field with a Copy button beside it.*

*Illustration Where the stream key is in YouTube Studio.*

1. In MavCraft, click **Open YouTube Studio** in the Go live section, and sign in to your channel.
2. Click **Create** at the top right, then **Go live**.
3. Click **Stream** in the menu on the left. The first time, click **Create stream** and give it a title.
4. Next to **Stream key**, click **Copy**.

You don't need the stream URL on that page. MavCraft already knows YouTube's address and sends the video encrypted.

> **First time on this channel?**
>
> YouTube can take **up to 24 hours** to turn on live streaming, and the channel must be verified. Do this the day before you need it. See [Get started with live streaming](https://support.google.com/youtube/answer/2474026) in YouTube Help.

### 2. Paste it in MavCraft and go live

![The Go live section with five numbered marks: Stream to set to YouTube, the Stream key field filled with dots, Send set to Video + HUD, the bitrate, and the orange Go live button](https://docs.uavmatrix.com/img/mavcraft/settings/golive-youtube.webp)

1. Set **Stream to** to **YouTube**.
2. Paste the key in **Stream key** and press **Enter**. It is saved in this computer's keychain, so you do this only once.
3. Choose what to **Send**. **Video + HUD** is the usual one.
4. Keep the size and bitrate as they are for a first try. See [Picture quality](https://docs.uavmatrix.com/mavcraft/settings/go-live/#quality).
5. Click **Go live**.

### 3. Check that you are live

![The bottom of the Go live section while streaming: a Stop streaming button and a line with a red dot, Live, 1280×720, 30 fps, 4.1 Mbit/s, GPU encoder, sound on](https://docs.uavmatrix.com/img/mavcraft/settings/golive-live.webp)

The line under the button shows **Live** when YouTube has accepted the video. This takes a few seconds.

A red **LIVE** chip with the time on air stays in the top bar on every page, so you never forget that it is on. Click it to get back to these settings.

![The LIVE chip with the time on air in the top bar](data:image/webp;base64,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)

YouTube Studio shows the picture some seconds later. If **auto-start** is off for your stream, also press **Go live** in YouTube Studio.

Click **Stop streaming** in MavCraft when you are done.

> **Try it in private first**
>
> Set the stream to **Private** or **Unlisted** in YouTube Studio before a test. Viewers see everything the HUD shows.

> **Keep the stream key secret**
>
> Anyone who has your key can stream to your channel. MavCraft never shows a saved key, and it is never written to settings files or logs. If a key has leaked, for example in a screenshot, click **Reset** next to it in YouTube Studio and paste the new one in MavCraft.

## Twitch, Facebook and other RTMP servers

![The Go live section with Stream to set to RTMP, a server address that starts with rtmps://live.example.com/app, and a stream key shown as dots](https://docs.uavmatrix.com/img/mavcraft/settings/golive-rtmp.webp)

1. Set **Stream to** to **RTMP**.
2. Type the **Server** address from the table below.
3. Paste the **Stream key** and press **Enter**.
4. Click **Go live**.

If you were given one long address with the key at the end, paste all of it in **Server**. MavCraft moves the key to its own field.

| Service | Server | Where to find the key |
| --- | --- | --- |
| Twitch | `rtmp://live.twitch.tv/app` | Creator Dashboard › Settings › Stream, **Primary Stream key** |
| Facebook | The **Server URL** shown next to the key | Live Producer › Streaming software |
| Vimeo, Wowza and others | The RTMP or RTMPS address in the event's settings | The same page |
| Your own MediaMTX or nginx-rtmp server | `rtmp://192.168.1.10/live` | Any name you like, for example `drone` |

Choose an address that starts with `rtmps://` when the service offers one. The video is then encrypted on the way.

## SRT, for a command centre or broadcaster

SRT sends lost video again, so it copes better with a poor network than RTMP. Use it when the receiver asks for it.

![The Go live section with Stream to set to SRT: server 203.0.113.5:9000, stream ID and passphrase shown as dots, and a latency of 200 ms](https://docs.uavmatrix.com/img/mavcraft/settings/golive-srt.webp)

1. Set **Stream to** to **SRT**.
2. In **Server**, type the receiver's host and port, for example `203.0.113.5:9000`.
3. Fill in the **Stream ID** and **Passphrase** if you were given them. A passphrase has 10 to 79 characters and encrypts the stream.
4. Set the **Latency**. Use about four times the round-trip time to the receiver, and more on a poor network. 200 ms is a good start.
5. Click **Go live**.

You can also paste a whole SRT address in **Server**. MavCraft fills in the other fields from it:

```text
srt://203.0.113.5:9000?streamid=drone1&passphrase=your-passphrase&latency=200
```

To test with [MediaMTX](https://mediamtx.org/) on your own network, use server `192.168.1.10:8890` and stream ID `publish:drone`. Then open `http://192.168.1.10:8888/drone` in a browser to watch.

## Picture quality

| Your internet connection | Size | Frame rate | Bitrate |
| --- | --- | --- | --- |
| Weak 4G, about 3 Mbit/s up | 480p | 25 | 1500 kbit/s |
| Normal 4G or 5G, 6 Mbit/s up or more | 720p | 30 | 4000 kbit/s (the default) |
| Fast, 12 Mbit/s up or more | 1080p | 30 | 8000 kbit/s |

These are good starting points. Your upload speed should be about one and a half times the bitrate, because a connection is never steady. YouTube has its own list of [recommended bitrates](https://support.google.com/youtube/answer/2853702).

- **Send:** **Video + HUD** draws the instruments on the video. **HUD only** sends the instruments without a camera picture. **Video only** passes on the camera's own stream as it is, which uses almost no CPU.
- **HUD:** **Full** or **Minimal** instruments in the stream. This doesn't change your own screen.
- **Sound:** sends the sound of the main video, even while your own speakers are off. You can switch it while you are live.

The other settings are locked while you are live. Stop the stream to change them.

## If it doesn't work

| Message | What to do |
| --- | --- |
| **Waiting for video** | The main video isn't playing yet. Start it under [Video › Source](https://docs.uavmatrix.com/mavcraft/settings/video/#source). |
| **The server refused the stream. Check the stream key** | Copy the key again. Make sure it is the key for this channel and that it hasn't been reset. |
| **The server keeps closing the connection** | The key is wrong, or live streaming isn't turned on for the channel yet. |
| **The server's name wasn't found** or **Can't reach the server** | Check the server address and this computer's internet connection. Some company networks block port 1935 (RTMP). Try an `rtmps://` address. |
| **The internet connection can't keep up** | Lower the **Bitrate**, then the **Size**. |
| **This computer can't draw the stream fast enough** | Lower the **Size** or the **Frame rate**, or use **Video only**. |
| **The receiver doesn't answer** (SRT) | Check the address, and that the receiver is running and listening on that UDP port. |
| **Wrong passphrase, or only one side uses one** (SRT) | Type the same passphrase on both sides, or leave it empty on both. |
| **Reconnecting** | The connection was lost. MavCraft keeps trying by itself. |

When you stream the [demo](https://docs.uavmatrix.com/mavcraft/connections/#demo), the HUD is stamped **DEMO**, so nobody takes it for a real flight.

To send the picture to a program on your own network instead, see [HUD output](https://docs.uavmatrix.com/mavcraft/settings/hud-output/).

Source: https://docs.uavmatrix.com/mavcraft/settings/go-live/
