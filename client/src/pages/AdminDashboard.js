import React, { useState, useEffect } from 'react';
import api from '../services/api';
import ProductForm from '../components/ProductForm';
import './AdminDashboard.css';

const AdminDashboard = ({ user }) => {
  const [stats, setStats] = useState({
    users: 0,
    products: 0,
    orders: 0,
    revenue: 0,
    stock: 0
  });
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [showProductForm, setShowProductForm] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const token = localStorage.getItem('token');
      console.log('Token found:', !!token);
      
      if (!token) {
        console.error('No token found in localStorage');
        return;
      }
      
      // Fetch all data in parallel
      const [statsResponse, productsResponse, ordersResponse, usersResponse] = await Promise.all([
        api.getAdminStats(token),
        api.getProducts(),
        api.getAdminOrders(token),
        api.getAdminUsers(token)
      ]);

      console.log('Dashboard data:', { statsResponse, productsResponse, ordersResponse, usersResponse });

      setStats(statsResponse);
      setProducts(Array.isArray(productsResponse) ? productsResponse : []);
      setOrders(Array.isArray(ordersResponse) ? ordersResponse : []);
      setUsers(Array.isArray(usersResponse) ? usersResponse : []);
    } catch (error) {
      console.error('Dashboard error:', error);
      console.error('Error details:', error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateProduct = async (productData) => {
    try {
      const token = localStorage.getItem('token');
      await api.createProduct(productData, token);
      // Refresh products list
      const productsResponse = await api.getProducts();
      setProducts(productsResponse);
      setShowProductForm(false);
      setEditingProduct(null);
    } catch (error) {
      console.error('Create product error:', error);
    }
  };

  const handleUpdateProduct = async (productId, productData) => {
    try {
      const token = localStorage.getItem('token');
      await api.updateProduct(productId, productData, token);
      // Refresh products list
      const productsResponse = await api.getProducts();
      setProducts(productsResponse);
      setShowProductForm(false);
      setEditingProduct(null);
    } catch (error) {
      console.error('Update product error:', error);
    }
  };

  const handleSaveProduct = async (productData) => {
    if (editingProduct) {
      await handleUpdateProduct(editingProduct.id, productData);
    } else {
      await handleCreateProduct(productData);
    }
  };

  const handleAddProduct = () => {
    setEditingProduct(null);
    setShowProductForm(true);
  };

  const handleEditProduct = (product) => {
    setEditingProduct(product);
    setShowProductForm(true);
  };

  const handleCancelForm = () => {
    setShowProductForm(false);
    setEditingProduct(null);
  };

  const handleDeleteProduct = async (productId) => {
    try {
      const token = localStorage.getItem('token');
      await api.deleteProduct(productId, token);
      // Refresh products list
      const productsResponse = await api.getProducts();
      setProducts(productsResponse);
    } catch (error) {
      console.error('Delete product error:', error);
    }
  };

  if (loading) {
    return (
      <div className="admin-loading">
        <div className="loading-spinner w-12 h-12"></div>
        <p>Loading admin dashboard...</p>
      </div>
    );
  }

  return (
    <div className="admin-dashboard">
      <div className="admin-header">
        <h1>Admin Dashboard</h1>
        <div className="admin-user">
          Welcome, {user.username}! 
          <span className="admin-badge">ADMIN</span>
        </div>
      </div>

      <div className="admin-tabs">
        <button 
          className={`tab-btn ${activeTab === 'dashboard' ? 'active' : ''}`}
          onClick={() => setActiveTab('dashboard')}
        >
          Dashboard
        </button>
        <button 
          className={`tab-btn ${activeTab === 'products' ? 'active' : ''}`}
          onClick={() => setActiveTab('products')}
        >
          Products
        </button>
        <button 
          className={`tab-btn ${activeTab === 'orders' ? 'active' : ''}`}
          onClick={() => setActiveTab('orders')}
        >
          Orders
        </button>
        <button 
          className={`tab-btn ${activeTab === 'users' ? 'active' : ''}`}
          onClick={() => setActiveTab('users')}
        >
          Users
        </button>
      </div>

      <div className="admin-content">
        {activeTab === 'dashboard' && (
          <div className="stats-grid">
            <div className="stat-card">
              <h3>Total Users</h3>
              <p className="stat-number">{stats.users}</p>
            </div>
            <div className="stat-card">
              <h3>Total Products</h3>
              <p className="stat-number">{stats.products}</p>
            </div>
            <div className="stat-card">
              <h3>Total Orders</h3>
              <p className="stat-number">{stats.orders}</p>
            </div>
            <div className="stat-card">
              <h3>Total Revenue</h3>
              <p className="stat-number">RWF {parseFloat(stats.revenue || 0).toFixed(2)}</p>
            </div>
            <div className="stat-card">
              <h3>Total Stock</h3>
              <p className="stat-number">{stats.stock}</p>
            </div>
          </div>
        )}

        {activeTab === 'products' && (
          <div className="products-management">
            <div className="section-header">
              <h2>Product Management</h2>
              <button 
                className="btn-primary"
                onClick={handleAddProduct}
              >
                Add Product
              </button>
            </div>
            <div className="products-table">
              <table>
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Name</th>
                    <th>Price</th>
                    <th>Stock</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {Array.isArray(products) && products.map(product => (
                    <tr key={product.id}>
                      <td>{product.id}</td>
                      <td>{product.name}</td>
                      <td>RWF {product.price}</td>
                      <td>{product.stock}</td>
                      <td>
                        <button 
                          className="btn-warning btn-sm"
                          onClick={() => handleEditProduct(product)}
                        >
                          Edit
                        </button>
                        <button 
                          className="btn-danger btn-sm"
                          onClick={() => {
                            if (window.confirm(`Delete ${product.name}?`)) {
                              handleDeleteProduct(product.id);
                            }
                          }}
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'orders' && (
          <div className="orders-management">
            <h2>Order Management</h2>
            <div className="orders-table">
              {Array.isArray(orders) && orders.map(order => (
                <div key={order.id} className="order-card">
                  <div className="order-header">
                    <h3>Order #{order.id}</h3>
                    <span className={`order-status ${order.status}`}>
                      {order.status}
                    </span>
                    <span className="order-user">
                      User: {order.username}
                    </span>
                  </div>
                  <div className="order-date">
                    {new Date(order.createdAt).toLocaleDateString()}
                  </div>
                  <div className="order-items">
                    <div className="order-item">
                      <span>Order items details available in full order view</span>
                    </div>
                  </div>
                  <div className="order-total">
                    <strong>Total: RWF {order.totalAmount ? parseFloat(order.totalAmount).toFixed(2) : '0.00'}</strong>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'users' && (
          <div className="users-management">
            <h2>User Management</h2>
            <div className="users-table">
              <table>
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Username</th>
                    <th>Email</th>
                    <th>Role</th>
                    <th>Created</th>
                  </tr>
                </thead>
                <tbody>
                  {Array.isArray(users) && users.map(user => (
                    <tr key={user.id}>
                      <td>{user.id}</td>
                      <td>{user.username}</td>
                      <td>{user.email}</td>
                      <td>
                        <span className={`role-badge ${user.role}`}>
                          {user.role.toUpperCase()}
                        </span>
                      </td>
                      <td>{new Date(user.created_at).toLocaleDateString()}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>

      {/* Product Form Modal */}
      {showProductForm && (
        <ProductForm
          product={editingProduct}
          onSave={handleSaveProduct}
          onCancel={handleCancelForm}
        />
      )}
    </div>
  );
};

export default AdminDashboard;
