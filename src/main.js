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
function findCountryInfo(id){
    console.log('---------------------------------------')
    console.log('Llamada a la funcion GET PAIS')
    console.log('--------------------------------------')
    Promise.all([getCountry(id),getRegion(id)])
        .then(([country, region])=>{
            console.log('PROMISE RESOLVE, PASO POR EL THEN')
            console.log(country,'country')
            console.log(region,'region')

            const p = document.createElement('p')
            p.textContent = `El país buscado es ${country} con la región: ${region}`
            salida.replaceChildren(p)
        })
        .catch((err)=>{
            console.log('PROMISE REJECT, PASO POR EL CATCH')
            console.log(err,'err')
            salida.textContent=err
        })
}
btn.addEventListener("click",()=>{
    console.log('---------------------------------------')
    console.log('Llamada a la funcion ADD EVENT LISTENER')
    console.log('--------------------------------------')
    try {
        const id =getIdFromButton()
        findCountryInfo(id)
    } catch (error) {
        salida.textContent = error.messsage
    }
})