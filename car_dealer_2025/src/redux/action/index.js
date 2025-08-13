// Add Car to Cart
export const addCart = (car) =>{
    return {
        type:"ADDCAR",
        payload:car
    }
}

// Delete Car from Cart
export const delCart = (car) =>{
    return {
        type:"DELECAR",
        payload:car
    }
}