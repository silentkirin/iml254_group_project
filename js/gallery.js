// js/gallery.js

/* <![CDATA[ */

(function () {
  var tabs = document.querySelectorAll(".tab-row a");

  for (var i = 0; i < tabs.length; i++) {
    tabs[i].onclick = function () {
      for (var j = 0; j < tabs.length; j++) {
        tabs[j].className = "";
      }

      this.className = "active";
      return false;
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