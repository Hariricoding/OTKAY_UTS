import { getStorage, setStorage } from "./utils.js";

// Fungsi Register [Fitur Wajib 1]
export const register = (name, email, password) => {
  const users = getStorage("users");

  // Validasi: Email unik [cite: 31]
  if (users.find((u) => u.email === email)) {
    alert("Email sudah terdaftar!");
    return false;
  }

  // Validasi: Password min 6 karakter [cite: 32]
  if (password.length < 6) {
    alert("Password minimal 6 karakter!");
    return false;
  }

  const newUser = { id: Date.now(), name, email, password };
  users.push(newUser);

  // Simpan ke LocalStorage
  setStorage("users", users);
  alert("Registrasi Berhasil! Silakan Login.");
  window.location.href = "login.html";
};

// Fungsi Login [Fitur Wajib 1]
export const login = (email, password) => {
  const users = getStorage("users");
  const user = users.find((u) => u.email === email && u.password === password);

  if (user) {
    // Simpan session login [cite: 82]
    localStorage.setItem("currentUser", JSON.stringify(user));
    alert("Selamat datang, " + user.name);
    window.location.href = "../index.html";
  } else {
    alert("Email atau Password salah!");
  }
};
