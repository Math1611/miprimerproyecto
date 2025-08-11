import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import reportWebVitals from './reportWebVitals';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();


// === Ocultar/Mostrar la barra de navegación al hacer scroll ===
let nav = document.getElementById("nav");
let lastScrollTop = 0;

window.addEventListener("scroll", function () {
  let scrollTop = window.scrollY || document.documentElement.scrollTop;

  if (scrollTop > lastScrollTop) {
    nav.style.top = "-100px"; // Ajusta esto a la altura de tu nav
  } else {
    nav.style.top = "0";
  }

  lastScrollTop = scrollTop;
});


//para rotar el menu desplegable al hacer click
document.querySelector('.menu_desplegable').addEventListener('click', function () {
    this.classList.toggle('rotado');
  });



document.getElementById("nav-selector").addEventListener("change", function () {
        const destino = this.value;
        if (destino) {
            // Redirige a la sección dentro de la misma página
            window.location.hash = destino;
        }
    });








document.addEventListener('DOMContentLoaded', function() {
    const scrollToTopButton = document.getElementById('scrollToTop');

    // Mostrar el botón cuando el usuario se desplaza hacia abajo
    window.addEventListener('scroll', function() {
        if (window.scrollY > 300) { // Mostrar el botón después de desplazarse 300px
            scrollToTopButton.style.display = 'block';
        } else {
            scrollToTopButton.style.display = 'none';
        }
    });

    // Desplazarse al principio de la página cuando se hace clic en el botón
    scrollToTopButton.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
});











// === Funcionalidad para el Menú Hamburguesa/Lateral ===
document.addEventListener('DOMContentLoaded', () => {
    const navElement = document.getElementById('nav'); 
    const navToggle = document.querySelector('.nav-toggle'); 
    const navLinksContainer = document.querySelector('.nav_derecho_links');

    if (navToggle && navLinksContainer && navElement) {
        navToggle.addEventListener('click', () => {
            navLinksContainer.classList.toggle('active');
            navElement.classList.toggle('nav-open'); 
        });

        // Cerrar el menú si se hace clic en un enlace
        navLinksContainer.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                if (navLinksContainer.classList.contains('active')) {
                    navLinksContainer.classList.remove('active');
                    navElement.classList.remove('nav-open');
                }
            });
        });
        
        // Cerrar el menú si se cambia la selección en el select
        const navSelectorInMenu = document.getElementById('nav-selector');
        if (navSelectorInMenu && navLinksContainer.contains(navSelectorInMenu)) { 
            navSelectorInMenu.addEventListener('change', () => {
                if (navLinksContainer.classList.contains('active')) {
                    navLinksContainer.classList.remove('active');
                    navElement.classList.remove('nav-open');
                }
            });
        }
    } else {
        console.error("Error: Elementos del DOM para el menú móvil no encontrados. Verifica IDs/Clases: nav, .nav-toggle, .nav_derecho_links");
    }
});