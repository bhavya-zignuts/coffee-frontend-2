function App() {
  const coffees = [
    { id: 1, name: "Espresso", price: 120 },
    { id: 2, name: "Cappuccino", price: 180 },
    { id: 3, name: "Latte", price: 200 },
  ];

  return (
    <div style={{ textAlign: "center" }}>
      <h1>☕ Coffee Shop</h1>

      {coffees.map((coffee) => (
        <div key={coffee.id} style={{ margin: "10px" }}>
          <h3>{coffee.name}</h3>
          <p>₹{coffee.price}</p>
          <button>Buy</button>
        </div>
      ))}
    </div>
  );
}

export default App;