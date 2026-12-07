const header = document.getElementById("top");
const nav = document.getElementById("nav");
const upBtn = document.getElementById("up");

document.getElementById("menu-btn").onclick = function () {
  nav.classList.toggle("show");
};

nav.querySelectorAll("a").forEach(function (a) {
  a.onclick = function () {
    nav.classList.remove("show");
  };
});

window.onscroll = function () {
  header.classList.toggle("scrolled", window.scrollY > 20);
  upBtn.style.display = window.scrollY > 400 ? "block" : "none";
};

document.querySelectorAll("[data-num]").forEach(function (el) {
  let target = Number(el.dataset.num);
  let count = 0;
  let step = Math.ceil(target / 60);
  let timer = setInterval(function () {
    count += step;
    if (count >= target) {
      count = target;
      clearInterval(timer);
    }
    el.innerText = count + (target > 100 ? "+" : "");
  }, 30);
});

const courses = {
  school: [
    { name: "Maths + Science", info: "Class 8, 9 and 10 (CBSE)", time: "Mon-Sat, 4 PM", price: "Rs 800/month" },
    { name: "English + SST", info: "Grammar, writing and answer practice", time: "Mon-Fri, 5 PM", price: "Rs 600/month" },
    { name: "Board Booster", info: "Class 10 only, sample paper every week", time: "Sat-Sun, 10 AM", price: "Rs 1000/month" }
  ],
  senior: [
    { name: "PCM Batch", info: "Physics, Chemistry, Maths", time: "Mon-Sat, 3 PM", price: "Rs 2000/month" },
    { name: "PCB Batch", info: "Physics, Chemistry, Biology", time: "Mon-Sat, 3 PM", price: "Rs 2000/month" },
    { name: "Commerce Batch", info: "Accounts, Business, Economics", time: "Mon-Fri, 4 PM", price: "Rs 1500/month" }
  ],
  comp: [
    { name: "JEE Main Batch", info: "2 year course with mock tests", time: "Mon-Sat, 6 AM", price: "Rs 3500/month" },
    { name: "NEET Batch", info: "NCERT based, daily MCQ practice", time: "Mon-Sat, 6 AM", price: "Rs 3500/month" },
    { name: "Dropper Batch", info: "Full day classes for one year", time: "Mon-Sat, 8 AM", price: "Rs 4500/month" }
  ]
};

const cardsDiv = document.getElementById("cards");

function showCourses(type) {
  cardsDiv.innerHTML = "";
  courses[type].forEach(function (c) {
    cardsDiv.innerHTML +=
      '<div class="card"><h3>' + c.name + "</h3><p>" + c.info + "</p><p>" +
      c.time + '</p><p class="price">' + c.price + "</p></div>";
  });
}

document.querySelectorAll(".tab").forEach(function (btn) {
  btn.onclick = function () {
    document.querySelector(".tab.active").classList.remove("active");
    btn.classList.add("active");
    showCourses(btn.dataset.type);
  };
});
showCourses("school");

const reviews = [
  { text: "Maths was my weak point but now I score 90+. Doubt class helped the most.", name: "Aarav, Class 10" },
  { text: "Weekly tests made me serious. My JEE mock rank improved a lot in 3 months.", name: "Riya, Class 12" },
  { text: "Teachers are friendly and explain till we understand. Notes are great too.", name: "Karan, Class 9" }
];
let r = 0;

function showReview() {
  document.getElementById("review-text").innerText = '"' + reviews[r].text + '"';
  document.getElementById("review-name").innerText = "- " + reviews[r].name;
}

document.getElementById("next").onclick = function () {
  r = (r + 1) % reviews.length;
  showReview();
};
document.getElementById("prev").onclick = function () {
  r = (r - 1 + reviews.length) % reviews.length;
  showReview();
};
setInterval(function () {
  r = (r + 1) % reviews.length;
  showReview();
}, 5000);
showReview();

document.querySelectorAll(".q").forEach(function (q) {
  q.onclick = function () {
    q.parentElement.classList.toggle("open");
  };
});

document.getElementById("form").onsubmit = function (e) {
  e.preventDefault();
  let name = document.getElementById("name").value.trim();
  let phone = document.getElementById("phone").value.trim();
  let course = document.getElementById("course").value;
  let msg = document.getElementById("msg");

  if (name.length < 3) {
    msg.className = "error";
    msg.innerText = "Please enter your full name";
  } else if (phone.length != 10 || isNaN(phone)) {
    msg.className = "error";
    msg.innerText = "Phone number must be 10 digits";
  } else if (course == "") {
    msg.className = "error";
    msg.innerText = "Please select a class";
  } else {
    msg.className = "ok";
    msg.innerText = "Thanks " + name + "! We will call you soon.";
    this.reset();
  }
};
