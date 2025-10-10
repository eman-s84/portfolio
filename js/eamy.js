// check if ther is a color in local storage
if (window.localStorage.getItem("color") != null) {
  document.documentElement.style.setProperty(
    "--sec-color",
    window.localStorage.getItem("color")
  );
  let clr = document.querySelectorAll(".clrbx");
  clr.forEach((e) => {
    e.classList.remove("activecb");
  });
  document
    .querySelector(
      `.clrbx[data-color="${window.localStorage.getItem("color")}"]`
    )
    .classList.add("activecb");
}

function showtbx() {
  let tbx = document.querySelector(".tbx");
  let icon = document.querySelector(".line1 ");
  if (tbx.style.left === "0px") tbx.style.left = "-300px";
  else tbx.style.left = "0px";
}

window.onscroll = function () {
  if (window.scrollY >= 200) {
    document.querySelector(".up").style.display = "block";
  } else {
    document.querySelector(".up").style.display = "none";
  }
};

function setcolor(elem) {
  let clr = document.querySelectorAll(".clrbx");
  clr.forEach((e) => {
    e.classList.remove("activecb");
  });
  elem.classList.add("activecb");

  document.documentElement.style.setProperty(
    "--sec-color",
    elem.getAttribute("data-color")
  );
  window.localStorage.setItem("color", elem.getAttribute("data-color"));
}
console.log(localStorage);

// progress bar animation make action whe i reach to acertain div
let target = document.getElementById("skills");

let observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        console.log("Div is in view!");
        // Trigger your event here
        document.getElementById("skhtml").style.width = "100%";
        document.getElementById("skcss").style.width = "80%";
        document.getElementById("skbs").style.width = "80%";
        document.getElementById("skjs").style.width = "75%";
        document.getElementById("skjsp").style.width = "75%";
        document.getElementById("skdb").style.width = "75%";
      } else {
        document.getElementById("skhtml").style.width = "0%";
        document.getElementById("skcss").style.width = "0%";
        document.getElementById("skbs").style.width = "0%";
        document.getElementById("skjs").style.width = "0%";
        document.getElementById("skjsp").style.width = "0%";
        document.getElementById("skdb").style.width = "0%";
      }
    });
  },
  {
    threshold: 0.5, // Trigger when 50% of the div is visible
  }
);

observer.observe(target);

// end progress bar animation

let targetw = document.getElementById("whatido");

let observerw = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        document.querySelectorAll(".wic").forEach((el, index) => {
          setTimeout(() => {
            el.style.animation = "slideIn 0.8s ease-out forwards";
          }, index * 500);
        });
      } else {
        document.querySelectorAll(".wic").forEach((el, index) => {
          el.style.transform.translatex = "-100%";
          el.style.opacity = "0";
          el.style.animation = "none";
        });
        ////////////////////
      }
    });
  },
  {
    threshold: 0.5, // Trigger when 50% of the div is visible
  }
);

observerw.observe(targetw);
