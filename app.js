<  <script>
    let cart = [];
    let total = 0;

    function addSelectedProduct() {
      const select = document.getElementById("productSelect");
      const [name, price] = select.value.split("-");
      addToCart(name, parseInt(price));
    }

    function addToCart(name, price) {
      cart.push({ name, price });
      total += price;
      renderCart();
    }

    function removeFromCart(index) {
      total -= cart[index].price;
      cart.splice(index, 1);
      renderCart();
    }

    function renderCart() {
      const cartDiv = document.getElementById("cart");
      cartDiv.innerHTML = "";

      cart.forEach((item, index) => {
        const div = document.createElement("div");
        div.classList.add("cart-item");
        div.innerHTML = `
          <h4>${item.name}</h4>
          <p>Price: R${item.price}</p>
          <button onclick="removeFromCart(${index})">Remove</button>
        `;
        cartDiv.appendChild(div);
      });

      document.getElementById("total").textContent = `Total: R${total}`;
    }
  </script>