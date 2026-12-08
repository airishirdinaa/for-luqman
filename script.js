const message = `I just want to say thank you for everything. Thank you for coming into my life and making it so much better. Thank you for treating me so gently, taking care of me, making time for me and always making me feel loved. I appreciate every little thing you do, even the things you might think are nothing.\n\nI hope you know how grateful I am to have you. You make me happy in ways you probably don't even realise. I might not always know how to express it, but please know that I notice and appreciate everything.\n\nI love you more than words can ever explain, probably more than you know. I hope you never doubt how much you mean to me.\n\nThank you for being you, baby. I love you so much. Always. 🤍`;

function showLetter() {
  document.getElementById("introText").style.opacity = 0;
  document.querySelector(".btn").style.display = "none";

  setTimeout(() => {
    const letterBox = document.getElementById("letterBox");
    const typedText = document.getElementById("typedText");
    letterBox.style.display = "block";
    const chars = Array.from(message);
    let i = 0;

    function typeWriter() {
      if (i < chars.length) {
        typedText.textContent += chars[i];
        i++;
        setTimeout(typeWriter, 30);
      }
    }

    typeWriter();
  }, 600);
}
