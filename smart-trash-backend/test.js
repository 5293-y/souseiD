// データを読み込む
const { categories, trashData, addHistory } = require("./data.js");
const {
    predictWeight,
    checkLimit,
    checkWarningLevel,
    calculateAverageIncrease
} = require("./prediction.js");

// テスト用データ
const testData = {
    "缶": {
        currentWeight: 100,
        days: 3,
        maxWeight: 300
    },
    "ペットボトル": {
        currentWeight: 50,
        days: 5,
        maxWeight: 300
    },
    "瓶": {
        currentWeight: 300,
        days: 4,
        maxWeight: 350
    }
};

// テスト用の履歴データ
trashData["缶"].history = [
    { date: "2026-12-12T00:00:00", weight: 100 },
    { date: "2026-12-13T00:00:00", weight: 150 }
];

// 3種類の重量を予測する
for (const category of categories) {
    const data = testData[category];

    // 履歴から平均重量増加量を計算する
const averageIncrease =
    calculateAverageIncrease(trashData[category].history);

// 予測重量を計算する
    const result = predictWeight(
        data.currentWeight,
        averageIncrease,
        data.days
    );
    console.log(category + "の予測重量：" + result + "g");

    const judgment = checkLimit(result, data.maxWeight);
    const warningLevel = checkWarningLevel(result, data.maxWeight);

    console.log(judgment);
    console.log(warningLevel);
}

// 履歴を表示する
console.log("\n--- 測定履歴 ---");

for (const category of categories) {
    console.log(category + "の履歴：");
    console.log(trashData[category].history);
}
// 平均重量増加量を計算する
console.log("\n--- 平均重量増加量 ---");

for (const category of categories) {

    const averageIncrease =
        calculateAverageIncrease(trashData[category].history);

    console.log(category + "の平均増加量：" + averageIncrease + "g");
}