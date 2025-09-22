function llenarTabla(data){
    let html = '';
    data.forEach(row => {
        html += `
        <tr>
            <td>${row.name}</td>
            <td>${row.species}</td>
            <td>${row.status}</td>
            <td>
            <button class="btn btn-warning btnVer" data-id="${row.id}"><i class="fa-solid fa-eye"></i></button>
            </td>
        </tr>
        `;
    });
    document.getElementById('datos').innerHTML = html;
}

// se cargan los datos al iniciar
document.addEventListener('DOMContentLoaded', function(){
    fetch("https://rickandmortyapi.com/api/character")
    .then(response => response.json())
    .then(data => {
        data = data.results; 
        llenarTabla(data)
    })
});


$(document).on("click", ".btnVer", function(){
    let id = $(this).attr("data-id");
    fetch(`https://rickandmortyapi.com/api/character/${id}`)
    .then(response => response.json())
    .then(personaje => {

        // modal datos del personaje
        document.getElementById("personajeImagen").src = personaje.image;
        document.getElementById("personajeNombre").innerText = personaje.name;
        document.getElementById("personajeEspecie").innerText = personaje.species;
        document.getElementById("personajeEstado").innerText = personaje.status;
        document.getElementById("personajeOrigen").innerText = personaje.origin.name;
        document.getElementById("personajeUbicacion").innerText = personaje.location.name;
        document.getElementById("personajeTipo").innerText = personaje.type ? personaje.type : "No Tiene";

        let modal = new bootstrap.Modal(document.getElementById('modalpersonaje'));
        modal.show();
    })
});