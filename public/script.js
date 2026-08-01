document.addEventListener("DOMContentLoaded", () => {
  const img = document.getElementById("miImagen");
  img.style.opacity = "1"
  img.style.transform = "translateY(0)"



 const cards = document.querySelectorAll('.slider-card');
      const prevBtn3d = document.getElementById('prev-3d');
      const nextBtn3d = document.getElementById('next-3d');
      let rotation = 0;
      let currentIndex3d = 0;

      function update3DSlider() {
        cards.forEach((card, index) => { // recorre una por una todas las tarjetas, tarjeta e index su posicion
          const offset = (index - currentIndex3d + cards.length) % cards.length;
          
          if (offset === 0) {
            // Centro
            card.style.transform = `translateX(0) scale(1.1) translateZ(200px)`;
            card.style.zIndex = "30";
            card.style.opacity = "1";
            card.style.filter = "blur(0px)";
          } else if (offset === 1) {
            // Derecha
            card.style.transform = `translateX(220px) scale(0.8) translateZ(0px) rotateY(-25deg)`;
            card.style.zIndex = "20";
            card.style.opacity = "0.6";
            card.style.filter = "blur(2px)";
          } else if (offset === cards.length - 1) {
            // Izquierda
            card.style.transform = `translateX(-220px) scale(0.8) translateZ(0px) rotateY(25deg)`;
            card.style.zIndex = "20";
            card.style.opacity = "0.6";
            card.style.filter = "blur(2px)";
          } else {
            // Fondo
            card.style.transform = `translateX(0) scale(0.5) translateZ(-300px)`;
            card.style.zIndex = "10";
            card.style.opacity = "0";
          }
        });
      }

      nextBtn3d?.addEventListener('click', () => {
        currentIndex3d = (currentIndex3d + 1) % cards.length;
        update3DSlider();
      });

      prevBtn3d?.addEventListener('click', () => {
        currentIndex3d = (currentIndex3d - 1 + cards.length) % cards.length;
        update3DSlider();
      });

      // Inicializar
      update3DSlider();


});
