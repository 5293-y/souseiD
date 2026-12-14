// ゴミの種類
const categories = ["缶", "PETボトル", "瓶"];

// 各ゴミ箱のデータ
const trashData = {
    "缶": {
        currentWeight: 0,
        maxWeight: 0,
        history: []
    },
    "PETボトル": {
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

// データを外部ファイルから使えるようにする
module.exports = {
    categories,
    trashData
};