    // Reveal on scroll
    const reveals = document.querySelectorAll('.reveal');
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((e, i) => {
        if (e.isIntersecting) {
          setTimeout(() => e.target.classList.add('visible'), i * 80);
          observer.unobserve(e.target);
        }
      });
    }, { threshold: 0.1 });
    reveals.forEach(r => observer.observe(r));

    // Skill bars
    const barObserver = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.querySelectorAll('.skill-bar').forEach(bar => {
            bar.style.transform = `scaleX(${parseFloat(bar.dataset.width) / 100})`;
          });
        }
      });
    }, { threshold: 0.3 });
    document.querySelectorAll('.competence-group').forEach(g => barObserver.observe(g));

    // Form
    // NB : la librairie "Validator" n'était pas incluse dans le projet et provoquait
    // une erreur JavaScript à chaque chargement. Validation native HTML (required) utilisée à la place.
    // let formValidator=new Validator("contactform");
    // formValidator.addValidation("name","req","s'il vous plaît renseigner votre nom");
    // formValidator.addValidation("email","req","s'il vous plaît reseigner votre email");
    // formValidator.addValidation("email","email",
    //   "s'il vous plaît veuillez renseigner votre adresse mail");

    function sendForm() {
      document.getElementById('contact-form').style.display = 'none';
      document.getElementById('form-success').style.display = 'block';
    }
  //burger
 function menuOuvrant() {
  var menuMobile = document.getElementById("liste_elements");
  var burgerHaut = document.getElementById("burger_head");
  var burgerMid = document.getElementById("burger_mid");
  var burgerBas = document.getElementById("burger_foot");
  if (menuMobile.style.display === "flex") {
    menuMobile.style.display = "none";
    burgerMid.style.display='block';
    burgerHaut.style.rotate='0deg';
    burgerBas.style.rotate='0deg';
    burgerHaut.style.margin='10px 0';
    burgerBas.style.margin='10px 0';

  } else {
    menuMobile.style.display = "flex";
    menuMobile.style.flexDirection="column";
    menuMobile.style.justifyContent="center";
    burgerMid.style.display='none';
    burgerHaut.style.rotate='45deg';
    burgerBas.style.rotate='-45deg';
     burgerHaut.style.margin='0px 0';
    burgerBas.style.margin='0px 0';
    
  }
}