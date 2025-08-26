import styles from './Basket.module.css'

function Basket({cartItems}) {
    return (
        <>
            <h4 className={styles.basketHeadline}>Your Basket</h4>
            {
                cartItems.length === 0 ? 'Your basket is empty! Add something' :
                cartItems.map(cartItem => {
                    return(
                        <div className='col-md-12'>
                            <img src={cartItem.product.image} alt="" className='img-fluid'/>
                            <h5 className={styles.baskeItemText}>{cartItem.product.title} {cartItem.quantity}x</h5>
                        </div>
                    )
                })
            }
        </>
    )
}

export default Basket