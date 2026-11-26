// MENU NAVIGASI

const menuToggle =
document.getElementById("menuToggle");

const navMenu =
document.getElementById("navMenu");

menuToggle.addEventListener("click", function() {

    navMenu.classList.toggle("active");

});

// MENUTUP MENU SETELAH DIKLIK

const links =
document.querySelectorAll(".nav-menu a");

links.forEach(function(link) {

    link.addEventListener("click", function() {
        navMenu.classList.remove("active");
    });

});

// TOMBOL SAPA

const greetBtn =
document.getElementById("greetBtn");

greetBtn.addEventListener("click", function() {

    alert("Halo! Terima kasih sudah mengunjungi website Ahmad.");

});