
import { useSelector } from "react-redux";
import { useParams, Link } from "react-router-dom";
import { selectAllProducts } from "../features/products/productSelectors";

function ProductDetails() {
  const { productId } = useParams();
  const products = useSelector(selectAllProducts);

  const product = products.find(
    (item) => item.id === Number(productId)
  );

  if (!product) {
    return (
      <div>
        <h2>Product not found</h2>
        <Link to="/">Back to Store</Link>
      </div>
    );
  }

  return (
    <div className="product-details">
      <Link to="/">← Back to Store</Link>

      <img
        src={product.image}
        alt={product.title}
        className="product-details-image"
      />

      <div>
        <h1>{product.title}</h1>
        <h2>${product.price.toFixed(2)}</h2>

        <p>{product.description}</p>
        <p>Category: {product.category}</p>
        <p>
          Rating: {product.rating?.rate ?? "N/A"} / 5
          ({product.rating?.count ?? 0} reviews)
        </p>
      </div>
    </div>
  );
}

export default ProductDetails;

