const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const emailError = document.getElementById("emailError");
const passwordError = document.getElementById("passwordError");
const successMessage = document.getElementById("successMessage");
const form = document.getElementById("signupForm");

function validateEmail() {
  const email = emailInput.value;
  if (email.length <= 3 || !email.includes("@") || !email.includes(".")) {
    emailError.textContent = "Invalid email format";
    return false;
  }
  emailError.textContent = "";
  return true;
}

function validatePassword() {
  const password = passwordInput.value;
  if (password.length <= 8) {
    passwordError.textContent = "Password must be longer than 8 characters";
    return false;
  }
  passwordError.textContent = "";
  return true;
}

function checkValidation() {
  if (validateEmail() && validatePassword()) {
    successMessage.textContent = "All good to go!";
  } else {
    successMessage.textContent = "";
  }
}

emailInput.addEventListener("input", checkValidation);
passwordInput.addEventListener("input", checkValidation);
