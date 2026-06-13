// js/solutions.js

/* <![CDATA[ */
(function () {
  var form = document.getElementById("newsletter-form");

  if (form) {
    form.onsubmit = function () {
      alert("Newsletter connection established.");
      return false;
    };
  }
})();
/* ]]> */