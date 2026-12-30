import { useEffect, useState } from "react";
import { api } from "../api";

const empty = { name: "", price: "", quantity: "" };

export default function Dashboard({ onLogout }) {
  const [products, setProducts] = useState([]);
  const [form, setForm] = useState(empty);
  const [editId, setEditId] = useState(null);
  const [error, setError] = useState("");

  const load = () => api("/products").then(setProducts).catch((e) => setError(e.message));

  // Page khulte hi products mangwao
  useEffect(() => {
    load();
  }, []);

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      if (editId) await api("/products/" + editId, "PUT", form);
      else await api("/products", "POST", form);
      setForm(empty);
      setEditId(null);
      load();
    } catch (err) {
      setError(err.message);
    }
  };

  const edit = (p) => {
    setEditId(p._id);
    setForm({ name: p.name, price: p.price, quantity: p.quantity });
  };

  const remove = async (id) => {
    try {
      await api("/products/" + id, "DELETE");
      load();
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="box">
      <header>
        <h1>Inventory</h1>
        <button onClick={onLogout}>Logout</button>
      </header>

      <form onSubmit={submit} className="row">
        <input name="name" placeholder="Product name" value={form.name} onChange={change} required />
        <input name="price" type="number" min="0" placeholder="Price" value={form.price} onChange={change} required />
        <input name="quantity" type="number" min="0" placeholder="Qty" value={form.quantity} onChange={change} required />
        <button>{editId ? "Update" : "Add"}</button>
      </form>
      {error && <p className="error">{error}</p>}

      <table>
        <thead>
          <tr><th>Name</th><th>Price</th><th>Qty</th><th>Actions</th></tr>
        </thead>
        <tbody>
          {products.map((p) => (
            <tr key={p._id}>
              <td>{p.name}</td>
              <td>{p.price}</td>
              <td>{p.quantity}</td>
              <td>
                <button onClick={() => edit(p)}>Edit</button>{" "}
                <button onClick={() => remove(p._id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
