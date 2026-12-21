// M5StackのIPアドレス
const M5STACK_URL = "http://192.168.1.150/level";

// M5Stackから充填率データを取得する関数
async function getFillRates() {

    // 最大3回まで通信を試す
    for (let i = 1; i <= 3; i++) {

        try {
            console.log(`${i}回目の通信を開始`);

            const response = await fetch(M5STACK_URL);

            if (!response.ok) {
                throw new Error("HTTP通信エラー");
            }

            const data = await response.json();

            // データ形式の確認
            if (
                data.mode !== "level" ||
                !Array.isArray(data.fill_rate) ||
                data.fill_rate.length !== 3 ||
                !data.fill_rate.every(rate =>
                    typeof rate === "number" &&
                    Number.isFinite(rate) &&
                    rate >= 0 &&
                    rate <= 100
                )
            ) {
                throw new Error("受信データが正しくありません");
            }

            console.log("充填率を取得しました", data);

            return data.fill_rate;

        } catch (error) {
            console.log(`${i}回目の通信に失敗しました`, error);

            if (i < 3) {
                await new Promise(resolve => setTimeout(resolve, 1000));
            }
        }
    }

    console.log("3回通信に失敗しました");
    return null;
}

// Cloudflare WorkersのURL
const CLOUDFLARE_URL = "https://smart-trash-api.ep25016-5293.workers.dev";

// 取得した充填率をCloudflareに保存する関数
async function saveFillRatesToCloudflare(fillRates) {
    try {
        const response = await fetch(`${CLOUDFLARE_URL}/fill-rate`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                mode: "level",
                fill_rate: fillRates
            })
        });

        if (!response.ok) {
            throw new Error("Cloudflareへの保存に失敗しました");
        }

        const result = await response.json();

        console.log("Cloudflareへの保存成功", result);

        return true;

    } catch (error) {
        console.error("Cloudflare通信エラー", error);
        return false;
    }
}
// Cloudflareから充填率の履歴を取得する関数
async function getFillRateHistory() {
    try {
        const response = await fetch(`${CLOUDFLARE_URL}/history`);

        if (!response.ok) {
            throw new Error("履歴の取得に失敗しました");
        }

        const history = await response.json();

        console.log("履歴の取得成功", history);

        return history;

    } catch (error) {
        console.error("履歴取得エラー", error);
        return null;
    }
}