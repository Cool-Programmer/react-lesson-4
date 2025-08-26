import Product from "../Product/Product";

function Products(props){
    return(
        <>
            <div className="container">
                <div className="row">
                    {props.products.map((product) => (
                        <Product key={product.id} product={product} onAddToCart={props.onAddToCart} />
                    ))}
                </div>
            </div>
        </>
    )
}

export default Products;