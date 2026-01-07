// 简单轮播逻辑：自动切换 + 点击小圆点切换
document.addEventListener("DOMContentLoaded", function () {
    const slides = document.querySelectorAll(".hero-slide");
    const dots = document.querySelectorAll(".dot");
  
    let currentIndex = 0;
    const slideCount = slides.length;
    const intervalTime = 6000; // 自动播放间隔（毫秒）
  
    function showSlide(index) {
      // 防止越界
      if (index < 0) index = slideCount - 1;
      if (index >= slideCount) index = 0;
      currentIndex = index;
  
      slides.forEach((slide, i) => {
        slide.classList.toggle("active", i === currentIndex);
      });
  
      dots.forEach((dot, i) => {
        dot.classList.toggle("active", i === currentIndex);
      });
    }
  
    // 自动轮播
    let timer = setInterval(() => {
      showSlide(currentIndex + 1);
    }, intervalTime);
  
    // 点击小圆点切换
    dots.forEach(dot => {
      dot.addEventListener("click", () => {
        const index = parseInt(dot.getAttribute("data-index"), 10);
        showSlide(index);
  
        // 点击后重置自动轮播计时
        clearInterval(timer);
        timer = setInterval(() => {
          showSlide(currentIndex + 1);
        }, intervalTime);
      });
    });
  });
  