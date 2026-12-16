
// Basic test configuration using a simple test framework
(function() {
  // Simple test framework
  const TestFramework = {
    tests: [],
    
    describe: function(description, testFn) {
      console.log(`\n--- ${description} ---`);
      testFn();
    },
    
    test: function(description, testFn) {
      this.tests.push({ description, testFn });
    },
    
    expect: function(value) {
      return {
        toBe: function(expected) {
          if (value === expected) {
            console.log(`✓ Value equals ${expected}`);
            return true;
          } else {
            console.error(`✗ Expected ${expected}, got ${value}`);
            return false;
          }
        },
        
        toEqual: function(expected) {
          const valueJson = JSON.stringify(value);
          const expectedJson = JSON.stringify(expected);
          
          if (valueJson === expectedJson) {
            console.log(`✓ Objects are equal`);
            return true;
          } else {
            console.error(`✗ Expected ${expectedJson}, got ${valueJson}`);
            return false;
          }
        },
        
        toContain: function(expected) {
          if (Array.isArray(value) && value.includes(expected)) {
            console.log(`✓ Array contains ${expected}`);
            return true;
          } else if (typeof value === 'string' && value.includes(expected)) {
            console.log(`✓ String contains "${expected}"`);
            return true;
          } else {
            console.error(`✗ Expected to contain ${expected}`);
            return false;
          }
        },
        
        toThrow: function(expectedError) {
          try {
            value();
            console.error(`✗ Expected function to throw error`);
            return false;
          } catch (error) {
            if (expectedError && error.message !== expectedError) {
              console.error(`✗ Expected error: "${expectedError}", got: "${error.message}"`);
              return false;
            }
            console.log(`✓ Function threw expected error`);
            return true;
          }
        }
      };
    },
    
    runTests: function() {
      let passed = 0;
      let failed = 0;
      
      this.tests.forEach((test, index) => {
        console.log(`\nTest ${index + 1}: ${test.description}`);
        try {
          test.testFn();
          passed++;
        } catch (error) {
          console.error(`✗ Test failed with error: ${error.message}`);
          failed++;
        }
      });
      
      console.log(`\n--- Test Results ---`);
      console.log(`Tests: ${this.tests.length}, Passed: ${passed}, Failed: ${failed}`);
    }
  };
  
  // Expose testing functions globally
  window.describe = TestFramework.describe.bind(TestFramework);
  window.test = TestFramework.test.bind(TestFramework);
  window.expect = TestFramework.expect.bind(TestFramework);
  window.runTests = TestFramework.runTests.bind(TestFramework);
})();