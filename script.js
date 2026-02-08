function check() {
  const ck1 = document.getElementById("ck1").checked;
  const ck2 = document.getElementById("ck2").checked;
  const ck3 = document.getElementById("ck3").checked;
  const wrapper = document.querySelector(".wrapper");
  const audio = document.querySelector("audio");
  const instruction = document.getElementById("instruction");
  const secretMessage = document.getElementById("secret-message");

  if (ck1 && ck2 && ck3) {
    if (!wrapper.classList.contains("throb")) {
      wrapper.classList.add("throb");
      audio.play();
      instruction.style.display = "none";
      secretMessage.classList.remove("hidden");
      secretMessage.classList.add("visible");

      // Burst of hearts on completion
      for (let i = 0; i < 20; i++) {
        setTimeout(createHeart, i * 100);
      }
    }
  } else {
    if (wrapper.classList.contains("throb")) {
      wrapper.classList.remove("throb");
      audio.pause();
      secretMessage.classList.remove("visible");
      secretMessage.classList.add("hidden");
    }
  }
}

function createHeart() {
  const heart = document.createElement("div");
  heart.classList.add("heart");

  heart.style.left = Math.random() * 100 + "vw";
  heart.style.top = "100vh";

  const size = Math.random() * 20 + 10 + "px";
  heart.style.width = size;
  heart.style.height = size;

  const duration = Math.random() * 3 + 2 + "s";
  heart.style.animation = `fly ${duration} linear forwards`;

  document.getElementById("heart-container").appendChild(heart);

  setTimeout(() => {
    heart.remove();
  }, parseFloat(duration) * 1000);
}

// Background hearts
setInterval(createHeart, 500);
