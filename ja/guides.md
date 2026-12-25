# ガイド

> UAVcast-Pro の手順ガイド：4G での飛行、VPN によるリモートアクセス、複数の地上局、NTRIP での RTK、2 台のカメラ、フリートの導入。

複数の機能を組み合わせて、実際の作業を最後まで進めるためのガイドです。各ガイドは最初に必要なものを示し、最後に動作の確認で終わります。

## 接続

[4G 経由の目視外飛行モデム、Fleet Manager の VPN、テレメトリと映像を QGroundControl か Mission Planner へ。](https://docs.uavmatrix.com/ja/guides/bvlos-4g/)[Tailscale による遠隔アクセスポート転送なしで、LTE 経由でテールネット上のドローンに接続します。](https://docs.uavmatrix.com/ja/guides/remote-access-tailscale/)[複数の地上局へ配信する1 台のドローンを、パイロット、ペイロードオペレーター、読み取り専用のオブザーバーで使います。](https://docs.uavmatrix.com/ja/guides/multiple-ground-stations/)

## 位置情報と映像

[NTRIP キャスターを使った 4G 経由の RTKRTK Fixed のため、キャスターからフライトコントローラーへ RTCM3 補正データを送ります。](https://docs.uavmatrix.com/ja/guides/rtk-ntrip-caster/)[2 台のカメラ：RC 切り替えまたはデュアル配信送信機でカメラを切り替えるか、両方を同時に配信します。](https://docs.uavmatrix.com/ja/guides/dual-camera-rc-switching/)[地上局で映像を受信するMission Planner、QGroundControl、Windows、Linux、macOS 向けの GStreamer、Android、VLC、RTSP。](https://docs.uavmatrix.com/ja/uavcast-pro/ground-stations/)[フライトを録画して確認するドローン上の映像とテレメトリを、ひとつのタイムラインで再生します。](https://docs.uavmatrix.com/ja/guides/recording-flight-review/)

## フリート

[Fleet Manager でフリートを導入する20 台以上のドローンのための、ライセンス、名前付け、ペアリング、組織の VPN、ストリームバインディング。](https://docs.uavmatrix.com/ja/guides/fleet-onboarding/)

うまく動かない場合は、[トラブルシューティング](https://docs.uavmatrix.com/ja/troubleshooting/)から始めてください。

Source: https://docs.uavmatrix.com/ja/guides/
