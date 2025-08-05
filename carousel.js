// carousel.js
document.addEventListener("DOMContentLoaded", () => {
    const carouselInner = document.querySelector(".carousel-inner");
    const carouselItems = document.querySelectorAll(".carousel-item");
    const prevBtn = document.querySelector(".carousel-control-prev");
    const nextBtn = document.querySelector(".carousel-control-next");
    const indicators = document.querySelectorAll(".carousel-indicators button");
    
    let currentIndex = 0;
    const totalItems = carouselItems.length;
    let autoSlideInterval;
  
    function updateCarousel(index) {
      // Move slides
      carouselInner.style.transform = `translateX(-${index * 100}%)`;
  
      // Update active classes
      carouselItems.forEach(item => item.classList.remove("active"));
      carouselItems[index].classList.add("active");
  
      indicators.forEach(btn => btn.classList.remove("active"));
      if (indicators[index]) indicators[index].classList.add("active");
      
      currentIndex = index;
    }
  
    function nextSlide() {
      let newIndex = (currentIndex + 1) % totalItems;
      updateCarousel(newIndex);
    }
  
    function prevSlide() {
      let newIndex = (currentIndex - 1 + totalItems) % totalItems;
      updateCarousel(newIndex);
    }
  
    // Auto slide every 5 seconds
    function startAutoSlide() {
      autoSlideInterval = setInterval(nextSlide, 5000);
    }
  
    function stopAutoSlide() {
      clearInterval(autoSlideInterval);
    }
  
    // Event listeners
    nextBtn.addEventListener("click", () => {
      nextSlide();
      stopAutoSlide();
      startAutoSlide();
    });
  
    prevBtn.addEventListener("click", () => {
      prevSlide();
      stopAutoSlide();
      startAutoSlide();
    });
  
    indicators.forEach((btn, index) => {
      btn.addEventListener("click", () => {
        updateCarousel(index);
        stopAutoSlide();
        startAutoSlide();
      });
    });
  
    // Start carousel
    updateCarousel(currentIndex);
    startAutoSlide();
  });
  