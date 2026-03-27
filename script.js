document.addEventListener("DOMContentLoaded", () => {
    // 初始化圓弧進度條 (Skills)
    const skillItems = document.querySelectorAll(".list-skill li");
    skillItems.forEach(item => {
        const percent = item.getAttribute("data-percent");
        const radius = 25;
        const circumference = 2 * Math.PI * radius;
        
        const svg = `
            <svg class="circle-svg">
                <circle class="circle-bg" cx="30" cy="30" r="${radius}"></circle>
                <circle class="circle-bar" cx="30" cy="30" r="${radius}" 
                    style="stroke-dasharray: ${circumference}; stroke-dashoffset: ${circumference}">
                </circle>
            </svg>
        `;
        const label = item.querySelector("span");
        item.innerHTML = svg + label.outerHTML;

        // 觸發動畫
        setTimeout(() => {
            const bar = item.querySelector(".circle-bar");
            const offset = circumference - (percent / 100) * circumference;
            bar.style.strokeDashoffset = offset;
        }, 100);
    });

    // 初始化長條進度條 (Programming)
    const programItems = document.querySelectorAll(".listProgram li");
    programItems.forEach(item => {
        const percent = item.getAttribute("data-percent");
        const name = item.textContent;
        item.innerHTML = `<span class="skill-name">${name}</span><div class="bar-container"><div class="bar-inner"></div></div>`;
        setTimeout(() => {
            item.querySelector(".bar-inner").style.width = percent + "%";
        }, 100);
    });
});