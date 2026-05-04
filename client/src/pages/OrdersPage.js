import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';
import './OrdersPage.css';

const OrdersPage = ({ user, cart, getCartTotal, clearCart }) => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Helper function to format date safely
  const formatDate = (dateString) => {
    console.log('Formatting date:', dateString); // Debug log
    
    if (!dateString) {
      console.log('No date string provided');
      return 'Date not available';
    }
    
    try {
      const date = new Date(dateString);
      console.log('Parsed date:', date, 'Is valid:', !isNaN(date.getTime())); // Debug log
      
      // Check if date is valid
      if (isNaN(date.getTime())) {
        return 'Invalid date';
      }
      
      return date.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      });
    } catch (error) {
      console.error('Date formatting error:', error);
      return 'Date not available';
    }
  };

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const token = localStorage.getItem('token');
        const data = await api.getOrders(token);
        console.log('Orders data received:', data); // Debug log
        // Ensure data is an array
        setOrders(Array.isArray(data) ? data : []);
      } catch (error) {
        console.error('Fetch orders error:', error);
        setError('Failed to fetch orders');
        setOrders([]); // Ensure orders is always an array
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, []);

  const handlePlaceOrder = async () => {
    if (cart.length === 0) {
      alert('Your cart is empty!');
      return;
    }

    try {
      const token = localStorage.getItem('token');
      const orderData = {
        userId: user.id,
        items: cart.map(item => ({
          id: item.id,
          name: item.name,
          price: item.price,
          quantity: item.quantity
        })),
        totalAmount: getCartTotal()
      };

      const response = await api.createOrder(
        orderData.userId,
        orderData.items,
        orderData.totalAmount,
        token
      );

      if (response.order) {
        alert('Order placed successfully!');
        clearCart();
        localStorage.removeItem('cart');
        
        // Refresh orders list
        const updatedOrders = await api.getOrders(token);
        setOrders(updatedOrders);
      } else {
        setError(response.message || 'Failed to place order');
      }
    } catch (error) {
      setError('Server error. Please try again.');
    }
  };

  return (
    <div className="orders-container">
      <header className="orders-header">
        <h1>My Orders</h1>
        <div className="header-actions">
          <Link to="/shop" className="back-to-shop">
            ← Back to Shop
          </Link>
          {cart.length > 0 && (
            <button onClick={handlePlaceOrder} className="place-order-btn">
              Place Order from Cart (RWF {getCartTotal().toFixed(2)})
            </button>
          )}
        </div>
      </header>

      {loading ? (
        <div className="loading">Loading orders...</div>
      ) : error ? (
        <div className="error">{error}</div>
      ) : orders.length === 0 ? (
        <div className="no-orders">
          <h2>No orders yet</h2>
          <p>Start shopping to see your orders here!</p>
          <Link to="/shop" className="shop-now-btn">
            Shop Now
          </Link>
        </div>
      ) : (
        <div className="orders-list">
          {Array.isArray(orders) && orders.map(order => (
            <div key={order.id} className="order-card">
              <div className="order-header">
                <h3>Order #{order.id}</h3>
                <span className={`order-status ${order.status}`}>
                  {order.status}
                </span>
              </div>
              <div className="order-date">
                {formatDate(order.createdAt)}
              </div>
              <div className="order-items">
                {Array.isArray(order.items) && order.items.map((item, index) => (
                  <div key={index} className="order-item">
                    <span>{item.name}</span>
                    <span>Qty: {item.quantity}</span>
                    <span>RWF {item.price}</span>
                  </div>
                ))}
              </div>
              <div className="order-total">
                <strong>Total: RWF {order.totalAmount ? order.totalAmount.toFixed(2) : '0.00'}</strong>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default OrdersPage;
