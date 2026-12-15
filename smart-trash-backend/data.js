// ゴミの種類
const categories = ["缶", "ペットボトル", "瓶"];

// 各ゴミ箱のデータ
const trashData = {
    "缶": {
        currentWeight: 0,
        maxWeight: 0,
        history: []
    },
    "ペットボトル": {
        currentWeight: 0,
        maxWeight: 0,
        history: []
    },
    "瓶": {
        currentWeight: 0,
        maxWeight: 0,
        history: []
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
// 回収完了時に現在の重量をリセットする関数
function completeCollection(category) {
    trashData[category].currentWeight = 0;
}

// データを外部ファイルから使えるようにする
module.exports = {
    categories,
    trashData,
    addHistory,
    completeCollection
};