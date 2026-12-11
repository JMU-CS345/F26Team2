let strengthBonus = 0;
let strengthEndTime = 0;

function useHealPotion() {
    if (healPotions > 0 && playerStats.hp <=90) {
        heal(20);
        healPotions--;
    }
}

function useManaPotion() {
    if (manaPotions > 0 && playerStats.mana <= 40) {
        restoreMana(10);
        manaPotions--;
    }
}

function useStrengthPotion() {
    if (strengthPotions > 0) {
        strengthBonus = 2;
        strengthEndTime = millis() + 10000;
        strengthPotions--;
    }
}

function usePotionAtPosition(index) {
    let potion = potionOrder[index];

    if (potion === undefined) {
        return;
    }

    if (String(potion).toLowerCase().includes("heal")) {
        useHealPotion();
    } else if (String(potion).toLowerCase().includes("mana")) {
        useManaPotion();
    } else if (String(potion).toLowerCase().includes("strength")) {
        useStrengthPotion();
    }
}