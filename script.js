// 儲存用戶的選擇
let userChoice = {
    Q1: null, // 情境設定: A, B, 或 C
    Q2: null  // 氛圍設定: I, II, 或 III
};

// 所有的推薦結果 (您需要完善所有 9 種組合)
const recommendations = {
    'A_I': {
        title: "🥳 你的推薦：輕鬆有趣的實用派！",
        books: [
            { name: "《原子習慣》", reason: "實用性高，寫作風格輕鬆，易於執行的小改變。" },
            { name: "《輕鬆讀懂商業漫畫》", reason: "透過幽默漫畫講解複雜的商業知識，輕鬆吸收。" },
            { name: "《一個廣告人的自白》", reason: "風趣的自述方式，分享業界實戰經驗，既實用又好讀。" }
        ]
    },
    'B_III': {
        title: "💖 你的推薦：深入人心的感性故事！",
        books: [
            { name: "《解憂雜貨店》", reason: "充滿溫情與人性關懷的奇幻，情節細膩且治癒人心。" },
            { name: "《追風箏的孩子》", reason: "深刻描寫友誼、背叛與救贖，情感複雜且極具感染力。" },
            { name: "《挪威的森林》", reason: "細膩的情感描寫，適合在冬日裡靜靜品味的經典文學。" }
        ]
    },
    // 以下為其餘組合 (目前為通用佔位符，您可以之後修改)
    'A_II': { title: "💼 你的推薦：嚴謹專業的技能提升！", books: [{ name: "《富爸爸，窮爸爸》", reason: "系統性地建立財務觀念。" }] },
    'A_III': { title: "🌟 你的推薦：感性啟發的自我成長！", books: [{ name: "《人性的弱點》", reason: "經典，用情感角度解析人際關係。" }] },
    'B_I': { title: "😂 你的推薦：歡樂放鬆的娛樂讀物！", books: [{ name: "《銀河便車指南》", reason: "荒謬幽默的科幻經典，讓你哈哈大笑。" }] },
    'B_II': { title: "🧐 你的推薦：專業燒腦的懸疑推理！", books: [{ name: "《福爾摩斯探案集》", reason: "嚴謹的邏輯推理，沉浸在專業的細節中。" }] },
    'C_I': { title: "🧘 你的推薦：輕盈哲思的小品散文！", books: [{ name: "《瓦爾登湖》 (精選版)", reason: "在平靜中尋找生活智慧。" }] },
    'C_II': { title: "🧠 你的推薦：深度探索的歷史哲學！", books: [{ name: "《人類大歷史》", reason: "宏大敘事，引導深度思考人類文明。" }] },
    'C_III': { title: "🎨 你的推薦：細膩優美的純文學作品！", books: [{ name: "《小王子》", reason: "最簡單的故事，最細膩的哲學。" }] }
};


// 處理用戶點擊選項
function selectChoice(questionId, choice) {
    const currentQBlock = document.getElementById(questionId === 'Q1' ? 'question-1' : 'question-2');
    
    // 清除同一個問題下所有按鈕的 'selected' 狀態
    currentQBlock.querySelectorAll('.option-btn').forEach(btn => {
        btn.classList.remove('selected');
    });

    // 將當前點擊的按鈕標記為 'selected'
    event.currentTarget.classList.add('selected');

    // 更新用戶選擇
    userChoice[questionId] = choice;

    // --- 新增動畫處理邏輯 ---
    
    // 讓當前區塊開始淡出
    currentQBlock.classList.add('fade-out'); 

    // 延遲執行，等待淡出動畫 (0.5 秒)
    setTimeout(() => {
        // 移除 fade-out 狀態，以免影響下次顯示
        currentQBlock.classList.remove('fade-out'); 

        // 檢查是否所有問題都已回答
        if (userChoice.Q1 && userChoice.Q2) {
            // 如果都回答了，則執行推薦邏輯
            currentQBlock.classList.add('hidden'); // 隱藏最後一個問題
            showRecommendation();
        } else if (questionId === 'Q1') {
            // 如果只回答了 Q1，切換到 Q2
            currentQBlock.classList.add('hidden');
            document.getElementById('question-2').classList.remove('hidden');
            document.getElementById('question-2').classList.add('fade-in'); // 讓 Q2 淡入
            setTimeout(() => {
                document.getElementById('question-2').classList.remove('fade-in');
            }, 500); // 移除淡入狀態
        }
    }, 500); // 0.5秒後執行切換邏輯
}

// 顯示推薦結果 (略有修改，增加淡入效果)
function showRecommendation() {
    const key = `${userChoice.Q1}_${userChoice.Q2}`; 
    const result = recommendations[key];
    const resultDisplay = document.getElementById('result-display');
    let htmlContent = '';

    // 建立結果顯示的 HTML (這部分保持不變)
    htmlContent += `<h3>${result.title}</h3>`;
    htmlContent += `<p>AI 分析：根據你對 **${userChoice.Q1}** (目的) 和 **${userChoice.Q2}** (氛圍) 的選擇，我們為你找到了這些暖心推薦：</p>`;
    
    result.books.forEach(book => {
        htmlContent += `
            <div class="book-recommendation">
                <img src="${book.image}" alt="${book.name} 封面" class="book-cover">
                <div class="book-info">
                    <p><strong>${book.name}</strong></p>
                    <p class="reason-text">推薦理由：${book.reason}</p>
                </div>
            </div>
        `;
    });

    // 填充結果
    resultDisplay.innerHTML = htmlContent;
    
    // 讓結果區塊淡入
    resultDisplay.classList.remove('hidden');
    resultDisplay.classList.add('fade-in');
    
    // 顯示重新選書按鈕 (可選：讓按鈕也淡入)
    document.getElementById('reset-btn').classList.remove('hidden');
    document.getElementById('reset-btn').classList.add('fade-in');
    
    setTimeout(() => {
        resultDisplay.classList.remove('fade-in');
        document.getElementById('reset-btn').classList.remove('fade-in');
    }, 500);
}

// 顯示推薦結果
function showRecommendation() {
    const key = `${userChoice.Q1}_${userChoice.Q2}`; // 組合成 A_I, B_III 等鍵值
    const result = recommendations[key];
    const resultDisplay = document.getElementById('result-display');
    let htmlContent = '';

    // 隱藏問題區塊
    document.getElementById('question-2').classList.add('hidden');
    
    // 建立結果顯示的 HTML
    htmlContent += `<h3>${result.title}</h3>`;
    htmlContent += `<p>AI 分析：根據你對 **${userChoice.Q1}** (目的) 和 **${userChoice.Q2}** (氛圍) 的選擇，我們為你找到了這些暖心推薦：</p>`;
    
    result.books.forEach(book => {
        htmlContent += `
            <div class="book-recommendation">
                <p><strong>${book.name}</strong></p>
                <p>推薦理由：${book.reason}</p>
            </div>
        `;
    });

    // 填充結果並顯示區塊
    resultDisplay.innerHTML = htmlContent;
    resultDisplay.classList.remove('hidden');
    
    // 顯示重新選書按鈕
    document.getElementById('reset-btn').classList.remove('hidden');
}

// 重設互動
function resetQuiz() {
    // 重設變數
    userChoice = { Q1: null, Q2: null };
    
    // 隱藏結果，顯示 Q1
    document.getElementById('result-display').classList.add('hidden');
    document.getElementById('question-1').classList.remove('hidden');
    document.getElementById('question-2').classList.add('hidden');
    
    // 隱藏重設按鈕
    document.getElementById('reset-btn').classList.add('hidden');

    // 清除所有按鈕的 'selected' 狀態
    document.querySelectorAll('.option-btn').forEach(btn => {
        btn.classList.remove('selected');
    });
}