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

async function findCountry(id){
        console.log('---------------------------------------')
        console.log('Llamada a la funcion FIND COUNTRY')
        console.log('--------------------------------------')
        try {
            const country = await getCountry(id)
            const region= await getRegion(id)
            console.log(country, 'country')
            console.log(region,'region')
            salida.textContent= `El pais buscado es:  ${country} con la region : ${region}`
    } catch (error) {
            console.log(error, 'ERROR')
            salida.textContent=error
    }
}
btn.addEventListener("click",()=>{
    console.log('---------------------------------------')
    console.log('Llamada a la funcion ADD EVENT LISTENER')
    console.log('--------------------------------------')
    try {
        const id =getIdFromButton()
        findCountry(id)
    } catch (error) {
        salida.textContent = error.messsage
    }
})