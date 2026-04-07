
// const form = document.getElementById("signupForm");
// const nameInput = document.getElementById("name");
// const emailInput = document.getElementById("email");
// const passInput = document.getElementById("password");
// const confirmInput = document.getElementById("confirm");

// const nameError = document.getElementById("nameError");
// const emailError = document.getElementById("emailError");
// const passError = document.getElementById("passwordError");
// const confirmError = document.getElementById("confirmError");

// function showError(el, msg) {
//   el.innerHTML = msg;
// }

// function clearError(el) {
//   el.innerHTML = "";
// }

// function validateForm() {
//   let ok = true;

//   // Name
//   if (nameInput.value.trim().length < 2) {
//     showError(nameError, "Name must be at least 2 characters");
//     ok = false;
//   } else {
//     clearError(nameError);
//   }

//   // Email
//   if (!(/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailInput.value))) {
//     showError(emailError, "Enter valid email");
//     ok = false;
//   } else {
//     clearError(emailError);
//   }

//   // Password
//   if (passInput.value.length < 3) {
//     showError(passError, "Password must be at least 3 characters");
//     ok = false;
//   } else {
//     clearError(passError);
//   }

//   // Confirm Password
//   if (confirmInput.value !== passInput.value) {
//     showError(confirmError, "Passwords do not match");
//     ok = false;
//   } else {
//     clearError(confirmError);
//   }

//   return ok;
// }

// form.addEventListener("submit", function (e) {
//   e.preventDefault();

//   if (validateForm()) {

//     //  Create user object
//     const user = {
//       name: nameInput.value.trim(),
//       email: emailInput.value.trim(),
//       password: passInput.value
//     };
    
//     const data= conncetDb();
//     const allData = Object.fromEntries(
//     Object.keys(localStorage).map(key => [key, localStorage.getItem(key)])
//     );

//     console.log(allData);
    

//     //  Save in localStorage
//     localStorage.setItem("user", JSON.stringify(user));

//     //   log in console (for checking)
//     console.log("Saved user:", user);

//   


//     // Redirect to login page
//     window.location.href = "login.html";
//   }
// });







// signup.js
const form = document.getElementById("signupForm");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const passInput = document.getElementById("password");
const confirmInput = document.getElementById("confirm");

const nameError = document.getElementById("nameError");
const emailError = document.getElementById("emailError");
const passError = document.getElementById("passwordError");
const confirmError = document.getElementById("confirmError");

function showError(el, msg) {
  el.innerHTML = msg;
}

function clearError(el) {
  el.innerHTML = "";
}

function validateForm() {
  let ok = true;

  // Name validation
  if (nameInput.value.trim().length < 2) {
    showError(nameError, "Name must be at least 2 characters");
    ok = false;
  } else {
    clearError(nameError);
  }

  // Email validation
  if (!(/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailInput.value))) {
    showError(emailError, "Enter valid email");
    ok = false;
  } else {
    clearError(emailError);
  }

  // Password validation
  if (passInput.value.length < 3) {
    showError(passError, "Password must be at least 3 characters");
    ok = false;
  } else {
    clearError(passError);
  }

  // Confirm password validation
  if (confirmInput.value !== passInput.value) {
    showError(confirmError, "Passwords does not match");
    ok = false;
  } else {
    clearError(confirmError);
  }

  return ok;
}

// form.addEventListener("submit", function (e) {
//   e.preventDefault();

//   if (!validateForm()) return;

//   const newUser = {
//     name: nameInput.value.trim(),
//     email: emailInput.value.trim(),
//     password: passInput.value
//   };

//   // Get all users from localStorage or empty array
//   const users = JSON.parse(localStorage.getItem("users") || "[]");

//   // Check if email already exists
//   if (users.some(u => u.email === newUser.email)) {
//     showError(emailError, "Email already exists, try another email");
//     return;
//   }

//   // Add new user
//   users.push(newUser);
//   localStorage.setItem("users", JSON.stringify(users));

//   window.location.href = "login.html";
// });

form.addEventListener("submit", async function (e) {
  e.preventDefault();

  if (!validateForm()) return;

  const newUser = {
    name: nameInput.value.trim(),
    email: emailInput.value.trim(),
    password: passInput.value
  };

  try {
    const res = await fetch("http://127.0.0.1:8000/signup", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(newUser)
    });

    const result = await res.json();

    // ✅ Handle using status code
    if (res.status === 201) {
      alert("Signup successful ✅");
      window.location.href = "login.html";
    } else {
      alert(result.detail || "Something went wrong ❌");
    }

  } catch (error) {
    console.error(error);
    alert("Server not reachable ❌");
  }
});