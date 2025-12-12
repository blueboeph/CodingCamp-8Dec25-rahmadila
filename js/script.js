// NOTE 1: Ambil elemen-elemen HTML yang kita butuhkan
const todoInput = document.getElementById("todo-input");
const dateInput = document.getElementById("date-input");
const addButton = document.getElementById("add-btn");
const taskList = document.getElementById("tasklist");

// NOTE 2: Event ketika tombol ADD ditekan
addButton.addEventListener("click", function () {
    
    // Ambil nilai dari input text dan tanggal
    const task = todoInput.value.trim();
    const dueDate = dateInput.value;

    // NOTE 3: Cek apakah input kosong
    if (task === "") {
        alert("Task tidak boleh kosong!");
        return;
    }

    // NOTE 4: Buat baris baru di tabel
    const newRow = document.createElement("tr");

    newRow.innerHTML = `
    <td>${task}</td>
    <td>${dueDate || "-"}</td>
    <td>
        <button class="status-btn">Pending</button>
    </td>
`;
newRow.querySelector(".status-btn").addEventListener("click", function () {
    if (this.innerText === "Pending") {
        this.innerText = "Done";
        this.style.background = "#2fa36b";
    } else {
        this.innerText = "Pending";
        this.style.background = "";
    }
});

    // Masukkan baris ke tabel
    taskList.appendChild(newRow);

    // NOTE 5: Hapus tulisan 'No tasks found' jika masih ada
    const emptyRow = document.querySelector(".empty-row");
    if (emptyRow) emptyRow.remove();

    // NOTE 6: Kosongkan input setelah menambah
    todoInput.value = "";
    dateInput.value = "";
});

    // Untuk munculin pilihan filter button
    const filterBtn = document.getElementById("filter-btn");

filterBtn.addEventListener("click", function(){

    const keyword = prompt("Masukkan kata untuk filter:");

    if (!keyword) return;

    const rows = taskList.querySelectorAll("tr");

    rows.forEach(row => {
        const taskText = row.children[0]?.innerText.toLowerCase();

        if (taskText && !taskText.includes(keyword.toLowerCase())) {
            row.style.display = "none";
        } else {
            row.style.display = "";
        }
    });
});
// NOTE: Tombol DELETE ALL
const deleteAllBtn = document.getElementById("delete-all-btn");

deleteAllBtn.addEventListener("click", function () {
    // Hapus semua task
    taskList.innerHTML = `
        <tr class="empty-row">
            <td colspan="4">No tasks Found</td>
        </tr>
    `;
});