// 页面加载时自动创建10个格子
window.onload = function() {
    const grid = document.getElementById('inputGrid');
    for (let i = 1; i <= 10; i++) {
        const input = document.createElement('input');
        input.type = 'text';
        input.placeholder = '成员 ' + i;
        input.className = 'player-input';
        grid.appendChild(input);
    }
};

function splitTeams() {
    const inputs = document.querySelectorAll('.player-input');
    const names = Array.from(inputs)
                       .map(el => el.value.trim())
                       .filter(n => n !== "");

    const errorDiv = document.getElementById('error');
    const resultBox = document.getElementById('resultBox');

    // 检查是否填满了10个人
    if (names.length !== 10) {
        errorDiv.innerText = "宝贝，要把10个格子都填满哦！";
        resultBox.style.display = "none";
        return;
    }

    errorDiv.innerText = "";

    // 随机乱序逻辑
    const shuffled = [...names].sort(() => Math.random() - 0.5);

    // 分配并渲染
    document.getElementById('teamA').innerText = shuffled.slice(0, 5).join(' 、 ');
    document.getElementById('teamB').innerText = shuffled.slice(5, 10).join(' 、 ');
    
    // 显示结果
    resultBox.style.display = "flex";
}
