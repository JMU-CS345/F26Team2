describe("testing potions", function() {

    beforeEach(() => {
        playerStats.hp = 100;
        playerStats.maxHp = 100;
        playerStats.mana = 50;
        playerStats.maxMana = 50;
        healPotions = 1;
        manaPotions = 1;
        strengthPotions = 1;
        strengthBonus = 0;
        strengthEndTime = 0;
    });

    // adding this so that .html won't crash in jasmine (testing) (hopeful)
    healOwnedText = { html: function() {} };
    manaOwnedText = { html: function() {} };
    strengthOwnedText = { html: function() {} };

    it("heal potion should increase health", function() {
        playerStats.hp = 70;

        useHealPotion();

        expect(playerStats.hp).toBe(90);
        expect(healPotions).toBe(0);
    });

    it("heal potion cannot be used when health is above 90", function() {
        playerStats.hp = 95;
        useHealPotion();
        expect(playerStats.hp).toBe(95);
        expect(healPotions).toBe(1);
    });

    it("heal potion should work at 90 health", function() {
        playerStats.hp = 90;
        useHealPotion();
        expect(playerStats.hp).toBe(100);
        expect(healPotions).toBe(0);
    });

    it("heal potion  cannot work if no potions are owned", function() {
        healPotions = 0;
        playerStats.hp = 50;

        useHealPotion();
        expect(playerStats.hp).toBe(50);
        expect(healPotions).toBe(0);
    });


    it("mana potion should increase the mana", function() {
        playerStats.mana = 30;
        useManaPotion();
        expect(playerStats.mana).toBe(40);
        expect(manaPotions).toBe(0);
    });

    it("mana potion should not be used when mana is above 40", function() {
        playerStats.mana = 45;
        useManaPotion();
        expect(playerStats.mana).toBe(45);
        expect(manaPotions).toBe(1);
    });

    it("mana potion should work at 40 mana", function() {
        playerStats.mana = 40;
        useManaPotion();
        expect(playerStats.mana).toBe(50);
        expect(manaPotions).toBe(0);
    });

    it("mana potion should not be used when no potions are owned", function() {
        manaPotions = 0;
        playerStats.mana = 20;
        useManaPotion();
        expect(playerStats.mana).toBe(20);
        expect(manaPotions).toBe(0);
    });


    it("strength potion should work", function() {
    window.millis = function() {
        return 1000;
    };

    useStrengthPotion();
    expect(strengthBonus).toBe(2);
    expect(strengthPotions).toBe(0);
});

    it("strength potion should not be used when no potions are owned", function() {
        strengthPotions = 0;
        useStrengthPotion();
        expect(strengthBonus).toBe(0);
        expect(strengthPotions).toBe(0);
    });

});