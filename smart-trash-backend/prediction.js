// 将来の重量を予測する関数
function predictWeight(currentWeight, averageIncrease, daysUntilCollection) {

    // 次の収集日までの予測重量を計算
    const predictedWeight =
        currentWeight + averageIncrease * daysUntilCollection;

    return predictedWeight;
}

// 予測重量が上限を超えるか判定する関数
function checkLimit(predictedWeight, maxWeight) {

    if (predictedWeight > maxWeight) {
        return "警告：重量上限を超える可能性があります";
    } else {
        return "正常：重量上限以内です";
    }
}
// 予測重量に応じて警告レベルを判定する関数
function checkWarningLevel(predictedWeight, maxWeight) {
    // 最大重量が0以下の場合は判定しない
    if (maxWeight <= 0) {
        return "エラー：最大重量が正しくありません";
    }
    const ratio = predictedWeight / maxWeight;

    if (ratio >= 0.9) {
        return "警告：満杯に近い状態です";
    } else if (ratio >= 0.7) {
        return "注意：重量が増えています";
    } else {
        return "正常：余裕があります";
    }
}
// 平均重量増加量を計算する関数
function calculateAverageIncrease(history) {

    if (history.length < 2) {
        return 0;
    }

    let totalIncrease = 0;
    let validIntervals = 0;

    for (let i = 1; i < history.length; i++) {
        const increase =
            history[i].weight - history[i - 1].weight;
            // 測定日時を取得
            const date1 = new Date(history[i - 1].date);
            const date2 = new Date(history[i].date);

            // 測定間隔を日数に変換
            const days = (date2 - date1) / (1000 * 60 * 60 * 24);

        // 1日あたりの増加量を計算
        if (days > 0) {
            totalIncrease += increase / days;
            validIntervals++;
        }
    }

    if (validIntervals === 0) {
        return 0;
    }

    return totalIncrease / validIntervals;
}

// ほかのファイルから使えるようにする
module.exports = {
    predictWeight,
    checkLimit,
    checkWarningLevel,
    calculateAverageIncrease
};