const wrapper = document.querySelector('.wrapper');
const loginLink = document.querySelector('.login-link');
const registerLink = document.querySelector('.register-link');
const btnClose = document.querySelector('.icon-close');
const btnPopup = document.querySelector('.btnLogin-popup');
 registerLink.addEventListener('click', () => { 
    wrapper.classList.add('active');
 })

 loginLink.addEventListener('click', () => { 
    wrapper.classList.remove('active');
    }
)

btnPopup.addEventListener('click', () => {
    wrapper.classList.add('active-popup');
})
btnClose.addEventListener('click', () => {
    wrapper.classList.remove('active-popup');
})

function serload()
{
  
    var ser = document.querySelector(".service1")
    var ser1 = document.getElementsByClassName("ser")[0];
    var ol = document.getElementById("oll");
    var li1 = document.getElementsByClassName("li")[0];
     var li2 = document.getElementsByClassName("li")[1];
     var li3 = document.getElementsByClassName("li")[2];
    
          setInterval(function()
        { 
            
            ser.style.background =`url("img/dom1.jpg")  no-repeat center /cover`;
            ser.style.width="100vw";
            ser.style.height="100vh";
            ser.style.transition="2s";
            ol.style.fontSize="20px";
            ol.style.color="blue";
            ser1.style.color="brown";
            ser1.style.fontSize="40px";
            ser1.style.textAlign="center";
            ser1.style.marginTop="20px";
            

            li1.style.textDecoration="underline";
            li1.style.fontWeight="bold";
            li1.style.fontSize="25px";
            li1.style.textAlign ="center";
            li1.style.marginTop="45px";
            

             li2.style.textDecoration="underline";
            li2.style.fontWeight="bold";
            li2.style.fontSize="25px";
            li2.style.textAlign ="center"

             li3.style.textDecoration="underline";
            li3.style.fontWeight="bold";
            li3.style.fontSize="25px";
            li3.style.textAlign ="center"
           
        },3000)
}