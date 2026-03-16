/**
 * Authentication Test Script
 * Tests login and registration endpoints
 */

const testAuth = async () => {
  const API_URL = 'http://localhost:5000/api';
  
  console.log('🧪 Testing Authentication Endpoints...\n');
  
  // Test 1: Register
  try {
    console.log('1️⃣ Testing Registration...');
    const email = `test${Date.now()}@example.com`;
    const response = await fetch(`${API_URL}/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: 'Test User',
        email: email,
        password: 'password123'
      })
    });
    
    const data = await response.json();
    console.log('✅ Registration Response:', data.success ? 'SUCCESS' : 'FAILED');
    console.log('   Token received:', data.data?.token ? 'YES' : 'NO');
    console.log('   User ID:', data.data?.userId);
    
    // Test 2: Login
    console.log('\n2️⃣ Testing Login...');
    const loginResponse = await fetch(`${API_URL}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email: email,
        password: 'password123'
      })
    });
    
    const loginData = await loginResponse.json();
    console.log('✅ Login Response:', loginData.success ? 'SUCCESS' : 'FAILED');
    console.log('   Token received:', loginData.data?.token ? 'YES' : 'NO');
    console.log('   User email:', loginData.data?.email);
    
    // Test 3: Login with wrong password
    console.log('\n3️⃣ Testing Login with Wrong Password...');
    const wrongPassResponse = await fetch(`${API_URL}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email: email,
        password: 'wrongpassword'
      })
    });
    
    const wrongPassData = await wrongPassResponse.json();
    console.log('✅ Expected Failure:', wrongPassData.success ? 'UNEXPECTED' : 'CORRECT');
    console.log('   Message:', wrongPassData.message);
    
    console.log('\n🎉 All authentication tests completed!\n');
    
  } catch (error) {
    console.error('❌ Test Error:', error.message);
  }
};

// For browser console
if (typeof window !== 'undefined') {
  window.testAuth = testAuth;
  console.log('✅ Test loaded! Open browser console and run: testAuth()');
}

// For Node.js
if (typeof module !== 'undefined') {
  module.exports = testAuth;
}
