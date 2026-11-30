(function () {
  var form = document.getElementById("quote-form");
  var result = document.getElementById("form-result");
  if (!form) return;
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    if (result) result.classList.add("show");
  });
})();
