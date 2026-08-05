const container = document.getElementById("leaves-container");

for (let i = 0; i < 20; i++) {
    const leaf = document.createElement("img");

    leaf.src = "assets/images/leaf-main.png";
    leaf.className = "leaf";

    leaf.style.left = Math.random() * 100 + "vw";
    leaf.style.top = -(Math.random() * 100) + "px";
    leaf.style.width = (25 + Math.random() * 35) + "px";
    leaf.style.animationDelay = (Math.random() * 10) + "s";

    container.appendChild(leaf);
}
const sizeButtons = document.querySelectorAll(".size-btn");
const newPrice = document.getElementById("new-price");
const oldPrice = document.getElementById("old-price");

sizeButtons.forEach(button => {
    button.addEventListener("click", () => {

        sizeButtons.forEach(btn => btn.classList.remove("active"));
        button.classList.add("active");

        newPrice.textContent = "₹" + button.dataset.price;
        oldPrice.textContent = "₹" + button.dataset.old;
    });
});
let selectedSize = "500g";

sizeButtons.forEach(button => {
    button.addEventListener("click", () => {
        selectedSize = button.textContent.replace("⭐", "").trim();
    });
});
const whatsappBtn = document.getElementById("whatsapp-btn");

whatsappBtn.addEventListener("click", (e) => {
    e.preventDefault();
const message =
"Hi!\n\n" +
"I'd like to order:\n\n" +
"Product: Natural Soil Clay\n" +
"Size: " + selectedSize + "\n\n" +
"Please let me know the payment and delivery details.\n\n" +
"Thank you!";
    const phone = "919048191136";

window.open(
    "https://wa.me/" + phone + "?text=" + encodeURIComponent(message),
    "_blank"
);
});