// video changes 

// let videos = ["nature.mp4", "adventure.mp4", "city.mp4","spirtual.mp4","wildlife.mp4"];
// let menu = document.querySelectorAll(".menu");
// let video = document.getElementById("mainvideo");

// for (let i = 0; i < menu.length; i++) {
//   menu[i].onclick = function () {
//     video.src = videos[i];
//   };
// }
let videosource1=document.getElementById("videosource1");
let videosource2=document.getElementById("videosource2");
let videosource3=document.getElementById("videosource3");
let videosource4=document.getElementById("videosource4");
let videosource5=document.getElementById("videosource5");
let menus=document.querySelectorAll(".topic-01 p")
// console.log(menus[1].innerText)


function menu1(i){
  videosource1.style="z-index:10";
  videosource2.style="z-index:0";
    videosource3.style="z-index:0"
      videosource4.style="z-index:0"
        videosource5.style="z-index:0"
        // console.log(i)
        // console.log(menus.innerText)

}
function menu2(i){
  videosource1.style="z-index:0"
  videosource2.style="z-index:10";
    videosource3.style="z-index:0"
      videosource4.style="z-index:0"
        videosource5.style="z-index:0"
        // console.log(i)
        // console.log(menus2.innerText)

}
function menu3(i){
  videosource1.style="z-index:0"
  videosource2.style="z-index:0";
    videosource3.style="z-index:10"
      videosource4.style="z-index:0"
        videosource5.style="z-index:0"


}
function menu4(i){
  videosource1.style="z-index:0"
  videosource2.style="z-index:0";
    videosource3.style="z-index:0"
      videosource4.style="z-index:10"
        videosource5.style="z-index:0"
  
}
function menu5(i){
  videosource1.style="z-index:0"
  videosource2.style="z-index:0";
    videosource3.style="z-index:0"
      videosource4.style="z-index:0"
        videosource5.style="z-index:10"

}


// creative section

let next=document.getElementById("next");
let prev=document.getElementById("prev");
let box3=document.querySelector(".box-3");
let listitem=document.querySelector(".box-3 .list");
let thumbnails=document.querySelector(".box-3 .thumbnails");

next.onclick=function(){
    showslider("next")
}
prev.onclick = function () {
  showslider("prev");
};
let timerunning =3000;
let runtimeout;
function showslider(type){
    let itemslider=document.querySelectorAll(".box-3 .list .item")
    let itemthumbnail=document.querySelectorAll(".box-3 .thumbnails .item-01")
     
    if(type === "next"){
        listitem.appendChild(itemslider[0]);
        thumbnails.appendChild(itemthumbnail[0]);
        box3.classList.add("next");

    } 
    else{
        let last=itemslider.length-1;
        listitem.prepend(itemslider[last]);
        thumbnails.prepend(itemthumbnail[last]);
        box3.classList.add("prev");
    }

    clearTimeout(runtimeout);
    runtimeout=setTimeout(()=>{
        box3.classList.remove("next")
        box3.classList.remove("prev")
    },1000);

}

//form validation

let id = (id) => document.getElementById(id);

let classes = (classes) => document.getElementsByClassName(classes);

let username=id("username"),
email=id("email"),
phone=id("phone"),
form=id("form"),
booksuccess=id("book-success"),
errormsg=classes("error");
// console.log(errormsg)
let successMsg = document.getElementById("success-msg");

form.addEventListener("submit", function (e) {
  e.preventDefault();

  let validName = engin(username, 0, "username cannot be blank*");
  let validEmail = engin(email, 1, "email cannot be blank*");
  let validPhone = engin(phone, 2, "enter the valid number*");

  if (validName && validEmail && validPhone) {
    successMsg.innerText = `Hey ${username.value}, thank you for booking!`;
    booksuccess.style.display = "flex";
  }
});


let engin = (a, b, c) => {
if (a.value === "") {
    a.classList.add("red-placeholder");
    a.style.border = "2px solid red";
    errormsg[b].innerHTML = ""; // no error message
    return false;
  }

  // Case 2: Only spaces typed
  if (a.value.trim() === "") {
    a.classList.remove("red-placeholder");
    errormsg[b].innerHTML = c; // show error
    a.style.border = "2px solid red";
    return false;
  }

  // Case 3: Valid input
  errormsg[b].innerHTML = "";
  a.classList.remove("red-placeholder");
  a.style.border = "2px solid green";
  return true;
};



// onclick for formvalidation

document.getElementById("btn-close").onclick = function () {
  booksuccess.style.display = "none";
};

//offer slider

    let slider = document.querySelector(".overall-slider");
    let rightBtn = document.querySelector(".angle-right");
    let leftBtn = document.querySelector(".angle-left");
    let dots = document.querySelectorAll(".dots-container i");

    let offer = 0;

    // update dots only
    function updateDots() {
        for (let i = 0; i < dots.length; i++) {
            dots[i].style.color = "gray";
        }
        dots[offer].style.color = "black";
    }

    updateDots();

    // NEXT SLIDE
    rightBtn.onclick = function () {
        slider.style.transition = "0.5s";
        slider.style.transform = "translateX(-100%)";

        setTimeout(function () {
            slider.style.transition = "none";
            slider.appendChild(slider.children[0]);
            slider.style.transform = "translateX(0)";
        }, 500);

        offer++;
        if (offer >= dots.length) {
            offer = 0;
        }
        updateDots();
    };

    // PREVIOUS SLIDE
    leftBtn.onclick = function () {
        slider.style.transition = "none";
        slider.prepend(slider.children[slider.children.length - 1]);
        slider.style.transform = "translateX(-100%)";

        setTimeout(function () {
            slider.style.transition = "0.5s";
            slider.style.transform = "translateX(0)";
        }, 20);

        offer--;
        if (offer < 0) {
            offer = dots.length - 1;
        }
        updateDots();
    };

    // let subscribe=document.getElementById("subscribe")

    // let emailinput=document.querySelectorAll(".subscsribe input.value")
    // console.log(emailinput.value);
    

    function subscribe(){
       let emailinput=document.getElementById("emailinput")

       if(emailinput.value.trim()==""){
        alert("please fill the mailID")
       }else{
        //  console.log(emailinput.value)
         alert("susccessfully susbscribed")
       }


    // console.log(emailinput.value);
      
    }

    //counter in about page

    
const counters = document.querySelectorAll('.counter');
const section = document.getElementById('statsSection');

let started = false;

const observer = new IntersectionObserver((entries) => {
  if (entries[0].isIntersecting && !started) {
    started = true;

    counters.forEach(counter => {
      const target = +counter.getAttribute('data-target');
      let count = 0;

      const updateCount = () => {
        const increment = target / 200;

        if (count < target) {
          count += increment;
          counter.innerText = Math.ceil(count);
          setTimeout(updateCount, 10);
        } else {
          counter.innerText = target;
        }
      };

      updateCount();
    });
  }
}, {
  threshold: 0.5
});

observer.observe(section);

