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

// データを外部ファイルから使えるようにする
module.exports = {
    categories,
    trashData,
    addHistory
};