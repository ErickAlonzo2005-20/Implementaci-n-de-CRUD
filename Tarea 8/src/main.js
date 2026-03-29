import "./style.css";
import { createClient } from "@supabase/supabase-js";

const supabaseURL = import.meta.env.VITE_SUPABASE_URL;
const supabaseKey = import.meta.env.VITE_SUPABASE_KEY;

const supabase = createClient(supabaseURL, supabaseKey);


const btnMostrar = document.querySelector("#btnMostrar");
const tbody = document.querySelector("#tablaDatos");
const form = document.getElementById("formEstudiante");
const btnActualizar = document.getElementById("btnActualizar");
const btnGuardar = document.querySelector(".form__btn");

let idEditar = null;

async function cargarDatos() {
  const { data, error } = await supabase
    .from("ESTUDIANTE")
    .select("*")
    .order("id", { ascending: true });

  tbody.innerHTML = "";

  if (error) {
    console.error(error);
    return;
  }

  data.forEach((student) => {
    tbody.innerHTML += `
      <tr>
        <td>${student.id}</td>
        <td>${student.Nombre}</td>
        <td>${student.Apellido}</td>
        <td>${student.Telefono}</td>
        <td>${student.Carrera}</td>
        <td>
          <button onclick="editar(${student.id}, '${student.Nombre}', '${student.Apellido}', '${student.Telefono}', '${student.Carrera}')">Editar</button>
          <button onclick="eliminar(${student.id})">Eliminar</button>
        </td>
      </tr>
    `;
  });
}

btnMostrar.addEventListener("click", cargarDatos);


form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const nombre = document.getElementById("nombre").value;
  const apellido = document.getElementById("apellido").value;
  const telefono = document.getElementById("telefono").value;
  const carrera = document.getElementById("carrera").value;

  const { error } = await supabase.from("ESTUDIANTE").insert([
    {
      Nombre: nombre,
      Apellido: apellido,
      Telefono: telefono,
      Carrera: carrera,
    },
  ]);

  if (error) {
    console.error(error);
    return;
  }

  form.reset();
  cargarDatos();
});


window.editar = (id, nombre, apellido, telefono, carrera) => {
  document.getElementById("nombre").value = nombre;
  document.getElementById("apellido").value = apellido;
  document.getElementById("telefono").value = telefono;
  document.getElementById("carrera").value = carrera;

  idEditar = id;

  btnGuardar.style.display = "none";
  btnActualizar.style.display = "inline";
};




btnActualizar.addEventListener("click", async () => {
  const nombre = document.getElementById("nombre").value;
  const apellido = document.getElementById("apellido").value;
  const telefono = document.getElementById("telefono").value;
  const carrera = document.getElementById("carrera").value;

  const { error } = await supabase
    .from("ESTUDIANTE")
    .update({
      Nombre: nombre,
      Apellido: apellido,
      Telefono: telefono,
      Carrera: carrera,
    })
    .eq("id", idEditar);

  if (error) {
    console.error(error);
    return;
  }

  form.reset();

  btnGuardar.style.display = "inline";
  btnActualizar.style.display = "none";

  cargarDatos();
});



window.eliminar = async (id) => {
  if (confirm("¿Seguro que deseas eliminar este estudiante?")) {
    const { error } = await supabase
      .from("ESTUDIANTE")
      .delete()
      .eq("id", id);

    if (error) {
      console.error(error);
      return;
    }

    cargarDatos();
  }
};