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

// 予測充填率に応じて警告レベルを判定する関数
function checkFillRateWarning(predictedFillRate) {

    if (predictedFillRate >= 90) {
        return "警告：満杯に近い状態です";
    } else if (predictedFillRate >= 70) {
        return "注意：充填率が高くなっています";
    } else {
        return "正常：余裕があります";
    }
}

// 平均重量増加量を計算する関数（1日あたり）
function calculateAverageIncrease(history) {
    return calculateAverageByKey(history, "weight");
}

// 平均充填率増加量を計算する関数（1日あたり）
function calculateAverageFillRateIncrease(history) {
    return calculateAverageByKey(history, "fillRate");
}

// 共通の平均増加量計算
function calculateAverageByKey(history, key) {

    if (!Array.isArray(history) || history.length < 2) {
        return 0;
    }

    let totalIncrease = 0;
    let validIntervals = 0;

    for (let i = 1; i < history.length; i++) {

        const increase =
            history[i][key] - history[i - 1][key];

        const date1 = new Date(history[i - 1].date);
        const date2 = new Date(history[i].date);

        const days = (date2 - date1) / (1000 * 60 * 60 * 24);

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

// 次回回収日までの予測充填率を計算する関数
function predictFillRate(currentFillRate, averageIncrease, daysUntilCollection) {

    const predictedFillRate =
        currentFillRate + averageIncrease * daysUntilCollection;

    return predictedFillRate;
}

// 画面表示用の充填率を0～100%に調整する関数
function limitFillRate(fillRate) {
    return Math.min(100, Math.max(0, fillRate));
}

// ほかのファイルから使えるようにする（Node.js用）
if (typeof module !== "undefined" && module.exports) {
    module.exports = {
        predictWeight,
        predictFillRate,
        limitFillRate,
        checkLimit,
        checkWarningLevel,
        checkFillRateWarning,
        calculateAverageIncrease,
        calculateAverageFillRateIncrease
    };
}

// ブラウザから使えるようにする
if (typeof window !== "undefined") {
    window.predictFillRate = predictFillRate;
    window.limitFillRate = limitFillRate;
    window.checkFillRateWarning = checkFillRateWarning;
    window.calculateAverageFillRateIncrease =
        calculateAverageFillRateIncrease;
}