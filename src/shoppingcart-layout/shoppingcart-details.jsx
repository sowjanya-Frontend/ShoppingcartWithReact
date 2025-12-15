import { useContext, useEffect, useState } from "react"
import axios from "axios";
import { SearchContext } from "./shoppingcart-index";

export function ShoppingDetails({onAddtoCartClick}){

    const [products, setProducts] = useState([{id:0, title:null, price:0,category:null, desciption:null, image:null, rating: {rate:0, count:0} }])

    const context = useContext(SearchContext);

    function Loadproducts(){
        if(context === "ALL") {
            axios.get(`https://fakestoreapi.com/products`)
            .then(response => {
                setProducts(response.data);
            })
        }
        else{
            axios.get(`https://fakestoreapi.com/products/category/${context}`)
            .then(response => {
                setProducts(response.data);
            })

        }
    }

    function handleAddtoCartClick(product){
        onAddtoCartClick(product);
    }

    useEffect(()=>{
        Loadproducts();
    },[context])

    return (
        <div className="container-fluid d-flex flex-wrap" style={{height:"500px", overflow:"auto"}}>
            {
                products.map((product, index) => 
                    <div className="card p-2 m-2" key={index} style={{width:"210px"}}>
                        <img src={product.image} className="card-img-top" height="110px" />
                        <div className="card-header" style={{height:"100px"}}>
                            {product.title}
                        </div>
                        <div className="card-body">
                            <dl>
                                <dt>Price</dt>
                                <dd>{product.price}</dd>
                                <dt>Rating</dt>
                                <dd>{product.rating.rate} <span className="bi bi-star-fill text-success"></span></dd>

                            </dl>
                        </div>
                        <div className="card-footer">
                            <button  onClick={()=> handleAddtoCartClick(product)} className="btn btn-warning w-100 bi bi-cart3">Add to Cart</button>
                        </div>
                    </div>
                )
            }
        </div>
    )
}