const baseUrl = 'http://localhost:5000';

async function request(path, options = {}) {
  const headers = {
    'Content-Type': 'application/json',
    ...(options.headers || {})
  };

  const res = await fetch(`${baseUrl}${path}`, {
    ...options,
    headers
  });
  const body = await res.json().catch(() => null);
  return { status: res.status, body };
}

async function runTests() {
  console.log('Running backend API tests...');

  // 1. Admin login
  const loginResponse = await request('/api/auth/login', {
    method: 'POST',
    body: JSON.stringify({ email: 'admin@minishop.com', password: 'admin123' })
  });

  if (loginResponse.status !== 200 || !loginResponse.body?.token) {
    console.error('✗ Admin login failed', loginResponse);
    process.exit(1);
  }

  const token = loginResponse.body.token;
  console.log('✓ Admin login passed');

  // 2. Search products
  const searchResponse = await request('/api/products/search?q=laptop&inStock=true', {
    method: 'GET',
    headers: { Authorization: `Bearer ${token}` }
  });

  if (searchResponse.status !== 200 || !Array.isArray(searchResponse.body)) {
    console.error('✗ Product search failed', searchResponse);
    process.exit(1);
  }

  console.log(`✓ Product search passed (${searchResponse.body.length} items found)`);

  // 3. Get product count
  const countResponse = await request('/api/products/count', {
    method: 'GET',
    headers: { Authorization: `Bearer ${token}` }
  });

  if (countResponse.status !== 200 || typeof countResponse.body?.totalProducts !== 'number') {
    console.error('✗ Product count failed', countResponse);
    process.exit(1);
  }

  console.log(`✓ Product count passed (${countResponse.body.totalProducts} total products)`);

  // 4. Create a test order
  const orderResponse = await request('/api/orders', {
    method: 'POST',
    headers: { Authorization: `Bearer ${token}` },
    body: JSON.stringify({
      items: [
        { id: 1, quantity: 1, price: 999.99 }
      ],
      totalAmount: 999.99
    })
  });

  if (orderResponse.status !== 201 || !orderResponse.body?.order?.id) {
    console.error('✗ Order creation failed', orderResponse);
    process.exit(1);
  }

  const orderId = orderResponse.body.order.id;
  console.log(`✓ Order creation passed (orderId=${orderId})`);

  // 4. Update order status
  const statusResponse = await request(`/api/admin/orders/${orderId}/status`, {
    method: 'PUT',
    headers: { Authorization: `Bearer ${token}` },
    body: JSON.stringify({ status: 'shipped' })
  });

  if (statusResponse.status !== 200 || statusResponse.body?.status !== 'shipped') {
    console.error('✗ Order status update failed', statusResponse);
    process.exit(1);
  }

  console.log('✓ Order status update passed');
  console.log('All tests passed.');
}

runTests().catch(error => {
  console.error('Test runner error:', error);
  process.exit(1);
});
