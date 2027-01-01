console.log("main.js を読み込みました");

const hobbyWords = ["趣味", "好きなこと", "休みの日"];
const foodWords = ["食べ物", "ごはん"];
const hometownWords = ["出身", "どこから"];

function greet() {
    const name = document.getElementById("guest-name").value;
    document.getElementById("reply").textContent = name + "さん、こんにちは！ 好きなものの欄も見ていってください。";
}

function hasWord(question, words) {
    for (const word of words) {
        if (question.includes(word)) {
            return true;
        }
    }
    return false;
}

function addMessage(text, who) {
    const bubble = document.createElement("p");
    bubble.textContent = text;
    bubble.className = "bubble " + who;
    document.getElementById("log").appendChild(bubble);
    const log = document.getElementById("log");
    log.scrollTop = log.scrollHeight;
    return bubble;
}

const rules = [
    { words: ["嫌いな食べ物", "苦手な食べ物"], reply: "ピーマンが苦手です。" },
    { words: hobbyWords, reply: "ゲームと散歩です。" },
    { words: foodWords, reply: "カレーです。" },
    { words: hometownWords, reply: "名古屋です。" },
    { words: ["好き"], reply: "ねこが好きです。" }
];

function findReply(question) {
    for (const rule of rules) {
        if (hasWord(question, rule.words)) {
            return rule.reply;
        }
    }
    return "";
}

const cities = [
    { name: "名古屋", lat: 35.18, lon: 136.91 },
    { name: "東京", lat: 35.69, lon: 139.69 },
    { name: "大阪", lat: 34.69, lon: 135.50 },
    { name: "札幌", lat: 43.06, lon: 141.35 }
];

function findCity(name) {
    for (const place of cities) {
        if (place.name === name) {
            return place;
        }
    }
    return null;
}

async function getWeather(place) {
    const url = "https://api.open-meteo.com/v1/forecast?latitude=" + place.lat + "&longitude=" + place.lon + "&daily=temperature_2m_max,temperature_2m_min&timezone=Asia%2FTokyo&forecast_days=2";
    const response = await fetch(url);
    const data = await response.json();
    return data;
}

function weatherReply(city, data) {
    const max = data.daily.temperature_2m_max[1];
    const min = data.daily.temperature_2m_min[1];
    return city + "の明日の最高気温は" + max + "度、最低気温は" + min + "度です。";
}

async function answer() {
    const question = document.getElementById("question").value;
    addMessage(question, "user");
    if (question.includes("天気")) {
        const city = document.getElementById("city").value;
        const waiting = addMessage("調べています…", "bot");
        const data = await getWeather(findCity(city));
        waiting.textContent = weatherReply(city, data);
        return;
    }
    const message = findReply(question);
    if (message === "") {
        addMessage("その質問には、まだ答えられません。", "bot unknown");
    } else {
        addMessage(message, "bot");
    }
}

// １０-Ａ：おすすめ一覧
const favorites = [
    { name: "ねこ", comment: "見ているだけで落ち着きます。" },
    { name: "ラーメン", comment: "名古屋なら台湾ラーメンがおすすめです。" },
    { name: "音楽", comment: "作業中はゲームの音楽を聞いています。" }
];

// １１-Ａ：打った言葉で絞り込む
// ① 打った言葉を受け取る
// ② 一覧の箱を空にする
// ③ おすすめを1つずつ取り出す
// ④ 名前か一言に、打った言葉を含むものだけ、カードを作って箱に足す
function showFavorites() {
    const word = document.getElementById("filter-word").value;
    const box = document.getElementById("recommend");
    box.textContent = "";
    for (const item of favorites) {
        if (item.name.includes(word) || item.comment.includes(word)) {
            const card = document.createElement("div");
            card.className = "card";
            const title = document.createElement("h3");
            title.textContent = item.name;
            const text = document.createElement("p");
            text.textContent = item.comment;
            card.appendChild(title);
            card.appendChild(text);
            box.appendChild(card);
        }
    }
}

showFavorites();

// １１-１〜１１-６：チャット
let count = 0;

function showLength() {
    const question = document.getElementById("question").value;
    document.getElementById("char-count").textContent = question.length + "文字";
}

function clearLog() {
    document.getElementById("log").textContent = "";
    count = 0;
    document.getElementById("sent-count").textContent = "送った回数：" + count + "回";
}

// 門番：止めるなら知らせる文を、通してよいなら "" を返す
// ① 質問が空なら、「質問を入れてから送ってください。」を返す
// ② 質問に「天気」を含み、しかも町が空なら、「天気を聞くときは、町を選んでから送ってください。」を返す
// ③ どれにも当たらなければ、"" を返す
function checkInput(question, city) {
    if (question === "") {
        return "質問を入れてから送ってください。";
    }
    if (question.includes("天気") && city === "") {
        return "天気を聞くときは、町を選んでから送ってください。";
    }
    return "";
}

function send(event) {
    event.preventDefault();
    const question = document.getElementById("question").value;
    const city = document.getElementById("city").value;
    const error = checkInput(question, city);
    if (error !== "") {
        document.getElementById("input-error").textContent = error;
        document.getElementById("question").classList.add("error");
        return;
    }
    answer();
    document.getElementById("question").value = "";
    showLength();
    count = count + 1;
    document.getElementById("sent-count").textContent = "送った回数：" + count + "回";
}

function clearError() {
    document.getElementById("input-error").textContent = "";
    document.getElementById("question").classList.remove("error");
}

document.getElementById("ask-form").addEventListener("submit", send);
document.getElementById("greet-button").addEventListener("click", greet);
document.getElementById("question").addEventListener("input", showLength);
document.getElementById("clear-button").addEventListener("click", clearLog);
document.getElementById("filter-word").addEventListener("input", showFavorites);
document.getElementById("question").addEventListener("input", clearError);
document.getElementById("city").addEventListener("change", clearError);
