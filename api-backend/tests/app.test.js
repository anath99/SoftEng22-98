const axios = require('axios');
const app = require('../src/index')

describe('GET /', () => {
  it('should respond with status code 200 and "welcome" message', async () => {
    const response = await axios.get('http://localhost:9103/intelliq_api/');
    expect(response.data).toBe('welcome');
    expect(response.status).toBe(200);
  });
});

describe('GET /admin/healthcheck/', () => {
  it('should respond with status code 200 and healthcheck message', async () => {
    const response = await axios.get('http://localhost:9103/intelliq_api/admin/healthcheck/');
    console.log(response)
    expect(response.data).toStrictEqual({
      status: 'OK',
      dbconnection: 'mongodb+srv://elen:epap@testcluster.cgbcpl3.mongodb.net/test'
    });
    expect(response.status).toBe(200);
  });
});

