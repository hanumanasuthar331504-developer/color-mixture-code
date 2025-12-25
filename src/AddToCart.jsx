import { useSelector } from "react-redux";

const AddToCard = () => {
    const cartSelector = useSelector((state) => state.cartState.items)
    console.log(cartSelector.length);
    


    return (
        <div className="cart">  
            <svg viewBox="0 0 24 24" className="cart-icon">
                <path d="M7 4h-2l-1 2h2l3.6 7.59-1.35 2.44c-.16.28-.25.61-.25.97a2 2 0 1 0 2 2h8a2 2 0 1 0 2-2H9.42c-.14 0-.25-.11-.25-.25l.03-.12.9-1.63h7.45a2 2 0 0 0 1.8-1.1l3.24-6.48H6.21z" />
            </svg>
            <span className="cart-count">{cartSelector.length?cartSelector.length:0}</span>
        </div>
    )
}
export default AddToCard;