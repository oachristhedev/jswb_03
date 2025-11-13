document.addEventListener("DOMContentLoaded", () => {
  const greeting = document.getElementById("greeting");
  const button = document.getElementById("btn");

  button.addEventListener("click", () => {
    greeting.textContent = "Thank You for Clicking Me!";
  });
});
