// CSE6624 | Abilkhair Alkebayev | 93 | niche-2


// 1. DARK MODE
// The button adds or removes the class "dark" on <body>.
// The choice is saved in localStorage, so it stays after a refresh.
const themeBtn = document.getElementById("themeBtn");

if (localStorage.getItem("cse6624-93-theme") === "dark") {
  document.body.classList.add("dark");
}

themeBtn.addEventListener("click", function () {
  document.body.classList.toggle("dark");

  if (document.body.classList.contains("dark")) {
    localStorage.setItem("cse6624-93-theme", "dark");
  } else {
    localStorage.setItem("cse6624-93-theme", "light");
  }
});


// 2. SCHEDULE FILTER (Schedule page)
// Each button has a type. We show only the classes with that type.
const filterButtons = document.querySelectorAll(".filter button");
const classes = document.querySelectorAll(".class");

filterButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    const type = button.dataset.type;

    filterButtons.forEach(function (b) {
      b.classList.remove("active");
    });
    button.classList.add("active");

    classes.forEach(function (item) {
      if (type === "all" || item.dataset.type === type) {
        item.style.display = "block";
      } else {
        item.style.display = "none";
      }
    });
  });
});


// 3. CONTACT FORM (Contact page)
// Checks each field. A wrong field gets a red border and an error text under it.
const form = document.getElementById("contactForm");

function showError(fieldId, text) {
  document.getElementById(fieldId + "Error").textContent = text;

  if (text === "") {
    document.getElementById(fieldId).classList.remove("invalid");
  } else {
    document.getElementById(fieldId).classList.add("invalid");
  }
}

if (form) {
  form.addEventListener("submit", function (event) {
    event.preventDefault(); // do not reload the page

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();
    const successText = document.getElementById("formSuccess");
    let errors = 0;

    if (name === "") {
      showError("name", "Please enter your name.");
      errors++;
    } else {
      showError("name", "");
    }

    if (!email.includes("@") || !email.includes(".")) {
      showError("email", "Please enter a valid email, for example name@stud.kz.");
      errors++;
    } else {
      showError("email", "");
    }

    if (message.length < 10) {
      showError("message", "The message must be at least 10 characters.");
      errors++;
    } else {
      showError("message", "");
    }

    if (errors === 0) {
      successText.textContent = "Thank you, " + name + "! We will answer soon.";
      form.reset();
    } else {
      successText.textContent = "";
    }
  });
}
