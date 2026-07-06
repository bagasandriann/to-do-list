const name = prompt("Nama:");
const position = prompt("Jabatan:");

if (name === "" || position === "") {
  alert("Nama dan jabatan harus diisi!");
} else {
  document.getElementById("name").textContent = name;
  document.getElementById("position").textContent = position;
}
