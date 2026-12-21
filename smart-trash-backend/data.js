// ゴミの種類
const categories = ["缶", "ペットボトル", "瓶"];

// 各ゴミ箱のデータ
const trashData = {
    "缶": {
        currentWeight: 0,
        maxWeight: 0,
        history: [],
        currentFillRate: 0,
        fillRateHistory: []
    },
    "ペットボトル": {
        currentWeight: 0,
        maxWeight: 0,
        history: [],
        currentFillRate: 0,
        fillRateHistory: []
    },
    "瓶": {
        currentWeight: 0,
        maxWeight: 0,
        history: [],
        currentFillRate: 0,
        fillRateHistory: []
    }
};

// 重量データを履歴に追加する関数
function addHistory(category, weight) {
    // ゴミの種類が正しいかチェック
    if (!categories.includes(category)) {
        console.log("エラー：ゴミの種類が正しくありません");
        return;
    }
    // 重量データのチェック
    if (typeof weight !== "number" || !Number.isFinite(weight) || weight < 0) {
        console.log("エラー：重量データが正しくありません");
        return;
    }
    const now = new Date();

    // 曜日を取得
    const days = ["日曜日", "月曜日", "火曜日", "水曜日", "木曜日", "金曜日", "土曜日"];
    const day = days[now.getDay()];

    // 履歴に保存するデータ
    const record = {
        date: now.toLocaleString("ja-JP"),
        day: day,
        weight: weight
    };

    // 指定したゴミ箱の履歴に追加
    trashData[category].history.push(record);
}

// 充填率データを更新する関数
function updateFillRates(fillRates) {

    // データが3種類あるか確認
    if (!Array.isArray(fillRates) || fillRates.length !== 3) {
        console.log("エラー：充填率データが正しくありません");
        return false;
    }

    // 充填率の数値を確認
    if (!fillRates.every(rate =>
        typeof rate === "number" &&
        Number.isFinite(rate) &&
        rate >= 0 &&
        rate <= 100
    )) {
        console.log("エラー：充填率は0～100の数値にしてください");
        return false;
    }

    // ペットボトル → 瓶 → 缶 の順番で保存
    const order = ["ペットボトル", "瓶", "缶"];

    order.forEach((category, index) => {
        const rate = fillRates[index];

        trashData[category].currentFillRate = rate;

    });

    // 更新成功
    return true;
}

// 充填率データを更新する関数
function updateFillRates(fillRates) {
    // ここは今までのコードのまま
    // ...
    return true;
}

// ↓ この下に追加する

// 現在の充填率を履歴に保存する関数
function saveFillRateHistory() {
    categories.forEach(category => {
        trashData[category].fillRateHistory.push({
            date: new Date().toLocaleString("ja-JP"),
            fillRate: trashData[category].currentFillRate
        });
    });
}

// 回収完了時に現在の重量をリセットする関数
function completeCollection(category) {
    trashData[category].currentWeight = 0;
}

// Node.jsから使う場合
if (typeof module !== "undefined" && module.exports) {
    module.exports = {
        categories,
        trashData,
        addHistory,
        updateFillRates,
        saveFillRateHistory,
        completeCollection
    };
}

// ブラウザから使う場合
if (typeof window !== "undefined") {
    window.trashData = trashData;
    window.updateFillRates = updateFillRates;
    window.saveFillRateHistory = saveFillRateHistory;
}