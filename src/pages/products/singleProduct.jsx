import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

function SingleProduct() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);

  useEffect(() => {
    fetch(`https://fakestoreapi.com/products/${id}`)
      .then((res) => res.json())
      .then((data) => setProduct(data))
      .catch((err) => console.log(err));
  }, [id]);

  if (!product) {
    return <h2>Loading...</h2>;
  }

  return (
    <div style={{ padding: "30px" }}>
      <h1>{product.title}</h1>

      <img
        src={product.image}
        width={250}
        height={250}
        style={{ objectFit: "contain" }}
      />

      <h2>₹ {Math.round(product.price * 80)}</h2>
      <p style={{ fontSize: "18px", lineHeight: "28px" }}>
        {product.description}
      </p>

      <h3>Category: {product.category}</h3>
      <h3>Rating: {product.rating?.rate}</h3>
    </div>
  );
}

export default SingleProduct;
