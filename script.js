// SCROLL SUAVE
function scrollToSection(id) {

  document.getElementById(id).scrollIntoView({
    behavior: 'smooth'
  });

}

// WHATSAPP
function buy(product) {

  const number = "528131282631";

  const msg =
  `Hola. Me interesa el diseño ${product} de Fuera de Línea.`;

  window.open(
    `https://wa.me/${number}?text=${encodeURIComponent(msg)}`,
    "_blank"
  );

}

/* =========================
   PRODUCT MODAL
========================= */

const modal =
document.getElementById('productModal');

const modalImage =
document.getElementById('modalImage');

function openModal(image){

  modal.classList.add('active');

  modalImage.src = image;

  document.body.classList.add('modal-open');

}

function closeModal(){

  modal.classList.remove('active');

  document.body.classList.remove('modal-open');

}

function changeImage(image){

  modalImage.src = image;

}

window.addEventListener('click', (e) => {

  if(e.target === modal){

    closeModal();

  }

});

/* =========================
   LOADER
========================= */

window.addEventListener('load', () => {

  const loader =
  document.querySelector('.loader');

  setTimeout(() => {

    loader.classList.add('hide');

  }, 1200);

});