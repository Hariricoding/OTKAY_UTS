// Mengambil data dari LocalStorage
export const getStorage = (key) => JSON.parse(localStorage.getItem(key)) || [];

// Menyimpan data ke LocalStorage
export const setStorage = (key, data) =>
  localStorage.setItem(key, JSON.stringify(data));

// Cek apakah user sudah login
export const checkAuth = () => {
  const user = JSON.parse(localStorage.getItem("currentUser"));
  if (
    !user &&
    !window.location.pathname.includes("login.html") &&
    !window.location.pathname.includes("register.html")
  ) {
    // Jika belum login dan bukan di page login/regis, lempar ke login
    window.location.href = "pages/login.html";
  }
  return user;
};
