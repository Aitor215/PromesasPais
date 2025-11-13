import { getCountry } from "./services/getPaisService.js"
import { getRegion } from "./services/getRegionServicio.js"

const btn = document.getElementById("countryNumber")
const salida= document.getElementById("countries")

function getIdFromButton(){
    console.log('---------------------------------------')
    console.log('Llamada a la funcion GE ID FROM BUTTON')
    console.log('--------------------------------------')

    const input = prompt("Introduce un numero de Pais (1-3)")
    const id = Number(input)
    if(Number.isNaN(id)){
        alert("No has introducido un numero")
        return
    }
    return id
}

btn.addEventListener("click",()=>{
    console.log('---------------------------------------')
    console.log('Llamada a la funcion ADD EVENT LISTENER')
    console.log('--------------------------------------')
    try {
        const id =getIdFromButton()
        findPais(id)
    } catch (error) {
        salida.textContent = error.messsage
    }
})