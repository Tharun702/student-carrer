var sidenavbarhome=document.querySelector(".side-navbar-home")

function shownavbar()
{
  sidenavbarhome.style.display="block"
}

function closenavbar()
{
   sidenavbarhome.style.display="none"
}

var loginpopupoverlay=document.querySelector(".login-popup-overlay")
var popupbox=document.querySelector(".popup-box")
var loginbtn=document.querySelector(".nav-btn-login")
 
loginbtn.addEventListener("click",function(){
    loginpopupoverlay.style.display="block"
    popupbox.style.display="block"
})

var signpopupoverlay=document.querySelector(".sign-popup-overlay")
var popupbox2=document.querySelector(".popup-box2")
var signinbtn=document.querySelector(".nav-btn-signin")


signinbtn.addEventListener("click",function(){
    signpopupoverlay.style.display="block"
    popupbox2.style.display="block"
})