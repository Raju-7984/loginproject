
const form = document.getElementById("login");
const email = document.getElementById("email");
const password = document.getElementById("password");

const emailerr = document.getElementById("mailerr");
const passerr = document.getElementById("passerr"); 
const validMsg = document.getElementById("valid");

function showerr(el, msg) {
  el.innerHTML = msg;
}

function clearerr(el) {
  el.innerHTML = "";
}

function validform() {
  let ok = true;

  if (!(/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value))) {
    showerr(emailerr, "Enter valid email");
    ok = false;
  } else clearerr(emailerr);

  if (password.value.length < 3) {
    showerr(passerr, "Password must be at least 3  characters");
    ok = false;
  } else clearerr(passerr);

  return ok;
}

// form.addEventListener("submit", function (e) {
//   e.preventDefault();

//   if (validform()) {

//     const storedUser = JSON.parse(localStorage.getItem("user"));

//     console.log("Entered:", email.value, password.value);
//     console.log("Stored:", storedUser);

//     if (!storedUser) {
//       validMsg.innerHTML = "No user found";
//       validMsg.style.color = "red";
//       return;
//     }
     

//     if (
//       email.value.trim() === storedUser.email &&
//       password.value === storedUser.password
//     ) {
//       validMsg.innerHTML = "Valid user ✅";
//       validMsg.style.color = "green";

//     } else {
//       validMsg.innerHTML = "Invalid user ❌ <br><a href='signup.html'>Please sign up</a>";
//       validMsg.style.color = "red";
//     }
//   }
// });

form.addEventListener("submit", async function (e) {
  e.preventDefault();

  if (!validform()) return;

  const data = {
    email: email.value.trim(),
    password: password.value
  };

  try {
    const res = await fetch("http://127.0.0.1:8000/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(data)
    });

    const result = await res.json();
    console.log("Response:", res.status, result);

    // ✅ FIX HERE
    if (res.ok) {
      alert("Login successful ✅");

      // store user
      localStorage.setItem("loggedUser", JSON.stringify(result.user));

      window.location.href = "home.html";

    } else {
       validMsg.innerHTML = "Invalid user ❌ <br><a href='signup.html'>Please sign up</a>";
        validMsg.style.color = "red";
    }

  } catch (error) {
    console.error("Error:", error);
    alert("Server error ❌");
  }
});
