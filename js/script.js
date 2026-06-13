// js/script.js

/* <![CDATA[ */

(function () {
  var links = document.getElementsByTagName("a");

  for (var i = 0; i < links.length; i++) {
    links[i].onfocus = function () {
      this.blur();
    };
  }

  var form = document.getElementById("newsletter-form");

  if (form) {
    form.onsubmit = function () {
      alert("Newsletter connection established.");
      return false;
    };
  }
})();

/* ]]> */