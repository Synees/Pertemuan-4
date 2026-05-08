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

    const listbaru = document.createElement("li");
    const span = document.createElement("span");
    span.innerHTML = inputValue.value + " - " + dateTask.value;

    const btnHapus = document.createElement("button");
    btnHapus.innerHTML = "Hapus";
    btnHapus.addEventListener("click", function (){
        daftarTugas.removeChild(listbaru);
    });
    
    listbaru.appendChild(span);
    listbaru.appendChild(btnHapus);
    
    daftarTugas.appendChild(listbaru);

    inputValue.value = "";
    dateTask.value = "";

});