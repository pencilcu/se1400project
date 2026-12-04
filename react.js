/* Magnus yes or no question */
const buttons = document.querySelector("#choice_buttons");
const feedback = document.querySelector("#choice-feedback");

if (buttons && feedback) {
  buttons.addEventListener('click', function(event) {
    const button = event.target.value;
    if (button === "y") {
      feedback.textContent = "Good Choice";
    } else if (button === "n") {
      feedback.textContent = "Wrong Choice";
    }
  });
}

/* change opacity of image in lionel */
const slider = document.getElementById('fadeSlider');
const image = document.getElementById('fadingImage');

if (slider && image) {
  slider.addEventListener('input', function() {
    image.style.transition = 'none';
    image.style.opacity = this.value;
    setTimeout(() => {image.style.transition = 'opacity 1.0s ease'; image.style.opacity = 1; slider.value = 1;}, 2000);
  });
}

/* bring second pages to front */
const second_page = document.querySelectorAll(".p");
const flip_btn = document.querySelector(".flip_btn");

if (flip_btn && second_page.length > 0) {
  flip_btn.addEventListener('click', function(event) {
    second_page.forEach(function(page) {
      page.classList.toggle("visible");
    });
  });
}

/*fulgrim sword interactive*/
const sword_btn = document.querySelector("#swrd");
const sword_tx = document.querySelector("#sword_text");
const modal = document.querySelector("#modal");
let clickCount = 0;

const idle = [
  "Click me",
  "Do it",
  "Join chaos"
];

let scroll = 0;

if (sword_btn) {
  const idle_cycle = setInterval(() => {
  scroll = (scroll + 1) % idle.length; 
  sword_tx.textContent = idle[scroll]; 
  }, 1500);
  sword_btn.addEventListener('click', function(event) {
  clearInterval(idle_cycle);
  clickCount++;
    if (clickCount === 1){
      sword_tx.textContent = "Keep going";
    }
    else if (clickCount === 2){
      sword_tx.textContent = "Again";
    }
    else if (clickCount === 3){
      sword_tx.textContent = ">:D";
      modal.classList.toggle("visible");
      setTimeout(() => {modal.classList.toggle("visible");
      }, 2000);
    }
  });
}

/* submit form */
const submited = document.querySelector("#purchase");
const pur_form = document.querySelector("#purchase_form");
const succsess = document.querySelector("#after");

if (submited && pur_form) {
  submited.addEventListener('submit', function(event) {
    event.preventDefault();
    pur_form.remove();
    const today = new Date();
    const currentDay = today.getDate();     
    const currentMonth = today.getMonth() + 1;
    const nextWeek = new Date(today);
    nextWeek.setDate(today.getDate() + 7);

    const futureDay = nextWeek.getDate();
    const futureMonth = nextWeek.getMonth() + 1;

    succsess.textContent = `Submitted! Book will arrive ${futureMonth}/${futureDay}`;
  });
}