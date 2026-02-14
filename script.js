const content = {
  title: "Will you be my Valentine? 💖",
  subtitle: "You make every moment magical... I'd choose you every single day. ❤️",
  yesButtonText: "Yes! 💕",
  noButtonText: "No ",
  successMessage: "❤️ You're stuck with me forever maamu 💘",
  enableNoButtonEscape: true,
  enableYesButtonEscape: false
};

// Elements
const title = document.getElementById("title");
const subtitle = document.getElementById("subtitle");
const yesBtn = document.getElementById("yes");
const noBtn = document.getElementById("no");

// Apply content
title.innerText = content.title;
subtitle.innerText = content.subtitle;
yesBtn.innerText = content.yesButtonText;
noBtn.innerText = content.noButtonText;

// No button escape - make it run away!
if (content.enableNoButtonEscape) {
  let escapeCount = 0;
  let isEscaping = false;

  const escapeButton = () => {
    if (isEscaping) return;
    isEscaping = true;

    escapeCount++;

    // Random position anywhere on screen
    const maxX = window.innerWidth - 200;
    const maxY = window.innerHeight - 80;
    const newX = Math.random() * maxX;
    const newY = Math.random() * maxY;

    noBtn.style.position = 'fixed';
    noBtn.style.left = newX + 'px';
    noBtn.style.top = newY + 'px';
    noBtn.style.transform = `rotate(${Math.random() * 360}deg) scale(${0.9 + Math.random() * 0.2})`;

    // Change button text after a few escapes
    if (escapeCount === 3) noBtn.innerText = "Wait... 🤔";
    if (escapeCount === 5) noBtn.innerText = "Think again! 💭";
    if (escapeCount === 8) noBtn.innerText = "Really? 🥺";
    if (escapeCount === 12) noBtn.innerText = "Just say Yes! 💕";

    setTimeout(() => {
      isEscaping = false;
    }, 400);
  };

  noBtn.addEventListener("mouseenter", escapeButton);
  noBtn.addEventListener("touchstart", escapeButton);

  // Also escape on click attempt
  noBtn.addEventListener("click", (e) => {
    e.preventDefault();
    escapeButton();
  });
}

// Yes button click - the romantic success!
yesBtn.addEventListener("click", () => {
  document.body.style.background = 'linear-gradient(135deg, #ff6b9d 0%, #c06c84 50%, #f67280 100%)';
  document.body.style.transition = 'all 1s cubic-bezier(0.34, 1.56, 0.64, 1)';
  document.body.style.overflow = 'auto';
  document.body.style.height = 'auto';
  document.body.style.minHeight = '100vh';

  document.body.innerHTML = `
    <div style="text-align:center;padding:10px 20px 40px 20px;animation:fadeIn 1.2s cubic-bezier(0.34, 1.56, 0.64, 1);position:relative;z-index:10;">
      <h1 style="color:white;font-size:48px;margin-bottom:15px;margin-top:0;text-shadow:3px 3px 12px rgba(0,0,0,0.3);animation:heartbeat 1.5s ease-in-out infinite;">
        ${content.successMessage}
      </h1>
      <div style="font-size:80px;animation:floating 3s ease-in-out infinite;margin-bottom:25px;">
        💖
      </div>
      <div style="display:grid;grid-template-columns:repeat(2,1fr);gap:25px;max-width:700px;margin:0 auto;padding:0 20px;">
        <div style="animation:slideIn 0.8s ease-out 0.2s both,imageFloat 4s ease-in-out infinite;animation-delay:0.2s,1s;display:flex;justify-content:center;">
          <img src="assets/image1.jpeg" style="width:300px;height:300px;object-fit:cover;border-radius:20px;box-shadow:0 10px 30px rgba(0,0,0,0.4);transform:rotate(-3deg);transition:transform 0.3s ease;" onmouseover="this.style.transform='rotate(0deg) scale(1.05)'" onmouseout="this.style.transform='rotate(-3deg) scale(1)'" />
        </div>
        <div style="animation:slideIn 0.8s ease-out 0.4s both,imageFloat 4.5s ease-in-out infinite;animation-delay:0.4s,1.5s;display:flex;justify-content:center;">
          <img src="assets/image2.jpeg" style="width:300px;height:300px;object-fit:cover;border-radius:20px;box-shadow:0 10px 30px rgba(0,0,0,0.4);transform:rotate(3deg);transition:transform 0.3s ease;" onmouseover="this.style.transform='rotate(0deg) scale(1.05)'" onmouseout="this.style.transform='rotate(3deg) scale(1)'" />
        </div>
        <div style="animation:slideIn 0.8s ease-out 0.6s both,imageFloat 5s ease-in-out infinite;animation-delay:0.6s,2s;display:flex;justify-content:center;">
          <img src="assets/image3.jpeg" style="width:300px;height:300px;object-fit:cover;border-radius:20px;box-shadow:0 10px 30px rgba(0,0,0,0.4);transform:rotate(2deg);transition:transform 0.3s ease;" onmouseover="this.style.transform='rotate(0deg) scale(1.05)'" onmouseout="this.style.transform='rotate(2deg) scale(1)'" />
        </div>
        <div style="animation:slideIn 0.8s ease-out 0.8s both,imageFloat 4.2s ease-in-out infinite;animation-delay:0.8s,1.2s;display:flex;justify-content:center;">
          <img src="assets/image4.jpeg" style="width:300px;height:300px;object-fit:cover;border-radius:20px;box-shadow:0 10px 30px rgba(0,0,0,0.4);transform:rotate(-2deg);transition:transform 0.3s ease;" onmouseover="this.style.transform='rotate(0deg) scale(1.05)'" onmouseout="this.style.transform='rotate(-2deg) scale(1)'" />
        </div>
      </div>
      <p style="color:white;font-size:28px;margin-top:35px;margin-bottom:0;text-shadow:2px 2px 8px rgba(0,0,0,0.3);animation:fadeIn 2s ease-in;">
        Forever and always 💕✨
      </p>
    </div>
    
    <!-- Floating hearts background -->
    <div style="position:fixed;top:0;left:0;width:100%;height:100%;overflow:hidden;pointer-events:none;z-index:1;">
      <div style="position:absolute;font-size:40px;animation:floatUp 8s linear infinite;left:10%;animation-delay:0s;">💕</div>
      <div style="position:absolute;font-size:35px;animation:floatUp 10s linear infinite;left:25%;animation-delay:2s;">💖</div>
      <div style="position:absolute;font-size:45px;animation:floatUp 9s linear infinite;left:40%;animation-delay:1s;">❤️</div>
      <div style="position:absolute;font-size:38px;animation:floatUp 11s linear infinite;left:55%;animation-delay:3s;">💕✨</div>
      <div style="position:absolute;font-size:42px;animation:floatUp 8.5s linear infinite;left:70%;animation-delay:1.5s;">💝</div>
      <div style="position:absolute;font-size:36px;animation:floatUp 10.5s linear infinite;left:85%;animation-delay:2.5s;">💘</div>
    </div>
    
    <style>
      @keyframes heartbeat {
        0%, 100% { transform: scale(1); }
        25% { transform: scale(1.05); }
        50% { transform: scale(1); }
        75% { transform: scale(1.08); }
      }
      
      @keyframes floating {
        0%, 100% { transform: translateY(0px) rotate(0deg); }
        50% { transform: translateY(-20px) rotate(10deg); }
      }
      
      @keyframes imageFloat {
        0%, 100% { 
          transform: translateY(0px);
        }
        50% { 
          transform: translateY(-15px);
        }
      }
      
      @keyframes slideIn {
        from { 
          opacity: 0; 
          transform: translateY(50px) scale(0.8);
        }
        to { 
          opacity: 1; 
          transform: translateY(0) scale(1);
        }
      }
      
      @keyframes floatUp {
        0% {
          bottom: -100px;
          opacity: 0;
          transform: translateX(0) rotate(0deg);
        }
        10% {
          opacity: 0.8;
        }
        90% {
          opacity: 0.8;
        }
        100% {
          bottom: 110vh;
          opacity: 0;
          transform: translateX(100px) rotate(360deg);
        }
      }
      
      @keyframes fadeIn {
        from { opacity: 0; }
        to { opacity: 1; }
      }
    </style>
  `;
});
