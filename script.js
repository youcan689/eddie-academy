// ===== Challenge Data =====
const challengeData = {
    history: {
        title: '挑戰：清朝歷史年代記憶',
        icon: '📜',
        traditional: {
            items: [
                { year: '1840', event: '第一次鴉片戰爭' },
                { year: '1842', event: '南京條約簽訂' },
                { year: '1856', event: '第二次鴉片戰爭（英法聯軍）' },
                { year: '1860', event: '北京條約簽訂' },
                { year: '1894', event: '甲午戰爭' },
                { year: '1895', event: '馬關條約簽訂' },
                { year: '1898', event: '戊戌變法' },
                { year: '1900', event: '八國聯軍' },
            ],
            instruction: '請仔細閱讀並記住以下歷史事件和年代：'
        },
        eddie: {
            method: `
                <h4>🎯 Eddie圖像記憶法</h4>
                <p><strong>核心技巧：數字轉圖像 + 故事連結</strong></p>
                <div class="method-steps">
                    <div class="step">
                        <div class="step-number">1</div>
                        <div class="step-content">
                            <strong>數字編碼系統：</strong><br>
                            1=樹、8=爸爸、4=死、0=洞、2=鴨子、9=酒、5=鉤子、6=溜
                        </div>
                    </div>
                    <div class="step">
                        <div class="step-number">2</div>
                        <div class="step-content">
                            <strong>範例：1840 鴉片戰爭</strong><br>
                            想像：一棵<span class="highlight">樹(1)</span>上有個<span class="highlight">爸爸(8)</span>，
                            他<span class="highlight">死(4)</span>命往<span class="highlight">洞(0)</span>裡丟鴉片
                        </div>
                    </div>
                    <div class="step">
                        <div class="step-number">3</div>
                        <div class="step-content">
                            <strong>範例：1894 甲午戰爭</strong><br>
                            想像：一棵<span class="highlight">樹(1)</span>上的<span class="highlight">爸爸(8)</span>
                            喝<span class="highlight">酒(9)</span>後<span class="highlight">死(4)</span>在甲午年
                        </div>
                    </div>
                    <div class="step">
                        <div class="step-number">4</div>
                        <div class="step-content">
                            <strong>關鍵：</strong>圖像越誇張、越荒謬，記憶越深刻！
                        </div>
                    </div>
                </div>
            `
        }
    },
    chemistry: {
        title: '挑戰：元素週期表記憶',
        icon: '🧪',
        traditional: {
            items: [
                { symbol: 'H', name: '氫', number: 1 },
                { symbol: 'He', name: '氦', number: 2 },
                { symbol: 'Li', name: '鋰', number: 3 },
                { symbol: 'Be', name: '鈹', number: 4 },
                { symbol: 'B', name: '硼', number: 5 },
                { symbol: 'C', name: '碳', number: 6 },
                { symbol: 'N', name: '氮', number: 7 },
                { symbol: 'O', name: '氧', number: 8 },
                { symbol: 'F', name: '氟', number: 9 },
                { symbol: 'Ne', name: '氖', number: 10 },
            ],
            instruction: '請記住以下元素的符號、名稱和原子序：'
        },
        eddie: {
            method: `
                <h4>🎯 Eddie諧音聯想法</h4>
                <p><strong>核心技巧：諧音故事 + 順序記憶</strong></p>
                <div class="method-steps">
                    <div class="step">
                        <div class="step-number">1</div>
                        <div class="step-content">
                            <strong>口訣記憶：</strong><br>
                            「<span class="highlight">氫氦鋰鈹硼，碳氮氧氟氖</span>」
                        </div>
                    </div>
                    <div class="step">
                        <div class="step-number">2</div>
                        <div class="step-content">
                            <strong>諧音故事：</strong><br>
                            「<span class="highlight">輕咳你被碰，炭蛋養福奶</span>」<br>
                            想像：你輕咳一聲，被人碰到，炭烤蛋很營養像福氣奶
                        </div>
                    </div>
                    <div class="step">
                        <div class="step-number">3</div>
                        <div class="step-content">
                            <strong>符號記憶：</strong><br>
                            H像梯子、He像笑臉、Li像數字3、Be像蜜蜂...
                        </div>
                    </div>
                    <div class="step">
                        <div class="step-number">4</div>
                        <div class="step-content">
                            <strong>關鍵：</strong>用熟悉的故事串聯陌生的知識！
                        </div>
                    </div>
                </div>
            `
        }
    },
    medical: {
        title: '挑戰：醫學英文術語記憶',
        icon: '🏥',
        traditional: {
            items: [
                { word: 'Pneumonoultramicroscopicsilicovolcanoconiosis', meaning: '火山矽肺症（45個字母）' },
                { word: 'Insomnia', meaning: '失眠' },
                { word: 'Hypertension', meaning: '高血壓' },
                { word: 'Diabetes', meaning: '糖尿病' },
                { word: 'Pneumonia', meaning: '肺炎' },
                { word: 'Bronchitis', meaning: '支氣管炎' },
            ],
            instruction: '請記住以下醫學英文單字及其中文意思：'
        },
        eddie: {
            method: `
                <h4>🎯 Eddie拆解聯想法</h4>
                <p><strong>核心技巧：字根拆解 + 圖像聯想</strong></p>
                <div class="method-steps">
                    <div class="step">
                        <div class="step-number">1</div>
                        <div class="step-content">
                            <strong>超長單字拆解：</strong><br>
                            Pneumono-ultra-microscopic-silico-volcano-coniosis<br>
                            <span class="highlight">肺-超-微-矽-火山-塵肺症</span>
                        </div>
                    </div>
                    <div class="step">
                        <div class="step-number">2</div>
                        <div class="step-content">
                            <strong>Insomnia（失眠）：</strong><br>
                            In-somnia → 想像「<span class="highlight">in某人家(in)睡不著(som-nia)</span>」
                        </div>
                    </div>
                    <div class="step">
                        <div class="step-number">3</div>
                        <div class="step-content">
                            <strong>Hypertension（高血壓）：</strong><br>
                            Hyper-tension → 「<span class="highlight">超級(hyper)緊張(tension)</span>」
                        </div>
                    </div>
                    <div class="step">
                        <div class="step-number">4</div>
                        <div class="step-content">
                            <strong>關鍵：</strong>拆解成小塊，用熟悉的詞彙聯想！
                        </div>
                    </div>
                </div>
            `
        }
    }
};

// ===== State Management =====
let currentChallenge = null;
let traditionalStartTime = null;
let eddieStartTime = null;
let traditionalTime = 0;
let eddieTime = 0;
let traditionalInterval = null;
let eddieInterval = null;

// ===== Utility Functions =====
function scrollToChallenge() {
    document.getElementById('challenge').scrollIntoView({ behavior: 'smooth' });
}

function scrollToTestimonials() {
    document.getElementById('testimonials').scrollIntoView({ behavior: 'smooth' });
}

function formatTime(seconds) {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
}

// ===== Challenge Selection =====
function selectChallenge(type) {
    currentChallenge = type;
    const data = challengeData[type];
    
    // Show arena
    const arena = document.getElementById('challenge-arena');
    arena.classList.remove('hidden');
    
    // Update title
    document.getElementById('arena-title').textContent = data.title;
    
    // Reset state
    resetChallenge();
    
    // Load traditional content
    loadTraditionalContent(data);
    
    // Scroll to arena
    setTimeout(() => {
        arena.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 100);
}

function closeChallenge() {
    document.getElementById('challenge-arena').classList.add('hidden');
    resetChallenge();
}

function resetChallenge() {
    // Reset timers
    clearInterval(traditionalInterval);
    clearInterval(eddieInterval);
    traditionalTime = 0;
    eddieTime = 0;
    document.getElementById('traditional-timer').textContent = '00:00';
    document.getElementById('eddie-timer').textContent = '00:00';
    
    // Reset buttons
    document.getElementById('traditional-start').textContent = '開始傳統記憶';
    document.getElementById('traditional-start').disabled = false;
    document.getElementById('eddie-start').classList.add('disabled');
    document.getElementById('eddie-start').disabled = true;
    
    // Hide results
    document.getElementById('traditional-result').classList.add('hidden');
    document.getElementById('eddie-result').classList.add('hidden');
    document.getElementById('final-comparison').classList.add('hidden');
    
    // Reset Eddie content
    document.getElementById('eddie-content').innerHTML = `
        <div class="locked-overlay">
            <div class="lock-icon">🔒</div>
            <p>完成傳統記憶後解鎖</p>
        </div>
    `;
}

function loadTraditionalContent(data) {
    const content = document.getElementById('traditional-content');
    let html = `<p style="margin-bottom: 1rem; color: var(--text-secondary);">${data.traditional.instruction}</p>`;
    
    if (currentChallenge === 'history') {
        html += '<div class="items-list">';
        data.traditional.items.forEach(item => {
            html += `
                <div class="item">
                    <span class="year">${item.year}</span>
                    <span class="event">${item.event}</span>
                </div>
            `;
        });
        html += '</div>';
    } else if (currentChallenge === 'chemistry') {
        html += '<div class="items-list">';
        data.traditional.items.forEach(item => {
            html += `
                <div class="item">
                    <span class="number">${item.number}</span>
                    <span class="symbol">${item.symbol}</span>
                    <span class="name">${item.name}</span>
                </div>
            `;
        });
        html += '</div>';
    } else if (currentChallenge === 'medical') {
        html += '<div class="items-list">';
        data.traditional.items.forEach(item => {
            html += `
                <div class="item medical">
                    <span class="word">${item.word}</span>
                    <span class="meaning">${item.meaning}</span>
                </div>
            `;
        });
        html += '</div>';
    }
    
    content.innerHTML = html;
}

// ===== Traditional Method =====
function startTraditional() {
    const button = document.getElementById('traditional-start');
    
    if (traditionalStartTime === null) {
        // Start timer
        traditionalStartTime = Date.now();
        traditionalInterval = setInterval(() => {
            traditionalTime = Math.floor((Date.now() - traditionalStartTime) / 1000);
            document.getElementById('traditional-timer').textContent = formatTime(traditionalTime);
        }, 1000);
        
        button.textContent = '我記住了！';
    } else {
        // Stop timer
        clearInterval(traditionalInterval);
        button.disabled = true;
        button.textContent = `完成！用時 ${formatTime(traditionalTime)}`;
        
        // Show result
        const result = document.getElementById('traditional-result');
        result.textContent = `✓ 傳統記憶完成！用時：${formatTime(traditionalTime)}`;
        result.classList.remove('hidden');
        
        // Unlock Eddie method
        unlockEddieMethod();
    }
}

function unlockEddieMethod() {
    const data = challengeData[currentChallenge];
    const content = document.getElementById('eddie-content');
    content.innerHTML = data.eddie.method;
    
    const button = document.getElementById('eddie-start');
    button.classList.remove('disabled');
    button.disabled = false;
    button.textContent = '開始Eddie記憶法';
}

// ===== Eddie Method =====
function startEddie() {
    const button = document.getElementById('eddie-start');
    
    if (eddieStartTime === null) {
        // Start timer
        eddieStartTime = Date.now();
        eddieInterval = setInterval(() => {
            eddieTime = Math.floor((Date.now() - eddieStartTime) / 1000);
            document.getElementById('eddie-timer').textContent = formatTime(eddieTime);
        }, 1000);
        
        button.textContent = '我記住了！';
    } else {
        // Stop timer
        clearInterval(eddieInterval);
        button.disabled = true;
        button.textContent = `完成！用時 ${formatTime(eddieTime)}`;
        
        // Show result
        const result = document.getElementById('eddie-result');
        result.textContent = `✓ Eddie記憶法完成！用時：${formatTime(eddieTime)}`;
        result.classList.remove('hidden');
        
        // Show comparison
        showFinalComparison();
    }
}

function showFinalComparison() {
    const comparison = document.getElementById('final-comparison');
    comparison.classList.remove('hidden');
    
    // Calculate speed boost
    const boost = (traditionalTime / eddieTime).toFixed(1);
    
    // Animate bars
    setTimeout(() => {
        const maxTime = Math.max(traditionalTime, eddieTime);
        const traditionalWidth = (traditionalTime / maxTime) * 100;
        const eddieWidth = (eddieTime / maxTime) * 100;
        
        document.getElementById('traditional-bar').style.width = traditionalWidth + '%';
        document.getElementById('eddie-bar').style.width = eddieWidth + '%';
        
        document.getElementById('traditional-time').textContent = formatTime(traditionalTime);
        document.getElementById('eddie-time').textContent = formatTime(eddieTime);
        
        document.getElementById('speed-boost').textContent = `🚀 你的記憶速度提升了 ${boost} 倍！`;
    }, 300);
    
    // Scroll to comparison
    setTimeout(() => {
        comparison.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 500);
}

// ===== Registration Functions =====
function registerCourse() {
    alert('🎓 感謝您的興趣！\n\n正式課程報名功能開發中...\n\n請聯繫我們：\nEmail: contact@eddie-academy.com\nLine: @eddie-memory');
}

function registerTrial() {
    alert('🎯 感謝您的興趣！\n\n免費體驗課預約功能開發中...\n\n請聯繫我們：\nEmail: contact@eddie-academy.com\nLine: @eddie-memory');
}

// ===== Additional Styles for Dynamic Content =====
const additionalStyles = `
<style>
.items-list {
    display: flex;
    flex-direction: column;
    gap: 0.75rem;
}

.item {
    display: flex;
    align-items: center;
    gap: 1rem;
    padding: 0.75rem;
    background: rgba(255, 255, 255, 0.05);
    border-radius: 0.5rem;
    border-left: 3px solid var(--primary);
}

.item .year,
.item .number {
    font-weight: 700;
    color: var(--accent);
    min-width: 60px;
}

.item .symbol {
    font-weight: 700;
    color: var(--primary-light);
    min-width: 50px;
}

.item .event,
.item .name {
    color: var(--text-primary);
}

.item.medical {
    flex-direction: column;
    align-items: flex-start;
}

.item .word {
    font-family: 'Inter', monospace;
    color: var(--primary-light);
    font-weight: 600;
    word-break: break-all;
}

.item .meaning {
    color: var(--text-secondary);
    font-size: 0.9rem;
}

.method-steps {
    display: flex;
    flex-direction: column;
    gap: 1rem;
    margin-top: 1rem;
}

.step {
    display: flex;
    gap: 1rem;
    padding: 1rem;
    background: rgba(99, 102, 241, 0.1);
    border-radius: 0.75rem;
    border-left: 4px solid var(--primary);
}

.step-number {
    flex-shrink: 0;
    width: 40px;
    height: 40px;
    background: var(--gradient-primary);
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-weight: 700;
    font-size: 1.2rem;
}

.step-content {
    flex: 1;
}

.step-content strong {
    color: var(--primary-light);
    display: block;
    margin-bottom: 0.5rem;
}

.step-content .highlight {
    color: var(--accent);
    font-weight: 700;
}
</style>
`;

// Inject additional styles
document.head.insertAdjacentHTML('beforeend', additionalStyles);

// ===== Initialize =====
console.log('Eddie記憶法體驗網站已載入！');
console.log('準備好體驗7倍速記憶力了嗎？');
