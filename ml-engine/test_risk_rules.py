import unittest
from risk_rules import calculate_support
class TestRisk(unittest.TestCase):
    def test_bounds(self):
        self.assertEqual(calculate_support(0,0,False)["points"],0)
        self.assertEqual(calculate_support(100,100,True)["points"],100)
    def test_example(self):
        self.assertEqual(calculate_support(20,3,True),{"points":82,"band":"High","reasons":[32,30,20]})
    def test_bad(self):
        for args in [(-1,0,False),(float('nan'),0,False),(1,-1,False),(1,1,'yes')]:
            with self.assertRaises(ValueError): calculate_support(*args)
if __name__=="__main__": unittest.main()
