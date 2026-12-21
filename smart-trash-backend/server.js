const http = require("http");
const { updateFillRates, trashData } = require("./data");

let latestData = null;
let lastReceivedAt = null;

const server = http.createServer((req, res) => {
    res.setHeader("Content-Type", "application/json; charset=utf-8");

    // サーバーの動作確認
    if (req.method === "GET" && req.url === "/") {
        res.statusCode = 200;
        res.end(JSON.stringify({
            message: "スマートゴミ箱サーバーが起動しています"
        }));
    }

    // 充填率データの受信
    else if (req.method === "POST" && req.url === "/data") {
        let body = "";

        req.on("data", chunk => {
            body += chunk;
        });

        req.on("end", () => {
            try {
                const data = JSON.parse(body);

                latestData = data;
                lastReceivedAt = new Date();

                // data.jsに充填率を保存
                const success = updateFillRates(data.fill_rate);

                // 保存に失敗した場合
                if (!success) {
                    res.statusCode = 400;
                    res.end(JSON.stringify({
                        error: "充填率データが正しくありません"
                    }));
                    return;
                }
                console.log("保存された充填率：", {
                    "ペットボトル": trashData["ペットボトル"].currentFillRate,
                    "瓶": trashData["瓶"].currentFillRate,
                    "缶": trashData["缶"].currentFillRate
                });
                console.log("受信したデータ：", data);

                res.statusCode = 200;
                res.end(JSON.stringify({
                    message: "データを受信しました"
                }));

            } catch (error) {
                res.statusCode = 400;
                res.end(JSON.stringify({
                    error: "JSON形式が正しくありません"
                }));
            }
        });
    }

    else if (req.method === "GET" && req.url === "/data") {
        res.statusCode = 200;

        res.end(JSON.stringify({
            "ペットボトル": trashData["ペットボトル"].currentFillRate,
            "瓶": trashData["瓶"].currentFillRate,
            "缶": trashData["缶"].currentFillRate
        }));
    }

    else if (req.method === "GET" && req.url === "/status") {
        res.statusCode = 200;

        res.end(JSON.stringify({
            lastReceivedAt: lastReceivedAt
        }));
    }

    else {
        res.statusCode = 404;
        res.end(JSON.stringify({
            error: "ページが見つかりません"
        }));
    }
});

const PORT = 3000;

server.listen(PORT, () => {
    console.log(`サーバー起動：http://localhost:${PORT}`);
});