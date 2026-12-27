(function () {
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.querySelector(".site-nav");

  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });

    nav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        nav.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  var form = document.getElementById("contact-form");
  if (!form) return;

  var status = document.getElementById("form-status");

  function setError(id, message) {
    var field = document.getElementById(id);
    var error = document.getElementById(id + "-error");
    if (error) error.textContent = message || "";
    if (field) field.setAttribute("aria-invalid", message ? "true" : "false");
  }

  function isEmail(value) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
  }

  form.addEventListener("submit", function (event) {
    event.preventDefault();

    var name = form.name.value.trim();
    var email = form.email.value.trim();
    var topic = form.topic.value;
    var message = form.message.value.trim();
    var valid = true;

    setError("name", "");
    setError("email", "");
    setError("topic", "");
    setError("message", "");

    if (name.length < 2) {
      setError("name", "Please enter your name.");
      valid = false;
    }
    if (!isEmail(email)) {
      setError("email", "Please enter a valid email address.");
      valid = false;
    }
    if (!topic) {
      setError("topic", "Please choose a topic.");
      valid = false;
    }
    if (message.length < 20) {
      setError("message", "Please add a little more detail (at least 20 characters).");
      valid = false;
    }

    if (!status) return;

    if (!valid) {
      status.hidden = false;
      status.className = "form-status error";
      status.textContent = "Please fix the highlighted fields and try again.";
      return;
    }

    var summary =
      "Name: " + name + "\n" +
      "Email: " + email + "\n" +
      "Topic: " + topic + "\n\n" +
      message;

    status.hidden = false;
    status.className = "form-status success";
    status.innerHTML =
      "<strong>Thanks, " + name.replace(/[<>&]/g, "") + ".</strong> " +
      "This GitHub Pages site cannot send mail from the browser. Copy the note below into your email app, or keep it for your records." +
      "<pre style=\"white-space:pre-wrap;margin:0.7rem 0 0;font:inherit\">" +
      summary.replace(/[<>&]/g, function (ch) {
        return { "<": "&lt;", ">": "&gt;", "&": "&amp;" }[ch];
      }) +
      "</pre>";
    form.reset();
  });
})();
