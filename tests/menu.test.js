describe("Menu Filtering Logic - filterByCategory", function () {
  const testMenuData = [
    { id: 1, name: "Burger", price: 8.99, category: "Mains" },
    { id: 2, name: "Salad", price: 6.99, category: "Sides" }, // ... add more items with different categories ...
    { id: 5, name: "Soda", price: 1.99, category: "Drinks" },
  ];
  test('should return only "Mains" items when filtering by "Mains"', function () {
    test('should return only "Mains" items when filtering by "Mains"', function () {
      // 1. Arrange: asl menyuni saqlab, vaqtincha test menyusini o'rnatamiz
      const originalGlobalMenu = window.menu;
      window.menu = testMenuData;

      // 2. Act: funksiyani chaqiramiz
      const result = filterByCategory("Mains");

      // 3. Assert: uzunlik va har bir elementning kategoriyasini tekshiramiz
      expect(result.length).toBe(2);
      result.forEach(function (item) {
        expect(item.category).toBe("Mains");
      });

      // 4. Cleanup: asl global menyuni qaytaramiz
      window.menu = originalGlobalMenu;
    });
  });
});
