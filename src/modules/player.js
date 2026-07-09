export function createPlayer(){
    return{
        username:"steve",
        health:10,
        meal:10,
        inventory:[]
    }
}

export function addToInventory(invtr,item){
    if(invtr.length >= 30){
        return "zanadto bagato elementiw u inventori"
    }
return invtr.push(item)

}

export function minusFood(count){
    setInterval(()=>{
        count -=1
    },600)
}
c

