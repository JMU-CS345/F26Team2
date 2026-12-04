describe("Inventory and weapon purchases", function () {

  beforeEach(function () {
    inventoryWeapons = [];
    equippedWeapon = "";
    coins = 100;

    buyWeaponButton1 = { html: jasmine.createSpy("swordButtonHtml") };
    buyWeaponButton2 = { html: jasmine.createSpy("daggerButtonHtml") };
    buyWeaponButton3 = { html: jasmine.createSpy("maceButtonHtml") };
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

  it("updates the weapon button labels for unowned weapons", function () {
    updateWeaponButtons();

    expect(buyWeaponButton1.html).toHaveBeenCalledWith("BUY");
    expect(buyWeaponButton2.html).toHaveBeenCalledWith("BUY");
    expect(buyWeaponButton3.html).toHaveBeenCalledWith("BUY");
  });

  it("shows EQUIP for a weapon owned but not equipped", function () {
    inventoryWeapons.push("Sword");
    equippedWeapon = "Dagger";

    updateWeaponButtons();

    expect(buyWeaponButton1.html).toHaveBeenCalledWith("EQUIP");
  });

  it("shows UNEQUIP for the currently equipped weapon", function () {
    inventoryWeapons.push("Sword");
    equippedWeapon = "Sword";

    updateWeaponButtons();

    expect(buyWeaponButton1.html).toHaveBeenCalledWith("UNEQUIP");
  });

});