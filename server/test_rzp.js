// Test file
const axios = require('axios');

async function test() {
  try {
    const creds = { name: "TestRzp", email: "testrzp12@test.com", password: "password" };
    let token;
    try {
      const resReg = await axios.post('http://localhost:5000/api/auth/register', creds);
      token = resReg.data.token;
    } catch(e) {
      const resLog = await axios.post('http://localhost:5000/api/auth/login', { email: creds.email, password: creds.password });
      token = resLog.data.token;
    }
    
    console.log("Token:", token);

    const res = await axios.post('http://localhost:5000/api/orders/razorpay', {
      amount: 4999
    }, {
      headers: { Authorization: `Bearer ${token}` }
    });
    console.log('Success:', res.data);
  } catch (err) {
    console.error('Error:', err.response ? err.response.data : err.message);
  }
}

test();
