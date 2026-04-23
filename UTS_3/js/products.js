// Fungsi untuk mengambil data dari file JSON
export const fetchProducts = async () => {
  try {
    const response = await fetch("./data/products.json");
    if (!response.ok) throw new Error("Gagal mengambil data produk");
    return await response.json();
  } catch (error) {
    console.error("Error:", error);
    return [];
  }
};

// Fungsi untuk membuat elemen kartu produk (HTML)
export const renderProducts = (products) => {
  const productList = document.getElementById("product-list");
  productList.innerHTML = ""; // Bersihkan loading text

  products.forEach((product) => {
    const card = `
            <div class="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition">
                <img src="${product.image}" alt="${product.name}" class="w-full h-48 object-cover">
                <div class="p-4">
                    <span class="text-xs font-semibold text-blue-500 uppercase">${product.category}</span>
                    <h3 class="text-lg font-bold mt-1">${product.name}</h3>
                    <p class="text-gray-600 text-sm mt-2 line-clamp-2">${product.description}</p>
                    <div class="mt-4 flex justify-between items-center">
                        <span class="text-blue-600 font-bold text-lg">Rp ${product.price.toLocaleString("id-ID")}</span>
                        <button onclick="addToCart(${product.id})" class="bg-blue-600 text-white p-2 rounded-full hover:bg-blue-700">
                             <i data-lucide="shopping-cart" class="w-5 h-5"></i>
                        </button>
                    </div>
                </div>
            </div>
        `;
    productList.innerHTML += card;
  });

  // Render ulang icon Lucide setelah konten ditambahkan
  lucide.createIcons();
};
