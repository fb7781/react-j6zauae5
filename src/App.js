import React, { useState } from 'react';

// Premium Menu Configuration
const MENU_ITEMS = [
  {
    id: 'c1',
    name: 'Chicken Dum Biryani (Full)',
    description: 'Fragrant long-grain basmati rice layered with succulent chicken, cooked on slow dum with signature spices. Serves 1-2.',
    price: 240,
    category: 'biryani',
    isSpicy: true,
    tag: '👑 Bestseller'
  },
  {
    id: 'c2',
    name: 'Chicken Dum Biryani (Mini)',
    description: 'Our legendary chicken dum biryani, perfectly portioned for a satisfying solo craving.',
    price: 140,
    category: 'biryani',
    isSpicy: true,
    tag: '⚡ Value Pack'
  },
  {
    id: 'm1',
    name: 'Special Mutton Biryani',
    description: 'Tender premium mutton pieces slow-cooked to perfection with aromatic basmati rice and secret Sarovar spice blends.',
    price: 320,
    category: 'biryani',
    isSpicy: true,
    tag: '🔥 Chef Special'
  },
  {
    id: 's1',
    name: 'Chicken 65 (Dry)',
    description: 'Crispy, deep-fried chicken chunks tossed in southern spices, fresh curry leaves, and green chillies.',
    price: 180,
    category: 'starters',
    isSpicy: true,
    tag: 'Must Try'
  },
  {
    id: 's2',
    name: 'Paneer Majestic',
    description: 'Soft paneer strips lightly coated and stir-fried with a tangy, smooth yogurt sauce, mint, and green peppers.',
    price: 160,
    category: 'starters',
    isSpicy: false,
    tag: '🌱 Veg Delight'
  }
];

export default function App() {
  const [cart, setCart] = useState({});
  const [activeCategory, setActiveCategory] = useState('all');
  const [couponApplied, setCouponApplied] = useState(false);
  
  // Checkout Form State
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [payment, setPayment] = useState('UPI');

  // Cart Calculations
  const totalItems = Object.values(cart).reduce((a, b) => a + b, 0);
  
  const subtotal = Object.entries(cart).reduce((sum, [id, qty]) => {
    const item = MENU_ITEMS.find(m => m.id === id);
    return sum + (item ? item.price * qty : 0);
  }, 0);

  const discount = couponApplied ? subtotal * 0.2 : 0;
  const deliveryFee = subtotal > 0 ? 40 : 0;
  const gst = subtotal > 0 ? Math.round((subtotal - discount) * 0.05) : 0;
  const grandTotal = subtotal - discount + deliveryFee + gst;

  const updateCart = (id, delta) => {
    setCart(prev => {
      const current = prev[id] || 0;
      const next = current + delta;
      const updated = { ...prev };
      if (next <= 0) delete updated[id];
      else updated[id] = next;
      return updated;
    });
  };

  const sendToWhatsApp = (e) => {
    e.preventDefault();
    if (!name || !phone || !address) {
      alert('Please fill out all delivery details first!');
      return;
    }

    let itemString = '';
    Object.entries(cart).forEach(([id, qty]) => {
      const item = MENU_ITEMS.find(m => m.id === id);
      if (item) itemString += `• ${item.name} x${qty} - ₹${item.price * qty}\n`;
    });

    const message = encodeURIComponent(
      `🌟 *NEW ORDER - SAROVAR BIRYANI HOTEL* 🌟\n\n` +
      `👤 *Customer Details:*\n` +
      `Name: ${name}\n` +
      `Phone: ${phone}\n` +
      `Address: ${address}\n\n` +
      `🛒 *Order Summary:*\n` +
      `${itemString}\n` +
      `📊 *Bill Details:*\n` +
      `Subtotal: ₹${subtotal}\n` +
      (couponApplied ? `Discount (PIRATE20): -₹${discount}\n` : '') +
      `Delivery Fee: ₹${deliveryFee}\n` +
      `GST (5%): ₹${gst}\n` +
      `💰 *Grand Total: ₹${grandTotal}*\n\n` +
      `💳 *Payment:* ${payment}`
    );

    // Direct routing setup using your target number +91 9492678960
    window.open(`https://wa.me/919492678960?text=${message}`, '_blank');
  };

  const filteredMenu = activeCategory === 'all' 
    ? MENU_ITEMS 
    : MENU_ITEMS.filter(item => item.category === activeCategory);

  return (
    <div style={{ backgroundColor: '#09090b', minHeight: '100vh', color: '#f4f4f5', fontFamily: 'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif', paddingBottom: '60px' }}>
      
      {/* Luxury Brand Header */}
      <header style={{ borderBottom: '1px solid #27272a', backgroundColor: '#141416', padding: '20px', position: 'sticky', top: 0, zIndex: 100, boxShadow: '0 4px 20px rgba(0,0,0,0.3)' }}>
        <div style={{ maxWidth: '1000px', margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '15px' }}>
          <div>
            <h1 style={{ margin: 0, color: '#f59e0b', fontSize: '28px', fontWeight: '900', letterSpacing: '-0.5px', display: 'flex', alignItems: 'center', gap: '8px' }}>
              SAROVAR <span style={{ fontSize: '11px', color: '#f59e0b', border: '1px solid rgba(245,158,11,0.3)', padding: '2px 6px', borderRadius: '4px', background: 'rgba(245,158,11,0.05)', fontWeight: 'normal' }}>HOTEL</span>
            </h1>
            <p style={{ margin: '4px 0 0 0', color: '#a1a1aa', fontSize: '13px' }}>Legendary Taste • Slow-Dum Perfection</p>
          </div>
          <div style={{ display: 'flex', gap: '10px' }}>
            <span style={{ background: '#1e1e21', color: '#f59e0b', padding: '6px 12px', borderRadius: '8px', fontSize: '12px', fontWeight: '600', border: '1px solid #27272a' }}>⏱️ 30 Mins Express</span>
            <span style={{ background: '#1e1e21', color: '#22c55e', padding: '6px 12px', borderRadius: '8px', fontSize: '12px', fontWeight: '600', border: '1px solid #27272a' }}>⭐ 4.9 Rated</span>
          </div>
        </div>
      </header>

      {/* Main Content Viewport */}
      <main style={{ maxWidth: '1000px', margin: '40px auto 0 auto', padding: '0 20px', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '30px' }}>
        
        {/* Left: Interactive Menu Grid */}
        <div style={{ gridColumn: 'span 2' }}>
          
          {/* Custom Category Tabs */}
          <div style={{ display: 'flex', gap: '10px', marginBottom: '25px', borderBottom: '1px solid #27272a', paddingBottom: '15px' }}>
            {['all', 'biryani', 'starters'].map(cat => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                style={{
                  padding: '10px 20px',
                  borderRadius: '12px',
                  border: activeCategory === cat ? '1px solid #f59e0b' : '1px solid #27272a',
                  backgroundColor: activeCategory === cat ? '#f59e0b' : '#141416',
                  color: activeCategory === cat ? '#09090b' : '#a1a1aa',
                  cursor: 'pointer',
                  fontWeight: '700',
                  fontSize: '13px',
                  textTransform: 'capitalize',
                  transition: 'all 0.2s ease'
                }}
              >
                {cat === 'all' ? '✨ Full Menu' : cat}
              </button>
            ))}
          </div>

          {/* Luxury Menu Cards */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            {filteredMenu.map(item => (
              <div key={item.id} style={{ backgroundColor: '#141416', border: '1px solid #27272a', padding: '24px', borderRadius: '20px', position: 'relative', overflow: 'hidden', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '20px' }}>
                
                {/* Visual Top Ribbon Tag */}
                {item.tag && (
                  <span style={{ position: 'absolute', top: 0, right: 0, backgroundColor: 'rgba(245,158,11,0.1)', color: '#f59e0b', fontSize: '10px', fontWeight: 'bold', padding: '6px 14px', borderRadius: '0 20px 0 12px', borderLeft: '1px solid rgba(245,158,11,0.2)', borderBottom: '1px solid rgba(245,158,11,0.2)', letterSpacing: '0.5px' }}>
                    {item.tag}
                  </span>
                )}

                <div style={{ flex: 1 }}>
                  {/* Veg/Non-veg Dot + Header */}
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
                    <span style={{ display: 'inline-block', width: '10px', height: '10px', borderRadius: '50%', backgroundColor: item.isSpicy ? '#ef4444' : '#22c55e', boxShadow: item.isSpicy ? '0 0 10px rgba(239,68,68,0.4)' : '0 0 10px rgba(34,197,94,0.4)' }} />
                    <h3 style={{ margin: 0, fontSize: '18px', fontWeight: '800', color: '#fff' }}>{item.name}</h3>
                  </div>
                  <p style={{ margin: 0, fontSize: '13px', color: '#a1a1aa', lineHeight: '1.5', maxWidth: '85%' }}>{item.description}</p>
                </div>

                {/* Price and Action Unit */}
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '14px', minWidth: '110px' }}>
                  <span style={{ fontSize: '22px', fontWeight: '900', color: '#f59e0b' }}>₹{item.price}</span>
                  
                  {cart[item.id] ? (
                    <div style={{ display: 'flex', alignItems: 'center', background: '#f59e0b', color: '#09090b', borderRadius: '10px', fontWeight: '800', overflow: 'hidden', boxShadow: '0 4px 15px rgba(245,158,11,0.2)' }}>
                      <button onClick={() => updateCart(item.id, -1)} style={{ background: 'none', border: 'none', color: '#09090b', padding: '8px 14px', cursor: 'pointer', fontWeight: '900', fontSize: '16px' }}>-</button>
                      <span style={{ minWidth: '16px', textAlign: 'center' }}>{cart[item.id]}</span>
                      <button onClick={() => updateCart(item.id, 1)} style={{ background: 'none', border: 'none', color: '#09090b', padding: '8px 14px', cursor: 'pointer', fontWeight: '900', fontSize: '16px' }}>+</button>
                    </div>
                  ) : (
                    <button 
                      onClick={() => updateCart(item.id, 1)} 
                      style={{ background: '#1e1e21', color: '#f4f4f5', border: '1px solid #3f3f46', padding: '10px 18px', borderRadius: '12px', fontSize: '12px', fontWeight: '700', cursor: 'pointer', transition: 'all 0.2s ease' }}
                    >
                      + Add to Vault
                    </button>
                  )}
                </div>

              </div>
            ))}
          </div>
        </div>

        {/* Right: Premium Checkout Dashboard */}
        <div style={{ gridColumn: 'span 1' }}>
          <div style={{ backgroundColor: '#141416', border: '1px solid #27272a', padding: '25px', borderRadius: '24px', position: 'sticky', top: '110px', boxShadow: '0 10px 30px rgba(0,0,0,0.4)' }}>
            <h2 style={{ margin: '0 0 20px 0', fontSize: '18px', fontWeight: '900', borderBottom: '1px solid #27272a', paddingBottom: '15px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span>🛒 YOUR CHEST</span>
              {totalItems > 0 && <span style={{ background: '#f59e0b', color: '#09090b', fontSize: '11px', padding: '3px 8px', borderRadius: '20px', fontWeight: '800' }}>{totalItems} Items</span>}
            </h2>
            
            {totalItems === 0 ? (
              <div style={{ textAlign: 'center', padding: '40px 0', color: '#71717a' }}>
                <span style={{ fontSize: '40px', display: 'block', marginBottom: '10px' }}>🍲</span>
                <p style={{ margin: 0, fontSize: '13px', fontWeight: '500' }}>Your chest is looking empty.<br/>Load it up to launch your feast.</p>
              </div>
            ) : (
              <form onSubmit={sendToWhatsApp} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                
                {/* Item Line Review */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', maxHeight: '160px', overflowY: 'auto', paddingRight: '4px' }}>
                  {Object.entries(cart).map(([id, qty]) => {
                    const dish = MENU_ITEMS.find(m => m.id === id);
                    if (!dish) return null;
                    return (
                      <div key={id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '13px', backgroundColor: '#09090b', padding: '10px 14px', borderRadius: '10px', border: '1px solid #27272a' }}>
                        <span style={{ color: '#e4e4e7', fontWeight: '500' }}>{dish.name} <span style={{ color: '#f59e0b', fontWeight: '700', marginLeft: '4px' }}>x{qty}</span></span>
                        <span style={{ fontWeight: '700', color: '#fff' }}>₹{dish.price * qty}</span>
                      </div>
                    );
                  })}
                </div>

                {/* Golden Coupon Deck */}
                <div style={{ background: 'linear-gradient(135deg, rgba(245,158,11,0.08) 0%, rgba(245,158,11,0.02) 100%)', padding: '14px', borderRadius: '14px', border: '1px dashed rgba(245,158,11,0.3)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div>
                    <b style={{ fontSize: '12px', color: '#f59e0b', letterSpacing: '0.5px' }}>🔥 PIRATE20 APPLIED</b>
                    <p style={{ margin: '2px 0 0 0', fontSize: '10px', color: '#a1a1aa' }}>Wicked 20% discount on entire cart</p>
                  </div>
                  <button type="button" onClick={() => setCouponApplied(!couponApplied)} style={{ fontSize: '11px', padding: '6px 12px', background: couponApplied ? '#ef4444' : '#f59e0b', color: couponApplied ? '#fff' : '#09090b', border: 'none', borderRadius: '8px', cursor: 'pointer', fontWeight: '800' }}>
                    {couponApplied ? 'Cancel' : 'Claim'}
                  </button>
                </div>

                {/* Secure Form Inputs */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', borderTop: '1px solid #27272a', paddingTop: '16px' }}>
                  <input type="text" required placeholder="Your Noble Name" value={name} onChange={e => setName(e.target.value)} style={{ padding: '12px', borderRadius: '10px', backgroundColor: '#09090b', border: '1px solid #27272a', fontSize: '13px', color: '#fff', outline: 'none' }} />
                  <input type="tel" required placeholder="WhatsApp Contact" value={phone} onChange={e => setPhone(e.target.value)} style={{ padding: '12px', borderRadius: '10px', backgroundColor: '#09090b', border: '1px solid #27272a', fontSize: '13px', color: '#fff', outline: 'none' }} />
                  <textarea required placeholder="Complete Delivery Address" rows="2" value={address} onChange={e => setAddress(e.target.value)} style={{ padding: '12px', borderRadius: '10px', backgroundColor: '#09090b', border: '1px solid #27272a', fontSize: '13px', color: '#fff', outline: 'none', resize: 'none' }}></textarea>
                </div>

                {/* Modern Payment Selector */}
                <div style={{ gridTemplateColumns: '1fr 1fr', display: 'grid', gap: '10px' }}>
                  {['UPI', 'Cash On Delivery'].map(type => (
                    <button
                      key={type} type="button" onClick={() => setPayment(type)}
                      style={{
                        padding: '10px',
                        borderRadius: '10px',
                        fontSize: '11px',
                        fontWeight: '700',
                        cursor: 'pointer',
                        border: payment === type ? '1px solid #f59e0b' : '1px solid #27272a',
                        backgroundColor: payment === type ? 'rgba(245,158,11,0.08)' : '#09090b',
                        color: payment === type ? '#f59e0b' : '#a1a1aa'
                      }}
                    >
                      {type}
                    </button>
                  ))}
                </div>

                {/* Ledger Invoicing Breakdown */}
                <div style={{ fontSize: '13px', color: '#a1a1aa', borderTop: '1px solid #27272a', paddingTop: '16px', display: 'flex', flexDirection: 'column', gap: '6px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}><span>Subtotal</span><span style={{ color: '#f4f4f5' }}>₹{subtotal}</span></div>
                  {couponApplied && <div style={{ display: 'flex', justifyContent: 'space-between', color: '#22c55e' }}><span>Discount (20%)</span><span>-₹{discount}</span></div>}
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}><span>Delivery Partner Fee</span><span style={{ color: '#f4f4f5' }}>₹{deliveryFee}</span></div>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}><span>Restaurant GST (5%)</span><span style={{ color: '#f4f4f5' }}>₹{gst}</span></div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: '900', color: '#f59e0b', fontSize: '16px', borderTop: '1px dashed #3f3f46', paddingTop: '12px', marginTop: '6px' }}>
                    <span>Grand Total</span><span>₹{grandTotal}</span>
                  </div>
                </div>

                {/* Big WhatsApp Dispatch Trigger */}
                <button type="submit" style={{ background: '#f59e0b', color: '#09090b', border: 'none', padding: '14px', borderRadius: '12px', fontWeight: '800', fontSize: '13px', cursor: 'pointer', textTransform: 'uppercase', tracking: '0.5px', boxShadow: '0 4px 20px rgba(245,158,11,0.15)', marginTop: '5px' }}>
                  🚀 Dispatch Order to WhatsApp
                </button>
              </form>
            )}
          </div>
        </div>

      </main>
    </div>
  );
}