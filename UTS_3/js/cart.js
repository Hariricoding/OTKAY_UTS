import { getStorage, setStorage } from "./utils.js";

// Menempelkan fungsi ke window agar bisa diakses oleh tombol di HTML
window.addToCart = async (productId) => {
  // Memastikan storage bisa diakses
  try {
    const user = JSON.parse(localStorage.getItem("currentUser"));
    if (!user) {
      alert("Silakan login terlebih dahulu untuk belanja!");
      window.location.href = "pages/login.html";
      return;
    }

    // Ambil data produk
    const response = await fetch("./data/products.json");
    const products = await response.json();
    const product = products.find((p) => p.id === productId);

    let cart = getStorage("cart");
    const existingItem = cart.find((item) => item.id === productId);

    if (existingItem) {
      existingItem.quantity += 1;
    } else {
      cart.push({ ...product, quantity: 1 });
    }

    setStorage("cart", cart);
    updateCartBadge();
    alert(`${product.name} berhasil ditambahkan!`);
  } catch (error) {
    console.error("Error Keranjang:", error);
    alert(
      "Gagal mengakses database lokal. Pastikan izin storage di browser aktif.",
    );
  }
};

export const updateCartBadge = () => {
  const cart = getStorage("cart");
  const badge = document.getElementById("cart-count");
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  if (badge) {
    badge.innerText = totalItems;
    totalItems > 0
      ? badge.classList.remove("hidden")
      : badge.classList.add("hidden");
  }
};
