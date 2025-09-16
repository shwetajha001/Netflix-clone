
document.querySelectorAll(".faqbox").forEach((faq, index) => {
  faq.addEventListener("click", () => {
    const answer = faq.nextElementSibling;
    answer.classList.toggle("active");
  });
});
document.querySelector(".btn-red").addEventListener("click", () => {
  const email = document.querySelector("input").value;
  if (!email.includes("@")) {
    alert("Please enter a valid email!");
  } else {
    alert("Welcome! Account setup in progress...");
  }
});
function openTrailer(url) {
  const modal = document.createElement("div");
  modal.classList.add("modal");
  modal.innerHTML = `
    <div class="modal-content">
      <span class="close">&times;</span>
      <iframe width="560" height="315" src="${url}" frameborder="0" allowfullscreen></iframe>
    </div>`;
  document.body.appendChild(modal);

  modal.querySelector(".close").onclick = () => modal.remove();
}
