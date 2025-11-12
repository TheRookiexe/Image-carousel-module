import "./style.css";

class ImageCarousel {
  constructor(selector, options = {}) {
    this.carousel =
      typeof selector === "string" ? document.querySelector(selector) : selector;

    if (!this.carousel) {
      throw new Error("Carousel element not found");
    }

    this.settings = {
      autoPlay: options.autoPlay ?? true,
      delay: options.delay ?? 3000,
      images: options.images || [],
    };

    this.createStructure();
    this.track = this.carousel.querySelector(".carousel-track");
    this.slides = Array.from(this.track.children);
    this.prevBtn = this.carousel.querySelector(".prev");
    this.nextBtn = this.carousel.querySelector(".next");
    this.currentIndex = 0;

    this.init();
  }

  createStructure() {
    this.carousel.classList.add("carousel");

    // Create track container
    const track = document.createElement("div");
    track.classList.add("carousel-track");

    // Add images
    this.settings.images.forEach((src, i) => {
      const img = document.createElement("img");
      img.src = src;
      img.alt = `Slide ${i + 1}`;
      track.appendChild(img);
    });

    // Create buttons
    const prev = document.createElement("button");
    prev.classList.add("prev");
    prev.textContent = "‹";

    const next = document.createElement("button");
    next.classList.add("next");
    next.textContent = "›";

    // Append everything
    this.carousel.innerHTML = "";
    this.carousel.append(track, prev, next);
  }

  init() {
    this.slideWidth = this.slides[0].clientWidth;
    this.createDots();
    this.bindEvents();
    this.updateSlidePosition();

    if (this.settings.autoPlay) this.startAutoPlay();

    window.addEventListener("resize", () => {
      this.slideWidth = this.slides[0].clientWidth;
      this.updateSlidePosition();
    });
  }

  createDots() {
    const dotsContainer = document.createElement("div");
    dotsContainer.classList.add("carousel-dots");

    this.dots = this.slides.map((_, index) => {
      const dot = document.createElement("div");
      dot.classList.add("carousel-dot");
      if (index === 0) dot.classList.add("active");
      dot.addEventListener("click", () => this.goToSlide(index));
      dotsContainer.appendChild(dot);
      return dot;
    });

    this.carousel.appendChild(dotsContainer);
  }

  bindEvents() {
    this.nextBtn.addEventListener("click", () => this.nextSlide());
    this.prevBtn.addEventListener("click", () => this.prevSlide());
    this.carousel.addEventListener("mouseenter", () => this.stopAutoPlay());
    this.carousel.addEventListener("mouseleave", () => this.startAutoPlay());
  }

  updateSlidePosition() {
    this.track.style.transform = `translateX(-${
      this.currentIndex * this.slideWidth
    }px)`;
    this.updateDots();
  }

  updateDots() {
    if (!this.dots) return;
    this.dots.forEach((dot, i) =>
      dot.classList.toggle("active", i === this.currentIndex)
    );
  }

  nextSlide() {
    this.currentIndex = (this.currentIndex + 1) % this.slides.length;
    this.updateSlidePosition();
  }

  prevSlide() {
    this.currentIndex =
      (this.currentIndex - 1 + this.slides.length) % this.slides.length;
    this.updateSlidePosition();
  }

  goToSlide(index) {
    this.currentIndex = index;
    this.updateSlidePosition();
  }

  startAutoPlay() {
    if (this.autoPlayTimer) return;
    this.autoPlayTimer = setInterval(
      () => this.nextSlide(),
      this.settings.delay
    );
  }

  stopAutoPlay() {
    clearInterval(this.autoPlayTimer);
    this.autoPlayTimer = null;
  }
}

export default ImageCarousel;
