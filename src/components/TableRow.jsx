import React from "react";

function TableRow({ product }) {
  return (
    <tr key={product.id}>
      <td>{product.id}</td>
      <td>{product.title}</td>
      <td>${product.price}</td>
      <td>{product.category}</td>
      <td>
        <button className="delete-btn">Delete</button>
      </td>
      <td>
        <button className="edit-btn">Edit</button>
      </td>
    </tr>
  );
}

export default TableRow;
