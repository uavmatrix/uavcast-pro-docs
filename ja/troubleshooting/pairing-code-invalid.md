# ペアリングコードが無効、または期限切れ

> Fleet Manager で UAV をペアリングする際の Invalid pairing code、This pairing code has expired、License is not owned by any member of this organization を解決します。

UAVcast-Pro に表示されたコードを Fleet Manager の **Connect a drone** のウィザードに入力しましたが、拒否されました。

ペアリングは次の方向で行います。**UAVcast-Pro がコードを表示し、それを Fleet Manager に入力します**。コードは 8 桁で、有効時間は 5 分です。

![エラーのトースト This pairing code has expired が表示されている Fleet Manager の Connect a drone ウィザード](https://docs.uavmatrix.com/img/screenshots/fleet-manager/pair-device--code-expired.webp)

*Fleet Manager がコードを拒否した様子。エラーは Pairing Code の手順でトーストとして表示されます。ここでは This pairing code has expired です。*

| Fleet Manager のエラー | 原因 | 対処 |
| --- | --- | --- |
| **Pairing code must be 8 digits** / **Please enter a valid 8-digit code** | 桁数が足りない、または文字が含まれている | [確認 1](https://docs.uavmatrix.com/ja/troubleshooting/pairing-code-invalid/#check-1) |
| **Invalid pairing code** | 入力ミス、または存在しないコード | [確認 1](https://docs.uavmatrix.com/ja/troubleshooting/pairing-code-invalid/#check-1) |
| **This pairing code has expired** | 5 分を超えた | [確認 2](https://docs.uavmatrix.com/ja/troubleshooting/pairing-code-invalid/#check-2) |
| **This pairing code has already been used** | コードはすでに 1 度使われた | [確認 2](https://docs.uavmatrix.com/ja/troubleshooting/pairing-code-invalid/#check-2) |
| **License is not owned by any member of this organization** | ドローンのライセンスが、組織の外のアカウントに属している | [確認 3](https://docs.uavmatrix.com/ja/troubleshooting/pairing-code-invalid/#check-3) |
| **Invalid license key** / **License has expired** / **License has been refunded** | ドローンのライセンスがストアで有効ではない | [確認 4](https://docs.uavmatrix.com/ja/troubleshooting/pairing-code-invalid/#check-4) |
| **This UAV is already paired to an organization** | 別の組織にペアリングされている | [確認 5](https://docs.uavmatrix.com/ja/troubleshooting/pairing-code-invalid/#check-5) |
| **Too many attempts. Please wait a minute and try again.** | 繰り返し試したため、レート制限がかかった | 1 分待つ |

## 確認 1：現在のコードを入力する

1. UAVcast-Pro で **Fleet Management** を開き、**Connect to Fleet Manager** を押します。
2. **Pairing Code** の下に表示された 8 桁をコピーします。
3. Fleet Manager で **Fleet → Connect a drone** を開き、組織を選んで **Enter Pairing Code** にコードを入力します。

## 確認 2：新しいコードを取得する

コードの有効時間は 5 分で、1 回だけ使えます。**Expires in** が 0 になったら、UAVcast-Pro で **Connect to Fleet Manager** をもう一度押して、新しいコードを取得してください。UAVcast-Pro がコードをまったく取得できない場合は、*Unable to connect to Fleet Manager. Please check your internet connection.* と表示されます。先にドローンのインターネット接続を直してください。

## 確認 3：ライセンスが組織の外の人の所有になっている

Fleet Manager は、ペアリング先の組織のメンバーが購入した UAVcast-Pro ライセンスを持つドローンだけを受け付けます。照合は、ライセンスを所有するストアのアカウントのメールアドレスで行われます。

次のいずれかの方法で解決してください。

- ライセンスを購入したアカウントを組織に招待し（**Team**）、もう一度ペアリングします。
- ライセンスの所有者がメンバーになっている組織にペアリングします。
- ライセンスを別のメールアドレスで購入した場合は、そのアドレスをライセンス用のメールとして Fleet Manager のユーザーに追加するよう、**[support@uavmatrix.com](mailto:support@uavmatrix.com)** に依頼してください。

[Fleet Manager のライセンス](https://docs.uavmatrix.com/ja/fleet-manager/licenses/) をご覧ください。

## 確認 4：ライセンスが無効

ドローンで **Application → License Manager** を開き、**License Status** を確認します。期限切れまたは返金済みのライセンスは、[uavmatrix.com](https://uavmatrix.com/) で更新する必要があります。UAVcast-Pro に有効なライセンスがない場合は、コードを取得できません（*No valid license found. Please activate your license first.* と表示されます）。[ライセンスをアクティベートできない](https://docs.uavmatrix.com/ja/troubleshooting/license-activation-failed/) をご覧ください。

## 確認 5：別の場所ですでにペアリングされている

UAV は 1 つの組織に属します。移動するには、先に古い組織から削除してください。同じ組織に再度ペアリングすることは可能で、UAV の履歴も保持されます。[UAV の削除と移管](https://docs.uavmatrix.com/ja/fleet-manager/fleet/remove-or-transfer/) をご覧ください。

## それでも拒否される場合

エラーの正確な文言、UAV のホスト名、組織名を **[support@uavmatrix.com](mailto:support@uavmatrix.com)** に送ってください。

関連：[UAVcast-Pro での Fleet Manager のペアリング](https://docs.uavmatrix.com/ja/uavcast-pro/fleet-pairing/) · [最初の UAV をペアリングする](https://docs.uavmatrix.com/ja/fleet-manager/pair-uav/)

Source: https://docs.uavmatrix.com/ja/troubleshooting/pairing-code-invalid/
