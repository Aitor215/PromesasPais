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
function getEntireInfo(id) {
    let countries = ""
    getCountry(id)
        .then((country) => {
            console.log(country, 'country')
            countries = country
            return getRegion(id)
        })
        .then((region) => {
            console.log(region, 'region')
            salida.textContent =  `El país buscado: ${countries} con la región ${region}`
        })
        .catch((error) => {
            console.log("PROMISE REJECT, PASO POR EL CATCH")
            console.error(error)
            salida.textContent =  error
        })
}
btn.addEventListener("click",()=>{
    console.log('---------------------------------------')
    console.log('Llamada a la funcion ADD EVENT LISTENER')
    console.log('--------------------------------------')
    try {
        const id =getIdFromButton()
        getEntireInfo(id)
    } catch (error) {
        salida.textContent = error.messsage
    }
})