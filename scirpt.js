document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('bookingForm');
    const originSelect = document.getElementById('origin');
    const destinationSelect = document.getElementById('destination');
    const swapBtn = document.getElementById('swapBtn');
    const dateInput = document.getElementById('date');
    
    const modalOverlay = document.getElementById('customModal');
    const modalMessage = document.getElementById('modalMessage');
    const closeModalBtn = document.getElementById('closeModalBtn');

    // 設定日期輸入框的預設值為今天，並限制不能選擇過去的日期
    const today = new Date().toISOString().split('T')[0];
    dateInput.value = today;
    dateInput.min = today;

    // 起迄站互換功能
    swapBtn.addEventListener('click', () => {
        const temp = originSelect.value;
        originSelect.value = destinationSelect.value;
        destinationSelect.value = temp;
    });

    // 處理表單提交
    form.addEventListener('submit', (e) => {
        e.preventDefault();

        const originText = originSelect.options[originSelect.selectedIndex].text;
        const destText = destinationSelect.options[destinationSelect.selectedIndex].text;
        const dateVal = dateInput.value;
        const paxCount = document.getElementById('passengers').value;

        // 簡單的驗證邏輯
        if (originSelect.value === destinationSelect.value && originSelect.value !== "") {
            showModal('起點站與到達站不能相同！請重新選擇。');
            return;
        }

        if (originSelect.value === "" || destinationSelect.value === "") {
            showModal('請選擇起點與到達站。');
            return;
        }

        // 模擬送出成功
        const successMsg = `查詢中...\n從 ${originText} 到 ${destText}\n日期：${dateVal}\n人數：${paxCount} 人\n\n(此為作業展示，無真實資料連線)`;
        showModal(successMsg);
    });

    // 控制自訂對話框的顯示與隱藏
    function showModal(message) {
        modalMessage.innerHTML = message.replace(/\n/g, '<br>');
        modalOverlay.classList.add('active');
    }

    closeModalBtn.addEventListener('click', () => {
        modalOverlay.classList.remove('active');
    });
});