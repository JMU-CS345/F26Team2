# Sprint Planning Report: Sprint 4

---

## 1. Meeting Details

**Date:** 12/7/2026

**Scrum Master:** Evan A. Khanna

**Attendees:** Evan, Rithanya, Emily, Ashley

**Absent:** N/A

---

## 2. Sprint Goal

We want to have the player go through the dungeons and fight the mini boss using potions and spell attacks in the battles. Then when the player dies, they go to a death screen to restart or if they want to pause, they have the option to go to a pause screen and resume.

---

## 3. Capacity and Velocity

**Sprint dates:** 12/7 to 12/13

**Velocity last sprint (points completed):** 43 points

**Average velocity so far:** 23.33 points

**Known absences or reduced availability this sprint:** None

**Points committed this sprint:** 30

**Why this commitment is realistic:** 30 points is below last sprint's velocity of 43 and above our average of 23.33. It is realistic because we are expanding upon existing systems already in the game and creating minor features that take advantage of existing components.

---

## 4. Committed Backlog Items

*Every item listed here must meet the Definition of Ready in your constitution. Items should be taken from the top of the product backlog in priority order. If you skipped a higher-priority item, explain why under "Notes".*

| Issue # | User story                          | Estimate        | Owner         | Ready? |
|---------|-------------------------------------|-----------------|---------------|--------|
|  #11    |     As a gamer, I want to fight a mini boss at the end of the first two dungeons, so that I can progress through the game.                 |     6 points, 3 hours     |   Evan    | [ ]    |
|  #41    |     As a user, I want to be able to visually see my character move around the dungeon, interact with enemies, chests, and doors, and attack enemies      |     5 points, 4 hours    |   Emily      | [ ]    |
|  #54    |     As a user, when I die, I want to see a screen that displays that I died and allows me to restart or quit game                 |       1 point, 1 hour          |        Emily and Ashley       | [ ]    |
|  #51    |     As a user, I want to be able to use my mana to use my spell attacks against enemies in a dungeon.                           |     8 points, 6 hours | Ashley | [ ] |
|  #52    | As a user, I want to be able to buy potions, see them in my inventory, and use them while I'm in the dungeon | 8 points, 10 hours | Rithanya | [ ] |
|  #53    | As a user, I should be able to see my sword and potions in my inventory while I play the game | 6 points, 7 hours | Rithanya | [ ] |
|  #55    | As a user, I want to see a decorated title screen and have instructions on how to play a game before I start the game | 3 points, 5 hours | Emily and Evan | [ ] |

**Total points:** 37

**Notes:** We took stories in priority order and did not skip any higher-priority items. Stories #54 and #55 are shared between two owners.

---

## 5. Task Breakdown

*Break each story into tasks. Include tasks for writing tests and reviewing PRs, not only coding.*

### Issue #11: Fighting the Mini Boss

- [ ] Implement so that the mini boss should be defeated before the player is able to leave the dungeon
- [ ] Should be able to fight after a single dungeon loop
- [ ] Should have more health and damage

### Issue #41: Character Movement Visuals and Animation

- [ ] Draw and implement player walking animations (and idle drawings) for different directions
- [ ] Implement changing of graphics of doors and chests when opened or closed
- [ ] Draw and implement enemy movement animations
- [ ] Implement door-opening animation when the player defeats all enemies
- [ ] Draw and implement character melee and ranged attack animations

### Issue #54: Death Screen

- [ ] Draw and implement a death screen that shows up when the player dies
- [ ] Implement ability for player to quit or restart the game

### Issue #51: Spell Attacks

- [ ] Implement projectile spawning (shooting) at the enemy
- [ ] Ensure that the respective projectile (magic ball being shot at enemy) matches the player's chosen mage class
- [ ] Implement mana reduction by 15 when the player uses the spell attack

### Issue #52: Potions Bought From The Shop

- [ ] Implement the player's inventory where potions can only be in slots 2-4
- [ ] Implement the buying of potions from shops so that they can only buy 5 at the max
- [ ] Make it so that if the player has full mana or health, they shouldn't be able to use a potion
- [ ] Implement the strength potion to only increase player health for a short period of time
- [ ] Allow the player to restore some health and mana (less than max) using the health potion
- [ ] Implement stacking in inventory for the same potions while different potion types have different slots in inventory

### Issue #53: Inventory

- [ ] Implement the slots so that main weapon located in 1st inventory slot
- [ ] Make bought potions take up other (not first) inventory slot
- [ ] Ensure the player can see the inventory bar at the bottom of the screen at all time
- [ ] Ensure that the on-screen player cannot go through or interact with the inventory

### Issue #55: Drawing Start Screen

- [ ] Draw the title screen art to go behind the title screen
- [ ] Draw and implement an intro screen to introduce the goal of the game as well as instructions
- [ ] Implement the screen to trigger after selecting and customizing the mage class

---

## 6. Work Distribution

| Member | Stories owned | Points |
|--------|---------------|--------|
|    Emily    |      #41 Character Movement Visuals and Animation #54 Death Screen #55 Drawing Start Screen         |   9     |
|    Ashley    |      #54 Death Screen #51 Spell Attacks         |   9     |t
|    Rithanya    |    #52 Potions Bought From The Shop #53 Inventory          |   14     |
|    Evan    |      #11 Fighting the Mini Boss #55 Drawing Start Screen         |   9     |

*If the work is not balanced, explain why:*
Rithanya has the most points (14) because the potions and inventory stories (#52 and #53) depend on each other and are easiest for one person to build as a single system. Emily also has three stories because she is doing most of the art. Evan and Ashley have lighter loads, and they will help with integration, testing and reviewing PRs to balance the work.

---

## 7. Stories Split or Deferred

*Did you split any stories that were too large for one sprint, or move stories back to the backlog? List them and say why.*
Things such as implementing the the other bosses were moved and we are kind of finishing up functionality from the previous sprint which is why some UI is being done in this sprint as well as the mini boss as an extension of the enemies.

---

## 8. Retrospective Follow-Through

*Which action items from last sprint's retrospective are part of this sprint's plan, and how? (Sprint 1: write "n/a")*

| Action item | How it shows up in this sprint |
|-------------|--------------------------------|
|       Collaborate before the sprint end date to integrate each system(s) we built      |               We will be combing the different UI screens into the game as well as extensions of the item functionality such as the inventory as well as potions and weapons which all need to be added into the existing version of the current game.                 |

---

## 9. Risks and Dependencies

*What might stop the team from meeting the sprint goal? Which stories depend on others being finished first?*
The biggest risk is integration. Most of this sprint's stories have to work together in the same game, so if one is late it can block the others.

- The art and animation work (#41, #55, #54) needs to be finished early so the team has time to add it to the game.
- The inventory (#53) and potions (#52) depend on each other, since potions have to show up in the inventory slots.
- The mini boss (#11) and spell attacks (#51) both depend on the existing enemy and combat systems working correctly.
- If a dependency is late, members can use temporary placeholder components to keep working, but that leaves less time for final integration and testing.

---

## 10. Checklist

- [ ] Sprint goal written
- [ ] Every committed story meets the Definition of Ready
- [ ] Every story has an owner
- [ ] Board updated: committed stories in the sprint, tasks created
- [ ] Commitment compared to velocity
- [ ] Report committed to `scrum/planning/` via pull request
