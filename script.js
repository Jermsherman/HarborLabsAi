// ===== Navigation with aria-hidden =====
function hideAll() {
  document.querySelectorAll(".screen").forEach((el) => {
    el.classList.add("hidden");
    el.setAttribute("aria-hidden", "true");
  });
}

function showMenu() {
  hideAll();
  const el = document.getElementById("menu");
  el.classList.remove("hidden");
  el.setAttribute("aria-hidden", "false");
}

function showPage(pageId) {
  hideAll();
  const el = document.getElementById(pageId);
  el.classList.remove("hidden");
  el.setAttribute("aria-hidden", "false");
}

// ===== Chatbot =====
let chatStep = 0;
const chatSteps = [
  "Great! What specific challenge are you trying to solve?",
  "Interesting! Have you explored AI solutions before?",
  "Based on your needs, I'd recommend our AI Strategy Consulting and Custom AI Solutions packages. Would you like to schedule a consultation with our team to discuss this further?"
];

function sendMessage() {
  const input = document.getElementById("chatInput");
  const message = input.value.trim();
  if (message === "") return;

  const chatContainer = document.getElementById("chatContainer");

  // Add user message
  const userMsg = document.createElement("div");
  userMsg.className = "chat-message user-message";
  userMsg.textContent = message;
  chatContainer.appendChild(userMsg);
  input.value = "";

  // Add bot response
  setTimeout(() => {
    const botMsg = document.createElement("div");
    botMsg.className = "chat-message bot-message";

    if (chatStep < chatSteps.length) {
      botMsg.textContent = chatSteps[chatStep];
      chatStep++;
    } else {
      botMsg.innerHTML =
        "Perfect! I'll send your information to our team. They'll reach out within 24 hours. <br><br><button class='chat-send-btn' onclick='submitLead()'>Confirm & Send</button>";
    }

    chatContainer.appendChild(botMsg);
    chatContainer.scrollTop = chatContainer.scrollHeight;
  }, 500);

  chatContainer.scrollTop = chatContainer.scrollHeight;
}

function submitLead() {
  alert("Thank you! Your information has been sent to Harbor Labs AI. We'll be in touch soon!");
}

function scheduleConsultation() {
  alert("Thank you for your interest! Your consultation request has been sent to Harbor Labs AI. We'll contact you within 24 hours to schedule your free consultation.");
}

// ===== Allow Enter key to send messages =====
document.addEventListener("DOMContentLoaded", function () {
  const chatInput = document.getElementById("chatInput");
  if (chatInput) {
    chatInput.addEventListener("keypress", function (e) {
      if (e.key === "Enter") {
        sendMessage();
      }
    });
  }
});
