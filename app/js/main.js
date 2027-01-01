// ==================================================
// ① 日本語で決める（コードより先に書いて、commit する）
// ==================================================
// 1行企画：音楽が好きな人が、アーティストの名前を入れると、曲の名前の一覧が出るアプリ
// 使う API：iTunes Search（https://itunes.apple.com/search?term=YOASOBI&country=jp&media=music&limit=5）
// 入れるもの：アーティストの名前（URL の term= の後ろ）
// 画面に出す値（返事の中の名前のまま）：results の中の trackName・artistName
// 止める入力：何も入れていないなら、「アーティストの名前を入れてから『調べる』を押してください。」と出して止める


// ==================================================
// ② 仮のデータ（API の返事から、使う値だけを、外側の名前ごと写す）
// ==================================================
const data = {
    results: [
        { trackName: "アイドル", artistName: "YOASOBI" },
        { trackName: "夜に駆ける", artistName: "YOASOBI" },
        { trackName: "群青", artistName: "YOASOBI" }
    ]
};


// API から本物を取ってくる（１３-Ａ）
async function getData(keyword) {
    const url = "https://itunes.apple.com/search?term=" + encodeURIComponent(keyword) + "&country=jp&media=music&limit=5";
    const response = await fetch(url);
    const data = await response.json();
    return data;
}


// ==================================================
// ③ 門番：止めるなら知らせる文を、通してよいなら "" を返す（１２-５と同じ形）
//    今日（１２-Ａ）はこのままでよい。1/18（１４-Ａ）に、①の「止める入力」を if で書く
// ==================================================
function checkInput(keyword) {
    // 1/18 に、ここに if を書く（①の「止める入力」）
    return "";
}


// ==================================================
// ④ 画面に出す：箱を空にして、受け取ったデータから部品を作って足す
// ==================================================
// 画面に出す手順（日本語で）：
// 1. 結果の箱を空にする
// 2. results から曲を1つずつ取り出す
// 3. 曲の名前とアーティストの名前を入れたカードを作って、箱に足す
function showResult(keyword, data) {
    const box = document.getElementById("result");
    box.textContent = "";
    const note = document.createElement("p");
    note.textContent = "「" + keyword + "」の結果";
    box.appendChild(note);
    for (const song of data.results) {
        const card = document.createElement("div");
        card.className = "card";
        const title = document.createElement("h3");
        title.textContent = song.trackName;
        const artist = document.createElement("p");
        artist.textContent = song.artistName;
        card.appendChild(title);
        card.appendChild(artist);
        box.appendChild(card);
    }
}


// ==================================================
// ⑤ 送ったとき（１２-５の send と同じ形・１３-Ａで、本物が届くのを待つようにした）
// ==================================================
async function send(event) {
    event.preventDefault();
    const keyword = document.getElementById("keyword").value;
    const error = checkInput(keyword);
    if (error !== "") {
        document.getElementById("input-error").textContent = error;
        document.getElementById("keyword").classList.add("error");
        return;
    }
    document.getElementById("input-error").textContent = "";
    document.getElementById("keyword").classList.remove("error");
    document.getElementById("result").textContent = "調べています…";
    const data = await getData(keyword);
    showResult(keyword, data);
}

document.getElementById("search-form").addEventListener("submit", send);
