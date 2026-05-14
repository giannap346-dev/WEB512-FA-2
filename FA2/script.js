document.addEventListener("DOMContentLoaded", function() {
  const bookingForm = document.getElementById("bookingForm");
  if (bookingForm) {
    bookingForm.addEventListener("submit", function(e){
      e.preventDefault();
      alert("Reservation confirmed! Thank you for choosing Urban Grill.");
    });
  }
});

window.onload = function(){
  const heroHeading = document.querySelector(".hero h2");
  if (heroHeading) {
    const hours = new Date().getHours();
    let greet = hours < 12 
      ? "Good Morning, welcome to Urban Grill!" 
      : "Good Evening, enjoy your dining!";
    heroHeading.innerText = greet;
  }
};

function scrollToMenu(){
  const menuSection = document.querySelector(".menu");
  if (menuSection) {
    menuSection.scrollIntoView({behavior:"smooth"});
  }
}

function toggleDarkMode(){
  document.body.classList.toggle("dark");
}
