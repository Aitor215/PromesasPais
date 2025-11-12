import { countries } from "../../Public/data/info.js"

export function getCountry(id){
    console.log('---------------------------------------')
    console.log('Llamada a la funcion GET COUNTRY')
    console.log('--------------------------------------')

    const promesa= new Promise((resolve,reject)=>{
        setTimeout(()=>{
            const country=countries.find(e => e.id ===id)?.nombre
            
            if(country) {
                resolve(country)
            }else{
                reject(`Pais con id ${id} no existe`)
            }
        },800)
    })
    return promesa
}