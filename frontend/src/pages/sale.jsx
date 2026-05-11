import React, { useState, useEffect } from "react";
import API from "../services/API";

export default function Sale() {
  const [customers, setCustomers] = useState([]);
  const [products, setProducts] = useState([]);
  const [sales, setSales] = useState([]);
  const [customerId, setCustomerId] = useState("");
  const [items, setItems] = useState([{ product: "", quantity: 1 }]);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const fetchData = async () => {
    try {
      const [customerRes, productRes, saleRes] = await Promise.all([
        API.get("/customers"),
        API.get("/products"),
        API.get("/sales"),
      ]);
      setCustomers(customerRes.data);
      setProducts(productRes.data);
      setSales(saleRes.data);
    } catch (error) {
      console.error("Error loading sale data:", error);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleItemChange = (index, field, value) => {
    const nextItems = [...items];
    nextItems[index][field] = field === "quantity" ? Number(value) : value;
    setItems(nextItems);
  };

  const handleAddItem = () => {
    setItems([...items, { product: "", quantity: 1 }]);
  };

  const handleRemoveItem = (index) => {
    setItems(items.filter((_, i) => i !== index));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      await API.post("/sales", {
        customer: customerId,
        items: items.filter((item) => item.product),
      });
      setMessage("Sale created successfully.");
      setCustomerId("");
      setItems([{ product: "", quantity: 1 }]);
      fetchData();
    } catch (error) {
      console.error("Error creating sale:", error);
      setMessage("Unable to create sale. Check product stock and try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 py-10 px-4">
      <div className="mx-auto max-w-6xl space-y-8">
        <div className="rounded-3xl bg-white p-8 shadow-sm border border-slate-200">
          <h1 className="text-3xl font-semibold text-slate-900">Sales</h1>
          <p className="mt-2 text-sm text-slate-500">
            Create a new sale and track completed orders.
          </p>
        </div>

        {message && (
          <div className="rounded-3xl border border-slate-200 bg-emerald-50 px-5 py-4 text-sm text-emerald-900">
            {message}
          </div>
        )}

        <form
          onSubmit={handleSubmit}
          className="rounded-3xl bg-white p-8 shadow-sm border border-slate-200"
        >
          <div className="grid gap-6 lg:grid-cols-2">
            <div>
              <label className="block text-sm font-medium text-slate-700">
                Customer
              </label>
              <select
                value={customerId}
                onChange={(e) => setCustomerId(e.target.value)}
                required
                className="mt-2 block w-full rounded-2xl border border-slate-300 bg-white px-4 py-3 text-slate-900 focus:border-blue-500 focus:outline-none focus:ring-blue-500"
              >
                <option value="">Select a customer</option>
                {customers.map((customer) => (
                  <option key={customer._id} value={customer._id}>
                    {customer.name} — {customer.email}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-4">
              {items.map((item, index) => (
                <div
                  key={index}
                  className="rounded-3xl border border-slate-200 bg-slate-50 p-4"
                >
                  <div className="grid gap-4 sm:grid-cols-[2fr_1fr_auto]">
                    <div>
                      <label className="block text-sm font-medium text-slate-700">
                        Product
                      </label>
                      <select
                        value={item.product}
                        onChange={(e) =>
                          handleItemChange(index, "product", e.target.value)
                        }
                        required
                        className="mt-2 block w-full rounded-2xl border border-slate-300 bg-white px-4 py-3 text-slate-900 focus:border-blue-500 focus:outline-none focus:ring-blue-500"
                      >
                        <option value="">Select a product</option>
                        {products.map((product) => (
                          <option key={product._id} value={product._id}>
                            {product.name} (${product.price}) — stock{" "}
                            {product.stock}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700">
                        Quantity
                      </label>
                      <input
                        type="number"
                        min="1"
                        value={item.quantity}
                        onChange={(e) =>
                          handleItemChange(index, "quantity", e.target.value)
                        }
                        className="mt-2 block w-full rounded-2xl border border-slate-300 bg-white px-4 py-3 text-slate-900 focus:border-blue-500 focus:outline-none focus:ring-blue-500"
                      />
                    </div>
                    <button
                      type="button"
                      onClick={() => handleRemoveItem(index)}
                      className="mt-8 inline-flex h-12 items-center justify-center rounded-2xl bg-red-600 px-4 text-sm font-semibold text-white hover:bg-red-700"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              ))}
              <button
                type="button"
                onClick={handleAddItem}
                className="inline-flex items-center justify-center rounded-2xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-900 hover:bg-slate-100"
              >
                Add item
              </button>
            </div>
          </div>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <button
              type="submit"
              disabled={loading}
              className="inline-flex items-center justify-center rounded-2xl bg-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-sm hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {loading ? "Saving sale..." : "Create Sale"}
            </button>
          </div>
        </form>

        <div className="rounded-3xl bg-white p-8 shadow-sm border border-slate-200">
          <h2 className="text-2xl font-semibold text-slate-900">
            Recent Sales
          </h2>
          <div className="mt-6 space-y-4">
            {sales.length === 0 ? (
              <p className="text-sm text-slate-500">No sales recorded yet.</p>
            ) : (
              <div className="space-y-4">
                {sales.map((sale) => (
                  <div
                    key={sale._id}
                    className="rounded-3xl border border-slate-200 bg-slate-50 p-5"
                  >
                    <div className="flex flex-col gap-2 sm:flex-row sm:justify-between sm:items-center">
                      <p className="font-semibold text-slate-900">
                        Sale ID: {sale._id}
                      </p>
                      <p className="text-sm text-slate-500">
                        Total: ${sale.totalAmount}
                      </p>
                    </div>
                    <p className="mt-2 text-sm text-slate-700">
                      Date: {new Date(sale.date).toLocaleString()}
                    </p>
                    <div className="mt-3 text-sm text-slate-700">
                      Items:
                      <ul className="mt-2 list-disc pl-5">
                        {sale.items?.map((item) => (
                          <li key={item.product}>
                            {item.quantity} x {item.product}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
