const title = document.getElementById("title");

title.addEventListener("click", () => {
  const randomColor = () => `hsl(${Math.floor(Math.random() * 360)}, 80%, 60%)`;
  document.body.style.background = `linear-gradient(-45deg, ${randomColor()}, ${randomColor()}, ${randomColor()}, ${randomColor()})`;
  document.body.style.backgroundSize = "400% 400%";
});
