import React from "react";

const ProductCard = ({src,title,category,definition,price,value}) => {
    return(
        <>
            <div className="product-item">
                <img src={src} className="product-image"/>
                <h1 className="product-title">{title}</h1>
                <p className="product-category">{category}</p>
                <p className="product-definition">{definition}</p>
                <div className="product-footer">
                    <span className="product-price">{price}</span>
                    <button className="add-to-card-button">{value}</button>
                </div>
            </div>
        </>
    );
}

export default ProductCard;