# Image-carousel-module

🖼️ @therookiexe/image-carousel

A lightweight, responsive image carousel with autoplay, navigation buttons, and dots — built with pure JavaScript and CSS.
Easily plug it into any project with minimal setup.

📦 Installation
npm install @therookiexe/image-carousel

🛠️ Usage
1️⃣ Import and Initialize
import ImageCarousel from "@therookiexe/image-carousel";


new ImageCarousel("#carousel", {
  images: [
    "https://picsum.photos/id/1015/800/400",
    "https://picsum.photos/id/1016/800/400",
    "https://picsum.photos/id/1018/800/400",
  ],
  autoPlay: true,
  delay: 3000,
});

2️⃣ Add the Carousel Container
<div id="carousel"></div>