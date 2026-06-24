import unittest
import requests

class TestAPI(unittest.TestCase):
    def test_healthcheck(self):
        url = 'http://localhost:9103/intelliq_api/admin/healthcheck'
        response = requests.get(url)
        self.assertEqual(response.status_code, 200)
        self.assertIn('status', response.json())
        self.assertEqual(response.json()['status'], 'OK')

if __name__ == '__main__':
    unittest.main()
