let buku = [
  {nama:"AI Mastery", kategori:"ai", gambar:"Image (1).png"},
  {nama:"Cyber Security", kategori:"cyber", gambar:"Image (2).png"},
  {nama:"JavaScript Pro", kategori:"programming", gambar:"Image (3).png"}
];

function tampilkanBuku(filter="all"){
  const list = document.getElementById("product-list");
  list.innerHTML = "";

  buku
  .filter(b => filter==="all" || b.kategori===filter)
  .forEach(b => {
    list.innerHTML += `
      <div class="card">
        <img src="${b.gambar}" alt="${b.nama}">
        <h3>${b.nama}</h3>
        <p>${b.kategori}</p>
      </div>
    `;
  });
}

tampilkanBuku();