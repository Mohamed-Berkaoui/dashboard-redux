import React from "react";
import TableRow from "../components/TableRow";
import { useSelector } from "react-redux";

function Dashboard() {

    const products = useSelector((state) => state);
  return (
    <div>
      <h2>Dashboard</h2>
      <table className="products">
        <thead>
          <tr>
            <th>ID</th>
            <th>Title</th>
            <th>Price</th>
            <th>Category</th>
            <th>delete</th>
            <th>edit</th>
          </tr>
        </thead>
        <tbody>
          {products.map((product) => (
            <TableRow key={product.id} product={product} />
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Dashboard;
