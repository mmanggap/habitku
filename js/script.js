const habitForm = document.getElementById("habitForm");
const habitName = document.getElementById("habitName");
const habitType = document.getElementById("habitType");
const habitDate = document.getElementById("habitDate");
const habitList = document.getElementById("habitList");

const goodCount = document.getElementById("goodCount");
const badCount = document.getElementById("badCount");

let goodTotal = 0;
let badTotal = 0;

habitForm.addEventListener("submit", function (event) {
    event.preventDefault();

    // Validasi form dan alert
    if (habitName.value === "" || 
        habitType.value === "" || 
        habitDate.value === "") {
        alert("Semua data harus diisi!");
        return;
    }

    // Create element
    const item = document.createElement("div");
    item.classList.add("habit-item");

    // Tampilkan data ke halaman
    item.innerHTML = `
        <p><strong>Nama:</strong> ${habitName.value}</p>
        <p><strong>Jenis:</strong> ${habitType.value}</p>
        <p><strong>Tanggal:</strong> ${habitDate.value}</p>
    `;

    // Tombol seleasi dan hapus
    const actionBox = document.createElement("div");
    actionBox.classList.add("action");

    const doneButton = document.createElement("button");
    doneButton.textContent = "Selesai";
    doneButton.classList.add("done-btn");

    const deleteButton = document.createElement("button");
    deleteButton.textContent = "Hapus";
    deleteButton.classList.add("delete-btn");

    doneButton.addEventListener("click", function () {
        item.classList.toggle("completed");
    });

    // Konfirmasi hapus
    deleteButton.addEventListener("click", function () {
        const sure = confirm("Yakin ingin menghapus kebiasaan ini?");
        if (sure) {
            item.remove();
        }
    });

    actionBox.appendChild(doneButton);
    actionBox.appendChild(deleteButton);
    item.appendChild(actionBox);
    habitList.appendChild(item);

    // Statistik sederhana
    if (habitType.value === "baik") {
        goodTotal++;
        goodCount.textContent = goodTotal;
    } else {
        badTotal++;
        badCount.textContent = badTotal;
    }

    alert("Kebiasaan berhasil ditambahkan!");

    habitForm.reset();
});