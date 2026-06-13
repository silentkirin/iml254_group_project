// js/news-announcements.js

/* <![CDATA[ */

(function () {
  var filterLinks = document.querySelectorAll(".filter-buttons a");

  for (var i = 0; i < filterLinks.length; i++) {
    filterLinks[i].onclick = function () {
      for (var j = 0; j < filterLinks.length; j++) {
        filterLinks[j].className = "";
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