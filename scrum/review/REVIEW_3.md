# Sprint Review Report: Sprint _

*Copy this file into `scrum/review/` using your team's naming format. Fill in every field. Replace the italic guidance with your team's information. Due by 11:59 p.m. on the day of the review.*

---

## 1. Meeting Details

**Date:** 12/4/2026

**Scrum Master:** Ashley Cordova-Quiroga

**Attendees:** Emily Cao, Evan Khanna, Rithanya Saravanan

**Absent:** N/A

**Presenter:** *(one member gives the whole demo)* Ashley Cordova-Quiroga

**Deployed build reviewed:** *(GitHub Pages URL)* https://jmu-cs345.github.io/F26Team2/

**Release PR into `production`:** *(link; merge it before the review begins)* https://github.com/JMU-CS345/F26Team2/pull/49 

---

## 2. Sprint Goal

*Tell the stakeholder whether the sprint delivered what it set out to.*

**The goal we set:** A player is able to enter a dungeon, with enemies attacking it right away. In addition, the player is able to hit back as well. Once enemy is killed, chest is opened with bonus coins and opening a random door to a new room with different enemies. A player is able to see their stats, like health, mana, and coins. We aimed to include an inventory bar, where the user is able to see their weapon of choice and potions. Lastly, we aimed to animate the users walk movements.

**Did we meet it?** *(Yes / Partly / No, and one sentence explaining why)* Partly, we were able to complete the majority of the goal. However, for our combat, we were unable to implement magic spells. Lastly, for our animation, we were unable to get to the goal in time.

_

---

## 3. Committed Items: Done or Not Done

*Done means the item meets every point of your Definition of Done, including "works in the deployed build." There is no "mostly done."*

*The presenter credits the members who built each story during the demo.*

| Issue # | User story | Estimate | Owner | Done? | Built by |
|---------|------------|----------|-------|-------|----------|
|#16|As a player, I want to see my character, health, mana, and SP on screen.|7pts ,6hrs|Emily|Yes|Ashley and Emily|
|#41|As a player, I want to see my character move around the dungeon, interact with objects, and attack enemies.|13pts,9hrs|Emily|Yes|Rithanya|
|#5|As a player, I want to fight enemies using melee or spell attacks.|10 pts, 8 hrs|Rithanya|No|Rithanya|
|#39|As a user, I want to be able to enter a dungeon, see chests and enemies that I can fight, and enter doors to explore different rooms/enemies within the dungeon.|12 pts, 8 hrs|Evan|Yes|Evan and Ashley|
|#40|As a player, I want to take damage and defeat enemies.|10 pts, 9 hrs|Ashley|Yes|Ashley|
|#37| As a player, I want to purchase items from the shop and have the cost deducted from my currency.|1 pt, 2 hrs |Ashley|Yes|Ashley and Rithanya|

---

## 4. Metrics

| | Points |
|---|---|
| Committed |53|
| Completed |43|
| Completion rate | 81% |

**Velocity history:**

| Sprint | Committed | Completed |
|--------|-----------|-----------|
| 1      |4|0|
| 2      |35|27|
| 3      |53|43|
| 4      |           |           |

**Burndown or board snapshot:** *(Attach a screenshot or link)*

**What explains the difference between committed and completed?** Committed is the amount of points we decided initially during sprint planning 3, based on how hard the committed issue. Completed is the total amount of points that were able to be completed based off each acceptance criteria of each issue.

---

## 5. Demo

*For each completed story, list the acceptance criteria and show that each one passed in the deployed build.*

*Presenter: be ready to explain and answer questions about every completed story, including work you didn't build.*

### Issue #16: *OnScreen Visuals*

- [Y]Sketch the player's character and health, mana, and SP bars.(2hr)
- [Y]Sketch the colors and designs for each bar.(2hr)
- [Y]Sketch how the exact numbers will appear when hovering over each bar.(1hr)
- [Y]Review sketches with the team and make changes based on feedback.(1hr)

### Issue #41: *Character Movement Visuals and Animation*

- [N]Sketch the character's movement animations for all four directions.(3hr)
- [Y]Sketch the character's attacking animation.(2hr)
- [Y]Sketch how chests and doors look when opened and closed.(2hr)
- [Y]Sketch enemy movement and attack animations.(1hr)
- [Y]Review the sketches with the team and make adjustments.(1hr)

### Issue #5: *Dungeon Combat System*

- [N]Implement spell attacks based on the selected mage class(3hr)
- [Y]Implement melee attacks using the sword.(2hr)
- [Y]Implement enemy attacks and damage to the player.(2hr)
- [N]Test spell and melee attacks(1hr)

### Issue #39: *Dungeon*

- [Y]Create the dungeon layout with two doors when entering. (2hr)
- [Y]Implement randomly placed chests throughout dungeon rooms.(2hr)
- [Y]Add enemies to rooms that attack the player.(2hr)
- [Y]Implement door transitions between rooms and unlock doors after enemies are defeated(1hr)
- [Y]Test room generation, doors, enemies, and chest placement.(1hr)

### Issue #40: *Enemies*

- [Y]Implement enemy attacks without movement.(3hr)
- [Y]Make enemy attacks damage the player.(2hr)
- [Y]Implement the ability for players to damage enemies.(2hr)
- [Y]Add a 50/50 chance for enemies to drop items.(1hr)
- [Y]Test enemy attacks, damage, and item drops.(1hr)

### Issue #37: *Currency*

- [Y]Implement the starting 100 coins, display the currency, and deduct coins when purchasing items.(1hr)
- [Y]Implement the 30% coin deduction when the player dies and test the currency system.(1hr)

---

## 6. Incomplete Work

*What happens to each item that is not done? Return it to the backlog and re-estimate it, even if the estimate stays the same. (Sprint 4: write "n/a")*

| Issue # | What remains | New estimate | Back in backlog? |
|---------|--------------|--------------|------------------|
|#41|Sketch the character's movement animations for all four directions|6pts, 4 hours|Yes|
|#5|Implement spell attacks based on the selected mage class and Test spell and melee attacks|8ptt, 5.5 hours|Yes|

---

## 7. Stakeholder Feedback

*Record what the instructor said: what they liked, what should change, and any new priorities. (Sprint 4: write "n/a")*
The stakeholder said everything looked good, that he was satisfied with the progress and work we have been implementing. He emphasized to not add big items for our next sprint, however, to focus on adding the player animation since we have the drawing complete. Stakeholder also emphasized how most of our animation seems complete.

---

## 8. Backlog Changes

*How did the backlog change in response to the feedback? (Sprint 4: write "n/a")*

**New stories added:** 2, the characters animation was added back into the backlog since we were unable to get to it and then implementing spell attacks.

**Priorities changed:** None

**Stories removed:** None

**If no change was needed, why not?** New issues were implemented into the backlog to cover the unfinished issues.

---

## 9. Quality

*Give the stakeholder an honest picture of the build's quality.*

**CI status on `production`:** *Passing

**Number of specs:** 53 specs, 0 failure

**Known bugs in the deployed build:** None

---

## 10. Checklist

- [Y] Demo given from the deployed GitHub Pages build
- [Y] Demo given by one presenter, crediting the members who built each story
- [Y] Release PR merged before the review begins
- [Y] Every committed item marked Done or Not Done
- [Y] Every item marked Done has all its acceptance criteria checked in section 5
- [Y] Metrics filled in, with the committed/completed difference explained
- [Y] Stakeholder feedback recorded (Sprint 4: n/a)
- [Y] Backlog updated, or the reason no change was needed explained (Sprint 4: n/a)
- [Y] Report committed to `scrum/review/` via pull request by 11:59 p.m. on the day of the review
