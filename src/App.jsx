import { useMemo, useState } from "react";
import { ShoppingBag, Search, Plus, Minus, X, Star, Pizza, Clock, MapPin, ArrowRight } from "lucide-react";
import { categories, pizzas } from "./data/menu";

const money = (value) => `$${value.toFixed(2)}`;

export default function App() {
  const [category, setCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [cart, setCart] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [notice, setNotice] = useState("");

  const visiblePizzas = useMemo(() => pizzas.filter((pizza) =>
    (category === "All" || pizza.category === category) &&
    (pizza.name.toLowerCase().includes(search.toLowerCase()) || pizza.description.toLowerCase().includes(search.toLowerCase()))
  ), [category, search]);

  const count = cart.reduce((sum, item) => sum + item.quantity, 0);
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  function addPizza(pizza) {
    setCart((items) => {
      const found = items.find((item) => item.id === pizza.id);
      return found ? items.map((item) => item.id === pizza.id ? { ...item, quantity: item.quantity + 1 } : item)
        : [...items, { ...pizza, quantity: 1 }];
    });
    setNotice(`${pizza.name} added to your bag`);
    window.setTimeout(() => setNotice(""), 2200);
  }

  function changeQuantity(id, amount) {
    setCart((items) => items.map((item) => item.id === id ? { ...item, quantity: item.quantity + amount } : item).filter((item) => item.quantity > 0));
  }

  function checkout() {
    if (!cart.length) return;
    const lines = cart.map((item) => `${item.quantity} × ${item.name} — ${money(item.price * item.quantity)}`).join("\n");
    window.alert(`Thanks for choosing Slice House!\n\n${lines}\n\nTotal: ${money(total)}\n\nThis demo does not process real payments.`);
    setCart([]);
    setCartOpen(false);
  }

  return (
    <div className="app-shell">
      <header className="topbar">
        <a className="brand" href="#"><span className="brand-mark"><Pizza size={23}/></span><span>slice<span className="brand-accent">house</span><small>FRESH • HOT • HANDMADE</small></span></a>
        <nav><a href="#menu">Our menu</a><a href="#story">Our story</a><a href="#visit">Find us</a></nav>
        <button className="bag-button" onClick={() => setCartOpen(true)} aria-label={`Open shopping bag, ${count} items`}><ShoppingBag size={19}/><span>Bag</span><b>{count}</b></button>
      </header>

      <main>
        <section className="hero">
          <div className="hero-copy">
            <span className="eyebrow"><span/> STRAIGHT FROM THE OVEN</span>
            <h1>A little slice<br/>of <em>happiness.</em></h1>
            <p>Real ingredients. Slow-made dough. Big, beautiful flavours. Your next favourite pizza is waiting.</p>
            <a className="primary-link" href="#menu">Explore the menu <ArrowRight size={17}/></a>
            <div className="hero-meta"><span><Clock size={16}/> Ready in 20–30 min</span><span><Star size={16} fill="currentColor"/> 4.9 customer rating</span></div>
          </div>
          <div className="hero-image"><img src="https://images.unsplash.com/photo-1513104890138-7c749659a591?w=1400&q=90" alt="Freshly baked pizza topped with vegetables"/><div className="hero-stamp"><strong>100%</strong><span>GOOD<br/>MOOD</span></div></div>
        </section>

        <section className="menu-section" id="menu">
          <div className="section-heading"><div><span className="eyebrow">MADE WITH LOVE, SERVED HOT</span><h2>The <em>menu.</em></h2></div><p>Hand-stretched dough, quality toppings,<br/>and a whole lot of love in every bite.</p></div>
          <div className="menu-tools"><div className="filters">{categories.map((item) => <button key={item} className={category === item ? "filter active" : "filter"} onClick={() => setCategory(item)}>{item}</button>)}</div><label className="search-box"><Search size={17}/><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Find your pizza..." aria-label="Search pizzas"/></label></div>
          <div className="pizza-grid">
            {visiblePizzas.map((pizza) => <article className="pizza-card" key={pizza.id}>
              <div className="pizza-photo"><img src={pizza.image} alt={pizza.name} loading="lazy"/>{pizza.tag && <span className="pizza-tag">{pizza.tag}</span>}<button className="quick-add" onClick={() => addPizza(pizza)} aria-label={`Add ${pizza.name} to bag`}><Plus size={20}/></button></div>
              <div className="pizza-info"><div className="pizza-title"><h3>{pizza.name}</h3><strong>{money(pizza.price)}</strong></div><p>{pizza.description}</p><div className="pizza-foot"><span className="rating"><Star size={14} fill="currentColor"/> {pizza.rating}</span><span>{pizza.category}</span></div></div>
            </article>)}
          </div>
          {visiblePizzas.length === 0 && <div className="empty-results">No pizzas found. Try another search or category.</div>}
        </section>

        <section className="story" id="story"><div className="story-image"><img src="https://images.unsplash.com/photo-1579751626657-72bc17010498?w=1000&q=85" alt="Pizza fresh from the oven"/></div><div><span className="eyebrow">A GOOD PIZZA TAKES TIME</span><h2>Simple things.<br/><em>Done right.</em></h2><p>We believe the best pizza starts with honest ingredients and a little patience. Our dough is made fresh, our sauces are slow-simmered, and every pizza is baked until perfectly golden.</p><a href="#menu" className="text-link">Find your favourite <ArrowRight size={16}/></a></div></section>
        <section className="visit" id="visit"><div><span className="eyebrow">COME HUNGRY, LEAVE HAPPY</span><h2>Your table<br/>is <em>waiting.</em></h2></div><div className="visit-details"><p><MapPin size={18}/> Add your restaurant address here</p><p><Clock size={18}/> Every day · 11:00 AM – 10:00 PM</p><a href="mailto:hello@slicehouse.example">Get in touch <ArrowRight size={16}/></a></div></section>
      </main>

      <footer><a className="brand footer-brand" href="#"><span className="brand-mark"><Pizza size={21}/></span><span>slice<span className="brand-accent">house</span><small>FRESH • HOT • HANDMADE</small></span></a><p>Good food. Good people. Good times.</p><span>© {new Date().getFullYear()} Slice House</span><a href="https://pizza-menu-samimt1s-projects.vercel.app" target="_blank" rel="noreferrer">Visit live website <ArrowRight size={14}/></a></footer>

      {notice && <div className="toast" role="status">{notice}</div>}
      {cartOpen && <div className="overlay" onMouseDown={(event) => event.target === event.currentTarget && setCartOpen(false)}><aside className="cart-panel"><div className="cart-header"><div><span className="eyebrow">YOUR ORDER</span><h2>Your bag <em>({count})</em></h2></div><button className="icon-button" onClick={() => setCartOpen(false)} aria-label="Close bag"><X/></button></div>
        {cart.length === 0 ? <div className="cart-empty"><ShoppingBag size={38}/><h3>Your bag is empty</h3><p>Pick a pizza and make it a good day.</p><button className="primary-link" onClick={() => setCartOpen(false)}>Browse menu <ArrowRight size={16}/></button></div> : <><div className="cart-items">{cart.map((item) => <div className="cart-item" key={item.id}><img src={item.image} alt=""/><div className="cart-item-main"><strong>{item.name}</strong><span>{money(item.price)}</span><div className="quantity"><button onClick={() => changeQuantity(item.id, -1)} aria-label={`Remove one ${item.name}`}><Minus size={14}/></button><b>{item.quantity}</b><button onClick={() => changeQuantity(item.id, 1)} aria-label={`Add one ${item.name}`}><Plus size={14}/></button></div></div><strong>{money(item.price * item.quantity)}</strong></div>)}</div><div className="cart-summary"><div><span>Subtotal</span><strong>{money(total)}</strong></div><div><span>Delivery</span><span>Calculated at checkout</span></div><div className="cart-total"><span>Total</span><strong>{money(total)}</strong></div><button className="checkout-button" onClick={checkout}>Place demo order <ArrowRight size={17}/></button><small>Demo only — no payment or order is submitted.</small></div></>}
      </aside></div>}
    </div>
  );
}