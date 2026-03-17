document.addEventListener("DOMContentLoaded", () => {
  const cartList = document.getElementById("cart-list");
  const cartTotal = document.getElementById("cart-total");
  const buttons = document.querySelectorAll(".add-to-cart");

  let total = 0;

  function updateTotal() {
    if (cartTotal) {
      cartTotal.textContent = `Total: $${total}`;
    }
  }

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const card = btn.closest(".product-card");
      if (!card || !cartList) return;

      const name = card.getAttribute("data-name") || "Item";
      const price = Number(card.getAttribute("data-price") || "0");

      const li = document.createElement("li");
      li.textContent = `${name} - $${price}`;
      cartList.appendChild(li);

      total += price;
      updateTotal();
    });
  });
});

