const i18n = {
    en: { title: "Hello World", sub: "Wishing you a wonderful day!" },
    zh: { title: "你好，世界", sub: "祝你有個美好的一天！" },
    ja: { title: "こんにちは世界", sub: "素敵な一日になりますように！" },
    fr: { title: "Bonjour le monde", sub: "Passe une excellente journée !" }
};

const emojis = ["☀️", "🌈", "🍀", "☕", "🧁", "🌙"];

// 初始化元素
const greeting = document.getElementById('greeting');
const subtext = document.getElementById('subtext');
const langSelect = document.getElementById('lang-select');
const emojiDiv = document.getElementById('dynamic-emoji');
const clockSpan = document.getElementById('clock');

// 1. 多國語言切換功能
langSelect.addEventListener('change', (e) => {
    const lang = e.target.value;
    greeting.innerText = i18n[lang].title;
    subtext.innerText = i18n[lang].sub;
    
    // 切換語言時的小特效
    greeting.style.animation = 'none';
    greeting.offsetHeight; // 觸發 reflow
    greeting.style.animation = 'fadeIn 0.5s';
});

// 2. 隨機心情 (動態圖片/表情)
document.getElementById('theme-btn').addEventListener('click', () => {
    const randomEmoji = emojis[Math.floor(Math.random() * emojis.length)];
    emojiDiv.innerText = randomEmoji;
});

// 3. 強大功能：時段自動感應
function updateSystem() {
    const now = new Date();
    const hour = now.getHours();
    
    // 更新時鐘
    clockSpan.innerText = now.toLocaleTimeString();

    // 根據時間自動更改背景 (溫馨自動化)
    if (hour >= 6 && hour < 18) {
        document.body.style.background = "linear-gradient(135deg, #fff9ad 0%, #ffa463 100%)";
    } else {
        document.body.style.background = "linear-gradient(135deg, #2c3e50 0%, #4ca1af 100%)";
    }
}

// 每秒更新
setInterval(updateSystem, 1000);
updateSystem(); // 初始化執行