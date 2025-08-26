import { useState } from 'react';
import { FaFolder, FaTag, FaPlus, FaMinus } from 'react-icons/fa';

import './Product.css'

function Product(props){
    
    const [showFullDescription, setShowFullDescription] = useState(false);
    let productType = props.product;

    let description = productType.description;
    if(!showFullDescription){
        description = description.substring(0, 90) + '...';
    }

    // Price and quantity handling
    let originalPrice = productType.price;
    const [quantity, setQuantity] = useState(1);
    const price = originalPrice * quantity;

    // Increase quantity
    const increaseQuantity = () => {
        setQuantity((prev) => prev + 1);
    }

    // Decrease quantity
    const decreaseQuantity = () => {
        setQuantity((prev) => prev > 1 ? prev - 1 : 1);
    }

    // Handle manual input
    const handleQuantityChange = (e) => {
        let val = parseInt(e.target.value, 10);
        if (isNaN(val) || val < 1) val = 1;
        setQuantity(val);
    }

    return(
        <>
            <div className="col-md-3 single-product-wrap">
                <div className="card shadow p-3 mb-5 bg-body rounded">
                    <div className='preview-wrap'>
                        <img src={productType.image} className="card-img-top" alt={productType.title}/>
                    </div>
                    <div className="card-body">
                        <h5 className="card-title">{productType.title}</h5>
                        <p><FaFolder/> {productType.category}</p>
                        <p className="card-text mb-1">
                            {description}
                        </p>
                        <p className='mb-0 text-end'>
                            <button className="btn show-more-btn" onClick={() => setShowFullDescription((prevState) => !prevState)}>
                                {showFullDescription ? 'Less' : 'More'}
                            </button>
                        </p>

                        <p className='price-wrap mt-3 mb-2'>
                            <FaTag /> &nbsp;
                            $ 
                            <span className='price'>{price}</span>
                        </p>

                        <div className="row text-center mt-4 align-items-center">
                            <div className="col-md-4">
                                <button className='btn btn-primary' onClick={decreaseQuantity}><FaMinus/></button>
                            </div>
                            <div className="col-md-4">
                                <input 
                                    type="number" 
                                    min="1" 
                                    value={quantity} 
                                    onChange={handleQuantityChange} 
                                    className="form-control text-center"
                                    style={{width: '60px', display: 'inline-block'}}
                                />
                            </div>
                            <div className="col-md-4">
                                <button className='btn btn-primary' onClick={increaseQuantity}><FaPlus/></button>
                            </div>
                        </div>

                        <div className="row text-center mt-4 align-items-center">
                            <button className='btn btn-success w-100' onClick={() => props.onAddToCart(productType, quantity)}>
                                Add to Cart
                                <FaPlus style={{marginLeft: '8px'}}/>
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Product;