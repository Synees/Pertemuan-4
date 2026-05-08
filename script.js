const inputValue = document.getElementById("inputTask");
const btnTambah = document.getElementById("btnTambahToDo");
const daftarTugas = document.getElementById("listTugas");
const dateTask = document.getElementById("dateTask");

btnTambah.addEventListener("click", function (){

    if(inputValue.value === ""){
        alert("Task tidak boleh kosong");
        return;
    }

    if(dateTask.value === ""){
        alert("Tanggal tidak boleh kosong");
        return;
    }

    // Membuat elemen baru untuk tugas
    const listbaru = document.createElement("li");
    const span = document.createElement("span");
    span.innerHTML = inputValue.value + " - " + dateTask.value;

    // Tambahkan tombol hapus
    const btnHapus = document.createElement("button");
    btnHapus.innerHTML = "Hapus";
    btnHapus.addEventListener("click", function (){
        daftarTugas.removeChild(listbaru);
    });

    // Tambahkan tombol edit
    const btnEdit = document.createElement("button");
    btnEdit.innerHTML = "Edit task";
    btnEdit.addEventListener("click",function (){
        let hasilEdit = prompt("Edit task anda", span.innerHTML);

        if (hasilEdit !== null && hasilEdit !== "" )
        {
            span.innerHTML = hasilEdit;
        }

    });

    const btnStatus = document.createElement("button");
    btnStatus.innerHTML = "Progress";

    

    btnStatus.addEventListener("click", function (){
        if (btnStatus.innerHTML === "Progress"){
            btnStatus.innerHTML = "Done";
            span.style.textDecoration = "line-through";
        } else {
            btnStatus.innerHTML = "Progress";
            span.style.textDecoration = "none";
        }});


    listbaru.appendChild(span);
    listbaru.appendChild(btnStatus);
    listbaru.appendChild(btnEdit);
    listbaru.appendChild(btnHapus);

    daftarTugas.appendChild(listbaru);

    inputValue.value = "";
    dateTask.value = "";

});