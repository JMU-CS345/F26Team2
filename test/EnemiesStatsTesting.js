describe("testing stats", function() {
    // health
    beforeEach(() => {playerStats.hp = 100; });

    it ("take damage", function() {
        takeDamage(50);
        expect(playerStats.hp).toBe(50);
    })

    it ("should not take damage to negative nums", function() {
        takeDamage(-5);
        expect(playerStats.hp).toBe(100);
    })

    it ("heal should restore health", function() {
        takeDamage(50);
        expect(playerStats.hp).toBe(50);
        heal(25);
        expect(playerStats.hp).toBe(75);
    })

    it ("heal should not restore health if negative", function() {
        takeDamage(40);
        expect(playerStats.hp).toBe(60);
        heal(-20);
        expect(playerStats.hp).toBe(60);
    })

    // mana

    beforeEach(() => {playerStats.mana = 50; });

    it ("spend mana", function() {
        spendMana(15);
        expect(playerStats.mana).toBe(35);
    })

    it ("should not spend mana to negative nums", function() {
        spendMana(-50);
        expect(playerStats.mana).toBe(50);
    })

    it ("restore mana", function() {
        spendMana(50);
        expect(playerStats.mana).toBe(0);
        restoreMana(25);
        expect(playerStats.mana).toBe(25);
    })

    it ("do not restore mana to negative nums", function() {
        spendMana(30);
        expect(playerStats.mana).toBe(20);
        restoreMana(-20);
        expect(playerStats.mana).toBe(20);
    })
})

describe("testing enemies", function() {
    beforeEach(() => {
        activeEnemies = [];
        coins = 100;
    })

    it ("spawns enemies with right stats", function() {
        spawnEnemy("slime", 200, 150);
        expect(activeEnemies.length).toBe(1);
        expect(activeEnemies[0].type).toBe("slime");
        expect(activeEnemies[0].hp).toBe(20);
        expect(activeEnemies[0].damage).toBe(5);
    })

    it("rewards 6 coins and removes enemy when bat is killed", function() {
        spawnEnemy("bat", 200, 150);
        killed(0);
        expect(activeEnemies.length).toBe(0);
        expect(coins).toBe(106);
    });

    it("rewards 3 coins and removes enemy when non-bat is killed", function() {
        spawnEnemy("eye", 200, 150);
        killed(0);
        expect(activeEnemies.length).toBe(0);
        expect(coins).toBe(103);
    });
})