// データを読み込む
const {
    categories,
    trashData,
    addHistory,
    completeCollection
} = require("./data.js");
const {
    predictWeight,
    predictFillRate,
    limitFillRate,
    checkLimit,
    checkWarningLevel,
    checkFillRateWarning,
    calculateAverageIncrease,
    calculateAverageFillRateIncrease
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
// 回収完了時のリセットテスト
console.log("\n--- 回収完了テスト ---");

// テスト用に缶の重量を150gにする
trashData["缶"].currentWeight = 150;

// 回収完了処理を実行
completeCollection("缶");

// リセット後の重量を表示
console.log("回収後の缶の重量：" + trashData["缶"].currentWeight + "g");

// 履歴が残っているか確認
console.log("回収後の履歴：");
console.log(trashData["缶"].history);

// 異常データのテスト
console.log("\n--- 異常データテスト ---");

// 正常なデータ
addHistory("缶", 100);

// マイナスの重量
addHistory("缶", -50);

// 文字列の重量
addHistory("缶", "abc");

// 存在しないゴミの種類
addHistory("紙", 100);

// 履歴を確認
console.log("缶の履歴：");
console.log(trashData["缶"].history);

// 最大重量0のテスト
console.log("\n--- 最大重量の異常テスト ---");

console.log(
    checkWarningLevel(100, 0)
);

console.log(
    checkWarningLevel(100, -100)
);
// 3種類の充填率の予測テスト
console.log("\n--- 3種類の充填率予測テスト ---");

// テスト用の充填率履歴
trashData["ペットボトル"].fillRateHistory = [
    { date: "2026-12-19T00:00:00", fillRate: 30 },
    { date: "2026-12-20T00:00:00", fillRate: 40 },
    { date: "2026-12-21T00:00:00", fillRate: 50 }
];

trashData["瓶"].fillRateHistory = [
    { date: "2026-12-19T00:00:00", fillRate: 20 },
    { date: "2026-12-20T00:00:00", fillRate: 30 },
    { date: "2026-12-21T00:00:00", fillRate: 40 }
];

trashData["缶"].fillRateHistory = [
    { date: "2026-12-19T00:00:00", fillRate: 60 },
    { date: "2026-12-20T00:00:00", fillRate: 70 },
    { date: "2026-12-21T00:00:00", fillRate: 80 }
];

// 現在の充填率と次回回収日までの日数
const fillRateTestData = {
    "ペットボトル": { currentFillRate: 50, days: 5 },
    "瓶": { currentFillRate: 40, days: 4 },
    "缶": { currentFillRate: 80, days: 3 }
};

// 3種類それぞれの予測
for (const category of categories) {

    const data = fillRateTestData[category];

    const averageIncrease =
        calculateAverageFillRateIncrease(
            trashData[category].fillRateHistory
        );

    const predictedFillRate = predictFillRate(
        data.currentFillRate,
        averageIncrease,
        data.days
    );

    console.log("\n" + category);
    console.log("平均増加量：" + averageIncrease + "ポイント/日");
    console.log("予測充填率：" + predictedFillRate + "%");
    const displayFillRate = limitFillRate(predictedFillRate);
    console.log("画面表示用充填率：" + displayFillRate + "%");
    console.log(checkFillRateWarning(predictedFillRate));
}