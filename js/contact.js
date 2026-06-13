// js/contact.js

/* <![CDATA[ */

(function () {
  var contactForm = document.getElementById("contact-form");

  if (contactForm) {
    contactForm.onsubmit = function () {
      alert("Transmission uploaded successfully.");
      return false;
    };
  }

  var newsletterForm = document.getElementById("newsletter-form");

  if (newsletterForm) {
    newsletterForm.onsubmit = function () {
      alert("Newsletter connection established.");
      return false;
    };
  }
})();

/* ]]> */