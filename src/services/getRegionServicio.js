import { regions } from "../../Public/data/info.js"

export function getRegion(id){
    console.log('---------------------------------------')
    console.log('Llamada a la funcion GET REGION')
    console.log('--------------------------------------')

    const promesa = new Promise((resolve,reject)=>{
        setTimeout(()=>{
            const region = regions.find(e => e.id ===id)?.region
            if(region){
                resolve(region)
            }else{
                reject(`No hay region para el id ${id}`)
            }
        },800)
    })
    return promesa 
}
