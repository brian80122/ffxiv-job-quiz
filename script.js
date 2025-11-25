let questions = {
    "1": {
        "text": "新的冒險的開始總是讓你充滿喜悅和期待。",
        "options": {
            "同意": "2.1",
            "都不是": "2.2",
            "不同意": "2.3"
        }
    },
    "2.1": {
        "text": "當你的同伴受傷時，你會不顧自己的安危去幫助他們。",
        "options": {
            "同意": "3.1",
            "都不是": "3.2",
            "不同意": "3.3"
        }
    },
    "2.2": {
        "text": "你認為自己具有競爭力。",
        "options": {
            "同意": "3.1",
            "都不是": "3.2",
            "不同意": "3.3"
        }
    },
    "2.3": {
        "text": "你在冒險過程中收集的所有物品都已經整齊地存放和整理好。",
        "options": {
            "同意": "3.2",
            "都不是": "3.1",
            "不同意": "3.3"
        }
    },
    "3.1": {
        "text": "當你沉浸在一個故事中時，你甚至可能會忘記吃飯。",
        "options": {
            "同意": "4.1",
            "都不是": "4.2",
            "不同意": "4.3"
        }
    },
    "3.2": {
        "text": "你只需要幾個值得信賴的朋友就能達成你的目標。",
        "options": {
            "同意": "4.4",
            "都不是": "4.1",
            "不同意": "4.2"
        }
    },
    "3.3": {
        "text": "在與同伴們一起戰鬥之前，你會進行研究和訓練。",
        "options": {
            "同意": "4.2",
            "都不是": "4.3",
            "不同意": "4.4"
        }
    },
    "4.1": {
        "text": "如果第一次嘗試沒有成功，你會馬上改變策略。",
        "options": {
            "同意": "5.1",
            "都不是": "5.2",
            "不同意": "5.3"
        }
    },
    "4.2": {
        "text": "即使與社會規範或法律相衝突，你仍會選擇你認為正確的道路。",
        "options": {
            "同意": "5.3",
            "都不是": "5.4",
            "不同意": "5.2"
        }
    },
    "4.3": {
        "text": "你不喜歡虛假空洞的讚美，並且能一眼識破。",
        "options": {
            "同意": "5.5",
            "都不是": "5.6",
            "不同意": "5.4"
        }
    },
    "4.4": {
        "text": "你不喜歡被人憐憫，也不喜歡接受施捨。",
        "options": {
            "同意": "5.7",
            "都不是": "5.5",
            "不同意": "5.6"
        }
    },
    "5.1": {
        "text": "你想了解這個世界的起源與秘密。",
        "options": {
            "同意": "RESULT:學者（Scholar）",
            "都不是": "RESULT:賢者（Sage）",
            "不同意": "RESULT:絕槍戰士（Gunbreaker）"
        }
    },
    "5.2": {
        "text": "你想開創嶄新又巧妙的方法來做事。",
        "options": {
            "同意": "RESULT:黑魔道士（Black Mage）",
            "都不是": "RESULT:占星術師（Astrologian）",
            "不同意": "RESULT:騎士（Paladin）"
        }
    },
    "5.3": {
        "text": "戰鬥結束後，你會反思自己可以改進的地方。",
        "options": {
            "同意": "RESULT:忍者（Ninja）",
            "都不是": "RESULT:暗黑騎士（Dark Knight）",
            "不同意": "RESULT:奪魂者（Reaper）"
        }
    },
    "5.4": {
        "text": "你需要挑戰自己，即使那是場註定無法取勝的戰鬥。",
        "options": {
            "同意": "RESULT:龍騎士（Dragoon）",
            "都不是": "RESULT:機工士（Machinist）",
            "不同意": "RESULT:白魔道士（White Mage）"
        }
    },
    "5.5": {
        "text": "你有一位尊敬的導師，時常銘記他所說的話與教導。",
        "options": {
            "同意": "RESULT:武僧（Monk）",
            "都不是": "RESULT:吟遊詩人（Bard）",
            "不同意": "RESULT:赤魔道士（Red Mage）"
        }
    },
    "5.6": {
        "text": "不論再怎麼趕時間，你總會停下腳步幫助有需要的人。",
        "options": {
            "同意": "RESULT:武士（Samurai）",
            "都不是": "RESULT:舞者（Dancer）",
            "不同意": "RESULT:召喚士（Summoner）"
        }
    },
    "5.7": {
        "text": "如果你在地牢中迷路了，你會繼續往前走。",
        "options": {
            "同意": "RESULT:戰士（Warrior）",
            "都不是": "RESULT:青魔法師（Blue Mage）",
            "不同意": "RESULT:絕槍戰士（Gunbreaker）"
        }
    }
};

let currentQuestion = "1";

// 初始化顯示第一題
displayQuestion(currentQuestion);

function displayQuestion(questionId) {
    const question = questions[questionId];
    if (!question) return;

    const questionText = document.getElementById('question-text');
    const optionsContainer = document.getElementById('options-container');

    questionText.textContent = question.text;
    optionsContainer.innerHTML = '';

    // 建立選項按鈕
    for (const [optionText, nextId] of Object.entries(question.options)) {
        const button = document.createElement('button');
        button.className = 'option-button';
        button.textContent = optionText;
        button.onclick = () => handleAnswer(nextId);
        optionsContainer.appendChild(button);
    }
}

function handleAnswer(nextId) {
    if (nextId.startsWith('RESULT:')) {
        // 顯示結果
        const result = nextId.replace('RESULT:', '');
        showResult(result);
    } else {
        // 繼續下一題
        currentQuestion = nextId;
        displayQuestion(currentQuestion);
    }
}

function showResult(result) {
    document.getElementById('question-container').style.display = 'none';
    document.getElementById('result-container').style.display = 'block';
    document.getElementById('result-text').textContent = result;
}
