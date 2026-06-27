const API = "http://localhost:8080/api/ponentes";

const form = document.getElementById("formPonente");
const tabla = document.getElementById("tablaPonentes");

document.addEventListener("DOMContentLoaded", cargarPonentes);


function cargarPonentes() {

    fetch(API)
        .then(res => res.json())
        .then(data => {

            tabla.innerHTML = "";

            data.forEach(p => {

                tabla.innerHTML += `
                    <tr>
                        <td>${p.id}</td>
                        <td>${p.nombre}</td>
                        <td>${p.especialidad}</td>
                        <td>${p.email}</td>
                        <td>${p.aniosExperiencia}</td>

                        <td>

                            <button class="btn btn-warning btn-sm"
                            onclick="editar(${p.id},
                            '${p.nombre}',
                            '${p.especialidad}',
                            '${p.email}',
                            ${p.aniosExperiencia})">

                            Editar

                            </button>

                            <button class="btn btn-danger btn-sm"
                            onclick="eliminar(${p.id})">

                            Eliminar

                            </button>

                        </td>

                    </tr>
                `;

            });

        });

}



form.addEventListener("submit", function (e) {

    e.preventDefault();

    const id = document.getElementById("idPonente").value;

    const ponente = {

        nombre: document.getElementById("nombre").value,
        especialidad: document.getElementById("especialidad").value,
        email: document.getElementById("email").value,
        aniosExperiencia: document.getElementById("aniosExperiencia").value

    };

    if (id == "") {

        fetch(API, {

            method: "POST",

            headers: {

                "Content-Type": "application/json"

            },

            body: JSON.stringify(ponente)

        })

        .then(() => {

            form.reset();

            cargarPonentes();

        });

    } else {

        fetch(API + "/" + id, {

            method: "PUT",

            headers: {

                "Content-Type": "application/json"

            },

            body: JSON.stringify(ponente)

        })

        .then(() => {

            form.reset();

            document.getElementById("idPonente").value = "";

            cargarPonentes();

        });

    }

});


function eliminar(id){

    if(confirm("¿Eliminar ponente?")){

        fetch(API+"/"+id,{

            method:"DELETE"

        })

        .then(()=>cargarPonentes());

    }

}

function editar(id,nombre,especialidad,email,anios){

    document.getElementById("idPonente").value=id;

    document.getElementById("nombre").value=nombre;

    document.getElementById("especialidad").value=especialidad;

    document.getElementById("email").value=email;

    document.getElementById("aniosExperiencia").value=anios;

}