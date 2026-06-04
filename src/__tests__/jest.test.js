/**
 * Simple test to verify Jest is working
 */

describe("Jest Setup", () => {
  test("should have jest available", () => {
    expect(jest).toBeDefined();
  });

  test("should perform basic math", () => {
    expect(1 + 1).toBe(2);
  });
});
