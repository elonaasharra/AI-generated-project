// =========================================
// MOBILE MENU TOGGLE
// =========================================
const menuToggle = document.getElementById('menu-toggle');
const navLinks = document.getElementById('nav-links');

menuToggle.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('open');
  menuToggle.classList.toggle('open', isOpen);
  menuToggle.setAttribute('aria-expanded', isOpen);
});

// Close mobile menu when a link is clicked
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    menuToggle.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
  });
});

// =========================================
// BACK TO TOP BUTTON
// =========================================
const backToTop = document.getElementById('back-to-top');

window.addEventListener('scroll', () => {
  if (window.scrollY > 500) {
    backToTop.classList.add('visible');
  } else {
    backToTop.classList.remove('visible');
  }
});

backToTop.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// =========================================
// SCROLL REVEAL ANIMATION
// =========================================
const revealEls = document.querySelectorAll('[data-reveal]');

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('in-view');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

revealEls.forEach(el => revealObserver.observe(el));

// =========================================
// NAVBAR SHADOW ON SCROLL (subtle depth)
// =========================================
const navbar = document.getElementById('navbar');

window.addEventListener('scroll', () => {
  if (window.scrollY > 10) {
    navbar.style.boxShadow = '0 4px 20px rgba(22, 36, 31, 0.06)';
  } else {
    navbar.style.boxShadow = 'none';
  }
});


// =========================================
// AI CHATBOT
// =========================================

const chatbotToggle = document.getElementById("chatbot-toggle");
const chatbotWindow = document.getElementById("chatbot-window");
const chatbotClose = document.getElementById("chatbot-close");

const chatbotInput = document.getElementById("chatbot-input");
const chatbotSend = document.getElementById("chatbot-send");
const chatbotMessages = document.getElementById("chatbot-messages");


chatbotToggle.addEventListener("click", () => {
  chatbotWindow.classList.add("open");
});


chatbotClose.addEventListener("click", () => {
  chatbotWindow.classList.remove("open");
});


async function sendMessage() {
  const message = chatbotInput.value.trim();

  if (!message) return;


  // Shfaq mesazhin e user-it
  chatbotMessages.innerHTML += `
    <div class="user-message">
      ${message}
    </div>
  `;

  chatbotInput.value = "";


  // Mesazh pritjeje
  chatbotMessages.innerHTML += `
    <div class="bot-message">
      Typing...
    </div>
  `;


  chatbotMessages.scrollTop = chatbotMessages.scrollHeight;


  try {
    const response = await fetch("/api/chat", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        message: message
      })
    });


    const data = await response.json();


    // heq "Typing..."
    chatbotMessages.lastElementChild.remove();


    chatbotMessages.innerHTML += `
      <div class="bot-message">
        ${data.reply}
      </div>
    `;


  } catch (error) {

    chatbotMessages.lastElementChild.remove();

    chatbotMessages.innerHTML += `
      <div class="bot-message">
        Sorry, something went wrong.
      </div>
    `;

    console.error(error);
  }


  chatbotMessages.scrollTop = chatbotMessages.scrollHeight;
}


chatbotSend.addEventListener("click", sendMessage);


chatbotInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") {
    sendMessage();
  }
});