import React, { useMemo, useState } from 'react';

const Shop = () => {
  const products = useMemo(
    () => [
      { id: 1, name: 'Burger', price: 8.99, img: 'https://images.unsplash.com/photo-1550547660-d9450f859349?w=400&q=80' },
      { id: 2, name: 'Pizza', price: 12.5, img: 'https://images.unsplash.com/photo-1548365328-9f547fb095de?w=400&q=80' },
      { id: 3, name: 'Sushi', price: 15.0, img: 'https://images.unsplash.com/photo-1546793665-c74683f339c1?w=400&q=80' },
      { id: 4, name: 'Salad', price: 7.25, img: 'https://images.unsplash.com/photo-1551892374-ecf8754cf8c2?w=400&q=80' },
    ],
    []
  );

  const [cart, setCart] = useState({});
  const [message, setMessage] = useState('');

  const addToCart = (id) => {
    setCart((c) => ({ ...c, [id]: (c[id] || 0) + 1 }));
    setMessage('');
  };

  const removeFromCart = (id) => {
    setCart((c) => {
      if (!c[id]) return c;
      const qty = c[id] - 1;
      const next = { ...c };
      if (qty <= 0) delete next[id];
      else next[id] = qty;
      return next;
    });
    setMessage('');
  };

  const total = useMemo(() => {
    return Object.entries(cart).reduce((sum, [id, qty]) => {
      const p = products.find((x) => x.id === Number(id));
      return sum + (p ? p.price * qty : 0);
    }, 0);
  }, [cart, products]);

  const placeOrder = () => {
    if (Object.keys(cart).length === 0) {
      setMessage('Your cart is empty. Add some items first.');
      return;
    }
    setMessage('Order placed! Thank you.');
    setCart({});
  };

  return (
    <div className="p-6 max-w-6xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">Food Shop</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
        {products.map((p) => (
          <div key={p.id} className="bg-white rounded-lg shadow border overflow-hidden">
            <img src={p.img} alt={p.name} className="h-40 w-full object-cover" />
            <div className="p-4">
              <h2 className="text-lg font-semibold">{p.name}</h2>
              <p className="text-gray-600 mb-3">${p.price.toFixed(2)}</p>
              <div className="flex items-center space-x-3">
                <button
                  onClick={() => removeFromCart(p.id)}
                  className="px-3 py-1 rounded bg-red-500 text-white hover:bg-red-600 disabled:opacity-40"
                  disabled={!cart[p.id]}
                >
                  -
                </button>
                <span className="min-w-6 text-center">{cart[p.id] || 0}</span>
                <button
                  onClick={() => addToCart(p.id)}
                  className="px-3 py-1 rounded bg-green-500 text-white hover:bg-green-600"
                >
                  +
                </button>
                <button
                  onClick={() => addToCart(p.id)}
                  className="ml-auto px-4 py-1.5 rounded bg-blue-600 text-white hover:bg-blue-700"
                >
                  Order
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-lg shadow border p-5">
        <h2 className="text-xl font-semibold mb-3">Cart Summary</h2>
        {Object.keys(cart).length === 0 ? (
          <p className="text-gray-600">No items added yet.</p>
        ) : (
          <div className="space-y-2">
            {Object.entries(cart).map(([id, qty]) => {
              const p = products.find((x) => x.id === Number(id));
              if (!p) return null;
              return (
                <div key={id} className="flex justify-between items-center">
                  <span>
                    {p.name} × {qty}
                  </span>
                  <span>${(p.price * qty).toFixed(2)}</span>
                </div>
              );
            })}
            <div className="border-t pt-2 flex justify-between font-semibold">
              <span>Total</span>
              <span>${total.toFixed(2)}</span>
            </div>
          </div>
        )}
        <div className="mt-4 flex items-center justify-between">
          <button
            onClick={() => setCart({})}
            className="px-4 py-2 rounded bg-gray-200 hover:bg-gray-300"
          >
            Clear Cart
          </button>
          <button
            onClick={placeOrder}
            className="px-4 py-2 rounded bg-blue-600 text-white hover:bg-blue-700"
          >
            Place Order
          </button>
        </div>
        {message && (
          <p className="mt-3 text-green-600">{message}</p>
        )}
      </div>
    </div>
  );
};

export default Shop;
