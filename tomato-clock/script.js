document.addEventListener('DOMContentLoaded', function() {
    console.log('番茄钟已启动');

    // 获取元素
    const timerDisplay = document.getElementById('timer');
    const startBtn = document.getElementById('start');
    const pauseBtn = document.getElementById('pause');
    const resetBtn = document.getElementById('reset');

    // 检查元素是否都找到了
    console.log('timerDisplay:', timerDisplay);
    console.log('startBtn:', startBtn);
    console.log('pauseBtn:', pauseBtn);
    console.log('resetBtn:', resetBtn);

    let totalSeconds = 25 * 60;
    let timerInterval = null;

    function updateDisplay() {
        const minutes = Math.floor(totalSeconds / 60);
        const seconds = totalSeconds % 60;
        const displayMinutes = minutes.toString().padStart(2, '0');
        const displaySeconds = seconds.toString().padStart(2, '0');
        timerDisplay.textContent = displayMinutes + ':' + displaySeconds;
        console.log('更新显示:', displayMinutes + ':' + displaySeconds);
    }

    function startTimer() {
        console.log('开始按钮被点击了');
        
        if (timerInterval !== null) {
            console.log('定时器已在运行，不重复创建');
            return;
        }
        
        timerInterval = setInterval(function() {
            console.log('定时器执行中, totalSeconds:', totalSeconds);
            
            if (totalSeconds <= 0) {
                console.log('倒计时结束');
                clearInterval(timerInterval);
                timerInterval = null;
                alert('时间到！');
                return;
            }
            
            totalSeconds = totalSeconds - 1;
            updateDisplay();
        }, 1000);
    }

    function pauseTimer() {
        console.log('暂停按钮被点击了');
        
        if (timerInterval !== null) {
            clearInterval(timerInterval);
            timerInterval = null;
            console.log('定时器已清除');
        }
    }

    function resetTimer() {
        console.log('重置按钮被点击了');
        
        if (timerInterval !== null) {
            clearInterval(timerInterval);
            timerInterval = null;
        }
        
        totalSeconds = 25 * 60;
        updateDisplay();
        console.log('已重置为25:00');
    }

    // 绑定事件
    startBtn.addEventListener('click', startTimer);
    pauseBtn.addEventListener('click', pauseTimer);
    resetBtn.addEventListener('click', resetTimer);

    // 初始化显示
    updateDisplay();
    console.log('初始化完成');
});