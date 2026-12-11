
describe("Inventory and weapon purchases", function () {

  beforeEach(function () {
    inventoryWeapons = [];
    equippedWeapon = "";
    coins = 100;
  });

  it("starts with 100 coins", function () {
    expect(coins).toBe(100);
  });

  it("buys a Sword and deducts 40 coins", function () {
    buyWeapon("Sword", 40);

    expect(coins).toBe(60);
    expect(inventoryWeapons).toContain("Sword");
    expect(equippedWeapon).toBe("Sword");
  });

  it("buys a Dagger and deducts 20 coins", function () {
    buyWeapon("Dagger", 20);

    expect(coins).toBe(80);
    expect(inventoryWeapons).toContain("Dagger");
    expect(equippedWeapon).toBe("Dagger");
  });

  it("does not buy a Mace when the player has insufficient coins", function () {
    coins = 40;

    buyWeapon("Mace", 50);

    expect(coins).toBe(40);
    expect(inventoryWeapons).not.toContain("Mace");
    expect(equippedWeapon).toBe("");
  });

  it("does not deduct coins when selecting a weapon already owned", function () {
    inventoryWeapons.push("Sword");
    coins = 60;

    buyWeapon("Sword", 40);

    expect(coins).toBe(60);
    expect(equippedWeapon).toBe("Sword");
    expect(inventoryWeapons.length).toBe(1);
  });

});
