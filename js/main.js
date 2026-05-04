// إضافة تأثير تفاعلي عند تحريك الماوس فوق شريط البحث
const searchBar = document.querySelector('.search-container');

searchBar.addEventListener('mousemove', (e) => {
    let xAxis = (window.innerWidth / 2 - e.pageX) / 25;
    let yAxis = (window.innerHeight / 2 - e.pageY) / 25;
    // تطبيق ميلان خفيف ثلاثي الأبعاد
    searchBar.style.transform = `rotateY(${xAxis}deg) rotateX(${yAxis}deg)`;
});

searchBar.addEventListener('mouseleave', () => {
    searchBar.style.transform = `rotateY(0deg) rotateX(0deg)`;
    searchBar.style.transition = 'all 0.5s ease';
});