let nombre = document.getElementById("input")
let dpi = document.getElementById("input2")
let correo = document.getElementById("input3")
let arreglo = []

let b = document.getElementById("boton")

let caja = document.getElementById("caja")


b.addEventListener("click",magia)


function magia () {

    let inputnombre = nombre.value
    let inputdpi = dpi.value
    let inputcorreo = correo.value


    const objeto = {
        nombre:inputnombre,
        DPI:inputdpi,
        Correo:inputcorreo
    }

    arreglo.push(objeto)



    caja.innerHTML = caja.innerHTML +
    `<div>
    <p>${objeto.nombre}</p>
    <p>${objeto.DPI}</p>
    <p>${objeto.Correo}</p>
    </div>`

}