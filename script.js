// Clean Preloader Operations
window.onload = function(){
  document.getElementById("loader").style.display = "none";
};

// Animated Numbers System 
const counters = document.querySelectorAll(".counter");
counters.forEach(counter => {
  counter.innerText = "0";
  const updateCounter = () => {
    const target = +counter.getAttribute("data-target");
    const current = +counter.innerText;
    const increment = target / 100;

    if(current < target){
      counter.innerText = `${Math.ceil(current + increment)}`;
      setTimeout(updateCounter, 30);
    } else {
      counter.innerText = target;
    }
  };
  updateCounter();
});

// Running Testimonials Array Engine
const testimonials = [
  {
    text: "Amazing service and premium quality work!",
    name: "— Rahul Sharma"
  },
  {
    text: "Professional design and excellent business strategy.",
    name: "— Priya Mehta"
  },
  {
    text: "Their team helped our business grow rapidly.",
    name: "— Aman Verma"
  }
];

let index = 0;
const testimonialText = document.getElementById("testimonial-text");
const testimonialName = document.getElementById("testimonial-name");

setInterval(() => {
  index++;
  if(index >= testimonials.length){
    index = 0;
  }
  testimonialText.innerText = testimonials[index].text;
  testimonialName.innerText = testimonials[index].name;
}, 3000);

// Frequently Asked Questions Collapsible System
const faqQuestions = document.querySelectorAll(".faq-question");
faqQuestions.forEach(question => {
  question.addEventListener("click", () => {
    const answer = question.nextElementSibling;
    if(answer.style.display === "block"){
      answer.style.display = "none";
    } else {
      answer.style.display = "block";
    }
  });
});

// Managed Pricing Active Selections
const cards = document.querySelectorAll(".price-card");
cards.forEach(card => {
  card.addEventListener("click", () => {
    cards.forEach(c => {
      c.classList.remove("active-card");
    });
    card.classList.add("active-card");
  });
});

// Contact Interface submission engine using Web3Forms Relay
const contactForm = document.getElementById("contactForm");
const statusMessage = document.getElementById("status");

contactForm.addEventListener("submit", async function(e){
  e.preventDefault();
  statusMessage.innerHTML = "Sending Message... ⏳";
  statusMessage.style.color = "#111827";
  
  const formData = new FormData(contactForm);

  try {
    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      body: formData
    });

    const result = await response.json();

    if(result.success){
      statusMessage.innerHTML = "Message Sent Successfully! ✅";
      statusMessage.style.color = "#16a34a";
      contactForm.reset();
    } else {
      statusMessage.innerHTML = "Failed to Send Message ❌";
      statusMessage.style.color = "#dc2626";
    }
  } catch (error) {
    statusMessage.innerHTML = "Network connection failed ❌";
    statusMessage.style.color = "#dc2626";
  }
});