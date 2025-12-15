import { createContext, useEffect, useState } from "react";
import { ShoppingDetails } from "./shoppingcart-details";
import { ShoppingFilter } from "./shoppingcart-fileter";


export let SearchContext = createContext(null);

export function ShoppingIndex(){

    const [category, setCategory] = useState("ALL");

    const [categoryName, setCategoryName] = useState("");

    const [cartItems, setCartItems] = useState([]);

    const [cartCount, setCartCount] = useState(0);

    function handleCategoryChange(e) {
        setCategoryName(e.target.value);
    }
    function handleOnSearchClick(){
        setCategory(categoryName);
    }
    function onAddClick(product){
        setCartItems(prev => [...prev, product]);
        setCartCount(prev => prev+1);
    }

    useEffect(() => {

    },[])
    return (
        <div className="container-fluid">

            <header className="p-3 mt-2 d-flex align-items-center justify-content-between bg-light">
                <div className="fw-bold fs-4"><span className="bi bi-bag-fill text-warning"></span>Shopping</div>
                <div>
                    <div className="input-group">
                        <input onChange={handleCategoryChange} placeholder="Search for eg: jewelery, electronics etc.." title="eg: jewelery, electronics etc.." type="text" className="form-control" />
                        <button onClick={handleOnSearchClick} className="btn btn-warning bi bi-search"></button>
                    </div>
                </div>
                <div>
                    <button data-bs-target="#cart" data-bs-toggle="offcanvas" className="btn btn-warning bi bi-cart position-relative">                        
                        <span className="badge rounded badge-rounded bg-danger text-white position-absolute">{cartCount}</span>
                    </button>
                    <div className="offcanvas offcanvas-end" id="cart">
                        <div className="offcanvas-header">
                            <h4>Your cart items</h4>
                            <button className="btn btn-close" data-bs-dismiss="offcanvas"></button>
                        </div>
                        <div className="offcanvas-body">
                            <table className="table table-hover">
                                <thead>
                                    <tr>
                                        <th>Title</th>
                                        <th>Preview</th>
                                        <th>Price</th>
                                    </tr>                                    
                                </thead>
                                <tbody>
                                    {
                                      cartItems.map(item => 
                                        <tr key={item.id}>
                                            <td>{item.title}</td>
                                            <td><img src={item.image} width="50" height="50" /></td>
                                            <td>{item.price}</td>
                                        </tr>

                                        )
                                    }
                                </tbody>
                            </table>
                        </div>

                    </div>
                </div>
            </header>
            <section className="mt-3 row">
                <div className="col-2 shadow bg-light">
                    <ShoppingFilter />
                </div>
                <div className="col-10">
                    <SearchContext value={category}>
                        <ShoppingDetails onAddtoCartClick={onAddClick} category="ALL"/>
                    </SearchContext>
                </div>

            </section>

        </div>
    )
}