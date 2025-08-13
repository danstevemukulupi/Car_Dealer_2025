// Retrieve initial state from localStorage
const getInitialCart = () => {
    const storedCart = localStorage.getItem("cart"); // ✅ fixed method name
    return storedCart ? JSON.parse(storedCart) : [];
};

const handleCart = (state = getInitialCart(), action) => {
    const car = action.payload;
    let updatedCart;

    switch (action.type) {
        case "ADDCAR":
            // check if car already in cart
            const exist = state.find((x) => x.id === car.id);
            if (exist) {
                // Increase the quantity of Cars
                updatedCart = state.map((x) => 
                    x.id === car.id ? { ...x, qty: x.qty + 1 } : x
                );
            } else {
                updatedCart = [...state, { ...car, qty: 1 }];
            }
            // update localStorage
            localStorage.setItem("cart", JSON.stringify(updatedCart)); // ✅ fixed
            return updatedCart;

        case "DELECAR":
            const exist2 = state.find((x) => x.id === car.id);
            if (exist2.qty === 1) {
                updatedCart = state.filter((x) => x.id !== exist2.id);
            } else {
                updatedCart = state.map((x) => 
                    x.id === car.id ? { ...x, qty: x.qty - 1 } : x
                );
            }
            // Update localStorage
            localStorage.setItem("cart", JSON.stringify(updatedCart)); // ✅ fixed
            return updatedCart;

        default:
            return state;
    }
};

export default handleCart;
