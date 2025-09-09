// FORMULAIRE 
document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("contact-form");

  if (form) {
    form.addEventListener("submit", function(event) {
      event.preventDefault();

      let nom = form.querySelector("input[type='text']").value.trim();
      let email = form.querySelector("input[type='email']").value.trim();
      let message = form.querySelector("textarea").value.trim();

      if (nom === "" || email === "" || message === "") {
        alert("Veuillez remplir tous les champs !");
      } else if (!email.includes("@")) {
        alert("Veuillez entrer un email valide !");
      } else {
        alert("Merci " + nom + "! Votre message a été envoyé.");
        form.reset();
      }
    });
  }

  // PROJETS 
  const projects = document.querySelectorAll(".project");

  projects.forEach(project => {
    project.addEventListener("mouseover", () => {
      project.style.background = "#dfe6e9";
    });
    project.addEventListener("mouseout", () => {
      project.style.background = "#ecf0f1";
    });
  });
});
