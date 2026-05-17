const btn = document.getElementById("loginBtn");

const captcha =
  Math.random().toString(36).substring(2,8);

document.getElementById("captchaText")
.innerText = "CAPTCHA: " + captcha;

// MOVING BUTTON 
btn.addEventListener("mouseover", () => {

  btn.style.marginLeft =
    Math.random() * 200 + "px";

});

// LOGIN
btn.addEventListener("click", () => {

  const username =
    document.getElementById("username").value;

  const password =
    document.getElementById("password").value;

  const captchaInput =
    document.getElementById("captchaInput").value;

  // VALIDATION
  if(username === ""){
    alert("Citizen name required.");
    return;
  }

  if(password.length < 4){
    alert(
      "Password must contain 1 dinosaur, 2 emojis and ancient Sanskrit."
    );
    return;
  }

  if(captchaInput !== captcha){
    alert("Incorrect captcha.");
    return;
  }

  // FAKE LOADING
  alert("Connecting to Government Servers...");
  alert("Verifying Citizen Identity...");
  alert("Checking criminal records of your neighbours...");
  alert("Server overloaded...");

  setTimeout(() => {

    alert("Login successful");

    window.location.href =
      "dashboard.html";

  }, 1500);

});

// CLOSE POPUP
function closePopup(){
  document.getElementById("popup")
    .style.display = "none";
}