const COURSES = ["Computer Science", "Information Technology", "Electronics", "Mechanical", "Business Administration"];
const GENDERS = ["Male", "Female", "Other"];
const form = document.getElementById("form");
const success = document.getElementById("success");

const val = (id) => document.getElementById(id).value;
const text = (id) => val(id).trim();

const rules = {
  name: () => !text("name") ? "Please enter your full name."
    : /^[A-Za-z .'-]{2,100}$/.test(text("name")) ? "" : "Use 2–100 letters only.",
  email: () => !text("email") ? "Please enter your email."
    : text("email").length <= 255 && /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(text("email")) ? ""
    : "Enter a valid email address.",
  mobile: () => !text("mobile") ? "Please enter your mobile number."
    : /^[6-9]\d{9}$/.test(text("mobile")) ? "" : "Enter a valid 10-digit mobile number.",
  course: () => COURSES.includes(text("course")) ? "" : "Please choose a course.",
  gender: () => GENDERS.includes(form.gender.value) ? "" : "Please select your gender.",
  password: () => val("password").length >= 8 && /[A-Za-z]/.test(val("password")) && /\d/.test(val("password")) ? ""
    : "At least 8 characters with a letter and a number.",
  confirmPassword: () => !val("confirmPassword") ? "Please confirm your password."
    : val("confirmPassword") === val("password") ? "" : "Passwords do not match.",
};

function show(errors) {
  for (const id in rules) {
    document.getElementById(id + "-error").textContent = errors[id] || "";
    const control = id === "gender" ? form.gender[0] : document.getElementById(id);
    control.setAttribute("aria-invalid", errors[id] ? "true" : "false");
  }
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const errors = {};
  for (const id in rules) {
    const message = rules[id]();
    if (message) errors[id] = message;
  }
  show(errors);
  if (Object.keys(errors).length) return;

  document.getElementById("success-message").textContent =
    "Thank you, " + text("name") + ". Your registration has been received.";
  form.hidden = true;
  success.hidden = false;
});

document.getElementById("again").addEventListener("click", () => {
  form.reset();
  show({});
  success.hidden = true;
  form.hidden = false;
  document.getElementById("name").focus();
});
