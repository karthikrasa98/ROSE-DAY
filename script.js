    function changeMessage() {
      const messages = [
        "You make life beautiful 🌸",
        "This rose is for you ❤️",
        "Keep smiling always 😊",
        "You are truly special 💕"
      ];

      const randomIndex = Math.floor(Math.random() * messages.length);
      document.getElementById("message").innerText = messages[randomIndex];
    }