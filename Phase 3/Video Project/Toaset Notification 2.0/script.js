function createToster(config) {
  return function (notification) {
    const parent = document.querySelector(".parent");
    let div = document.createElement("div");

    // Clean values
    const theme = config.theme.trim();
    const posX = config.positionX.trim();
    const posY = config.positionY.trim();

    // Final classes
    div.className = `inline-block 
      ${theme === "dark" ? "bg-gray-800 text-white" : "bg-gray-100 text-black"} 
      ${posX === "right" ? "right-10" : "left-10"} 
      ${posY === "top" ? "top-10" : "bottom-10"} 
      px-6 py-3 rounded shadow-lg`;

    div.textContent = notification;
    parent.appendChild(div);

    setTimeout(() => {
      parent.removeChild(div);
    }, config.duration * 1000);
  };
}

// Config & Call
let Toster = createToster({
  positionX: "right",
  positionY: "top",
  theme: "light",
  duration: 3,
});

Toster("Don't talk to me");

Toster("Don't talk tfdnn ");
Toster("Don't talk tfdnn ");
Toster("Don't talk tfdnn ");