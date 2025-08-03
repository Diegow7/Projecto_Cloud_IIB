const API = "http://localhost:3000/api/mascotas"; // Cambiar si subes a producción

const contenedor = document.getElementById("contenedorMascotas");
const form = document.getElementById("formMascota");
const imagenInput = document.getElementById("imagen");
const previewImagen = document.getElementById("previewImagen");

let editandoId = null;
let mascotas = [];

form.onsubmit = async (e) => {
  e.preventDefault();

  const formData = new FormData(form);
  const objeto = Object.fromEntries(formData.entries());

  const archivo = imagenInput.files[0];

  if (archivo) {
    const base64 = await convertirABase64(archivo);
    objeto.imagen_base64 = base64;
  } else if (editandoId) {
    const mascota = mascotas.find(m => m.id === editandoId);
    objeto.imagen_base64 = mascota?.imagen_base64 || "";
  }

  if (editandoId) {
    await fetch(`${API}/${editandoId}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(objeto),
    });
    editandoId = null;
  } else {
    await fetch(API, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(objeto),
    });
  }

  form.reset();
  imagenInput.value = null;
  previewImagen.src = ""; // Limpia vista previa
  cargarMascotas();
};

async function convertirABase64(file) {
  return new Promise((resolve, reject) => {
    const lector = new FileReader();
    lector.onload = () => resolve(lector.result.split(",")[1]);
    lector.onerror = error => reject(error);
    lector.readAsDataURL(file);
  });
}

async function cargarMascotas() {
  const res = await fetch(API);
  mascotas = await res.json();
  contenedor.innerHTML = "";

  mascotas.forEach(m => {
    const div = document.createElement("div");
    div.className = "mascota";
    div.innerHTML = `
      <h3>${m.nombre} (${m.edad} años)</h3>
      <p>Raza: ${m.raza} | Tamaño: ${m.tamano}</p>
      <p>Vacunas: ${m.vacunas} (${m.cantidad_vacunas})</p>
      ${m.imagen_base64 ? `<img src="data:image/jpeg;base64,${m.imagen_base64}">` : ""}
      <button onclick="eliminar('${m.id}')">Eliminar</button>
      <button onclick='editar(${JSON.stringify(m)})'>Editar</button>
    `;
    contenedor.appendChild(div);
  });
}

async function eliminar(id) {
  await fetch(`${API}/${id}`, { method: "DELETE" });
  cargarMascotas();
}

function editar(mascota) {
  editandoId = mascota.id;
  Object.entries(mascota).forEach(([k, v]) => {
    if (form[k]) form[k].value = v;
  });

  imagenInput.value = null;
  previewImagen.src = mascota.imagen_base64
    ? `data:image/jpeg;base64,${mascota.imagen_base64}`
    : "";
}

cargarMascotas();