const i18n = {
    zh: { morning: "早安", afternoon: "午安", evening: "晚安", hello: "世界，你好", weather: "今天天氣：", speak: "zh-TW" },
    en: { morning: "Good Morning", afternoon: "Good Afternoon", evening: "Good Evening", hello: "Hello World", weather: "Today is ", speak: "en-US" },
    jp: { morning: "おはよう", afternoon: "こんにちは", evening: "こんばんは", hello: "ハロー・ワールド", weather: "今日の天気は ", speak: "ja-JP" }
};

const elements = {
    lang: document.getElementById('langSelect'),
    userName: document.getElementById('userName'),
    greeting: document.getElementById('greeting'),
    message: document.getElementById('message'),
    weather: document.getElementById('weather-info'),
    voiceBtn: document.getElementById('voiceBtn')
};

// 1. 強大功能：獲取地理位置與天氣 (以模擬 OpenWeather 為例)
async function fetchWeather() {
    navigator.geolocation.getCurrentPosition(async (pos) => {
        // 在實際開發中，這裡會 fetch(weather_api_url)
        // 此處模擬回傳
        const mockWeather = ["晴朗", "微雨", "多雲"][Math.floor(Math.random()*3)];
        elements.weather.textContent = `${i18n[elements.lang.value].weather} ${mockWeather} 🌡️ 24°C`;
    }, () => {
        elements.weather.textContent = "無法取得位置";
    });
}

// 2. 個人化記憶：載入使用者名稱
elements.userName.value = localStorage.getItem('savedName') || "";
elements.userName.addEventListener('input', (e) => {
    localStorage.setItem('savedName', e.target.value);
    updateUI();
});

// 3. 多語系 UI 更新
function updateUI() {
    const lang = elements.lang.value;
    const name = elements.userName.value || (lang === 'zh' ? '親愛的朋友' : 'Friend');
    const hour = new Date().getHours();
    
    let timeKey = 'evening';
    if (hour < 12) timeKey = 'morning';
    else if (hour < 18) timeKey = 'afternoon';

    elements.greeting.textContent = `${i18n[lang][timeKey]}, ${name}`;
    elements.message.textContent = i18n[lang].hello;
    
    // 動態調整背景色
    if (hour >= 6 && hour < 17) {
        document.documentElement.style.setProperty('--bg-start', '#fff1eb');
        document.documentElement.style.setProperty('--bg-end', '#ace0f9');
    } else {
        document.documentElement.style.setProperty('--bg-start', '#2c3e50');
        document.documentElement.style.setProperty('--bg-end', '#000000');
        document.body.style.color = "white"; // 深夜模式
    }
}

// 4. 強大互動：語音合成 (TTS)
elements.voiceBtn.addEventListener('click', () => {
    const text = `${elements.greeting.textContent}. ${elements.message.textContent}`;
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = i18n[elements.lang.value].speak;
    utterance.rate = 0.9; // 稍微慢一點，比較溫馨
    window.speechSynthesis.speak(utterance);
});

elements.lang.addEventListener('change', () => {
    updateUI();
    fetchWeather();
});

// 初始化
updateUI();
fetchWeather();