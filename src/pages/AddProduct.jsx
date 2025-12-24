import axios from "axios";
import React from "react";
import { addProductAction, addProductWithThunk } from "../redux/product/action";
import { useDispatch } from "react-redux";

function AddProduct() {
const dispatch= useDispatch();

    function handleSubmit(event) {
        event.preventDefault();
        const form = event.target;
        const newProduct = {
            title: form.title.value,
            price: parseFloat(form.price.value),
            category: form.category.value,
            image: form.image.value,
        };
     dispatch(addProductWithThunk(newProduct));

    }
  return (
    <div className="add-product-page">
      <h1>Add Product Page</h1>
      <form action="" onSubmit={handleSubmit}>
        <div>
          <label htmlFor="title">Title:</label>
          <input type="text" id="title" name="title" />
        </div>
        <div>
          <label htmlFor="price">Price:</label>
          <input type="number" id="price" name="price" />
        </div>
        <div>
          <label htmlFor="category">Category:</label>
          <input type="text" id="category" name="category" />
        </div>
        <div>
          <label htmlFor="image">Image:</label>
          <input type="text" id="image" name="image" />
        </div>
        <button type="submit">Add Product</button>
      </form>
    </div>
  );
}

export default AddProduct;
