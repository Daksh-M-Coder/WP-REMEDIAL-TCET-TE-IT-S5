const form = document.getElementById("regValidationForm");
const statusBanner = document.getElementById("statusBanner");

const fields = {
  fullName: document.getElementById("fullName"),
  rollNumber: document.getElementById("rollNumber"),
  contactNumber: document.getElementById("contactNumber"),
  emailId: document.getElementById("emailId"),
  password: document.getElementById("password"),
  confirmPassword: document.getElementById("confirmPassword")
};

const errors = {
  fullName: document.getElementById("nameError"),
  rollNumber: document.getElementById("rollError"),
  contactNumber: document.getElementById("contactError"),
  emailId: document.getElementById("emailError"),
  password: document.getElementById("passwordError"),
  confirmPassword: document.getElementById("confirmError")
};

function setFieldState(fieldKey, isValid, message = "") {
  const input = fields[fieldKey];
  const errEl = errors[fieldKey];
  if (isValid) {
    input.classList.remove("input-error");
    input.classList.add("input-valid");
    errEl.textContent = "";
  } else {
    input.classList.remove("input-valid");
    input.classList.add("input-error");
    errEl.textContent = message;
  }
  return isValid;
}

function validateForm() {
  let valid = true;

  // 1. Validate Mandatory Name
  const nameVal = fields.fullName.value.trim();
  if (nameVal === "") {
    valid = setFieldState("fullName", false, "Student Name is mandatory.") && valid;
  } else if (nameVal.length < 3) {
    valid = setFieldState("fullName", false, "Name must be at least 3 characters.") && valid;
  } else {
    setFieldState("fullName", true);
  }

  // 2. Validate Mandatory Roll Number
  const rollVal = fields.rollNumber.value.trim();
  if (rollVal === "") {
    valid = setFieldState("rollNumber", false, "Roll Number is mandatory.") && valid;
  } else if (!/^[0-9]+$/.test(rollVal)) {
    valid = setFieldState("rollNumber", false, "Roll Number must contain digits only.") && valid;
  } else {
    setFieldState("rollNumber", true);
  }

  // 3. Validate Contact Number (10-digit Indian mobile pattern)
  const contactVal = fields.contactNumber.value.trim();
  if (contactVal === "") {
    valid = setFieldState("contactNumber", false, "Contact Number is mandatory.") && valid;
  } else if (!/^[6-9][0-9]{9}$/.test(contactVal)) {
    valid = setFieldState("contactNumber", false, "Enter a valid 10-digit mobile number starting with 6-9.") && valid;
  } else {
    setFieldState("contactNumber", true);
  }

  // 4. Validate Email Format
  const emailVal = fields.emailId.value.trim();
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  if (emailVal === "") {
    valid = setFieldState("emailId", false, "Email ID is mandatory.") && valid;
  } else if (!emailRegex.test(emailVal)) {
    valid = setFieldState("emailId", false, "Enter a valid email format (e.g., name@domain.com).") && valid;
  } else {
    setFieldState("emailId", true);
  }

  // 5. Validate Password Length (>= 8 characters)
  const passVal = fields.password.value;
  if (passVal === "") {
    valid = setFieldState("password", false, "Password is mandatory.") && valid;
  } else if (passVal.length < 8) {
    valid = setFieldState("password", false, "Password must be at least 8 characters long.") && valid;
  } else {
    setFieldState("password", true);
  }

  // 6. Validate Confirm Password
  const confirmVal = fields.confirmPassword.value;
  if (confirmVal === "") {
    valid = setFieldState("confirmPassword", false, "Please confirm your password.") && valid;
  } else if (confirmVal !== passVal) {
    valid = setFieldState("confirmPassword", false, "Passwords do not match.") && valid;
  } else {
    setFieldState("confirmPassword", true);
  }

  return valid;
}

form.addEventListener("submit", function (e) {
  e.preventDefault();
  const isAllValid = validateForm();

  statusBanner.classList.remove("hidden", "success", "fail");
  if (isAllValid) {
    statusBanner.classList.add("success");
    statusBanner.textContent = `Success! Registration validated for ${fields.fullName.value.trim()} (Roll No: ${fields.rollNumber.value.trim()}).`;
  } else {
    statusBanner.classList.add("fail");
    statusBanner.textContent = "Validation Failed: Please fix the highlighted fields below.";
  }
});

document.getElementById("resetBtn").addEventListener("click", function () {
  form.reset();
  statusBanner.classList.add("hidden");
  Object.keys(fields).forEach((key) => {
    fields[key].classList.remove("input-error", "input-valid");
    errors[key].textContent = "";
  });
});
