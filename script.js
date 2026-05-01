import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js";
import { getFirestore, collection, addDoc, getDocs, deleteDoc, doc } 
from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";


/* CONFIG */
const firebaseConfig = {
  apiKey: "AIzaSyAxokUMY59Rqh1914XMPIuCItYPbP4PENo",
  authDomain: "web-tugas-rifki.firebaseapp.com",
  projectId: "web-tugas-rifki",
  storageBucket: "web-tugas-rifki.firebasestorage.app"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

/* SIDEBAR */
function toggleSidebar(){
  const s = document.getElementById("sidebar");
  const o = document.getElementById("overlay");

  if(s && o){
    s.classList.toggle("active");
    o.classList.toggle("active");
  }
}
window.toggleSidebar = toggleSidebar;

/* TAMBAH TUGAS */
async function tambahTugas(){
  const judul = document.getElementById("judul").value;
  const matkul = document.getElementById("matkul").value;
  const deadline = document.getElementById("deadline").value;
  const linkDrive = document.getElementById("linkDrive").value;

  if(!judul || !matkul || !deadline || !linkDrive){
    alert("Isi semua!");
    return;
  }

  await addDoc(collection(db, "tugas"), {
    nama: "Muhammad Naufal Rifqi",
    nim: "2403010201",
    kelas: "H",
    judul,
    matkul,
    deadline,
    fileUrl: linkDrive
  });

  alert("Tugas berhasil dikirim!");
  loadTugas();
}
window.tambahTugas = tambahTugas;

/* LOAD DATA */
async function loadTugas(){
  const container = document.getElementById("listTugas");
  if(!container) return;

  container.innerHTML = "";

  const querySnapshot = await getDocs(collection(db, "tugas"));

  querySnapshot.forEach((docSnap)=>{
  const t = docSnap.data();
  const id = docSnap.id;

  container.innerHTML += `
    <div class="task">
      <b>${t.judul}</b><br>
      ${t.matkul}<br>
      ${t.nama} (${t.nim})<br>
      Deadline: ${t.deadline}<br>

      <a href="${t.fileUrl}" target="_blank">Lihat File</a><br><br>

      <button onclick="hapusTugas('${id}')">Hapus</button>
    </div>
  `;
});
async function hapusTugas(id){
  if(!confirm("Yakin mau hapus tugas ini?")) return;

  await deleteDoc(doc(db, "tugas", id));

  alert("Tugas dihapus!");
  loadTugas();
}

window.hapusTugas = hapusTugas;


}

document.addEventListener("DOMContentLoaded", loadTugas);