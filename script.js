let total = 0;
let completadas = 0;

const tareaInput = document.getElementById("tareaInput");
const categoria = document.getElementById("categoria");
const otraCategoria = document.getElementById("otraCategoria");
const listaTareas = document.getElementById("listaTareas");
const error = document.getElementById("error");

console.log("Aplicación iniciada");

categoria.addEventListener("change", function () {
    if (categoria.value === "otra") {
        otraCategoria.style.display = "block";
    } else {
        otraCategoria.style.display = "none";
    }
});

document.getElementById("agregarBtn").addEventListener("click", agregarTarea);

function agregarTarea() {
    let texto = tareaInput.value.trim();

    if (texto === "") {
        error.textContent = "Debes escribir una tarea";
        console.log("Error: campo vacío");
        return;
    }

    error.textContent = "";

    let categoriaTexto = categoria.value;

    if (categoriaTexto === "otra") {
        categoriaTexto = otraCategoria.value;
    }

    let li = document.createElement("li");

    li.innerHTML = `
        ${categoriaTexto} - ${texto}
        <div class="botones">
            <button onclick="marcarHecha(this)">Hecha</button>
            <button onclick="marcarUrgente(this)">Urgente</button>
            <button onclick="eliminarTarea(this)">Eliminar</button>
        </div>
    `;

    listaTareas.appendChild(li);

    total++;
    actualizarContador();

    console.log("Tarea agregada");
}

function marcarHecha(btn) {
    let tarea = btn.parentElement.parentElement;

    if (!tarea.classList.contains("hecha")) {
        tarea.classList.add("hecha");
        completadas++;
    }

    actualizarContador();

    console.log("Tarea completada");
}

function marcarUrgente(btn) {
    let tarea = btn.parentElement.parentElement;
    tarea.classList.toggle("urgente");

    console.log("Tarea marcada urgente");
}

function eliminarTarea(btn) {
    let confirmar = confirm("¿Deseas eliminar esta tarea?");

    if (confirmar) {
        let tarea = btn.parentElement.parentElement;

        if (tarea.classList.contains("hecha")) {
            completadas--;
        }

        tarea.remove();
        total--;

        actualizarContador();

        console.log("Tarea eliminada");
    }
}

function actualizarContador() {
    document.getElementById("total").textContent = total;
    document.getElementById("completadas").textContent = completadas;
}

function limpiarCompletadas() {
    let hechas = document.querySelectorAll(".hecha");

    if (hechas.length === 0) {
        return;
    }

    let confirmar = confirm(`Se eliminarán ${hechas.length} tareas`);

    if (confirmar) {
        hechas.forEach(tarea => tarea.remove());

        total -= hechas.length;
        completadas = 0;

        actualizarContador();
    }
}