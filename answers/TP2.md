# TP2 — Answers

### Q1. Why is there a red underline under `STARTER_ITEMS`?

TypeScript complains because the `claimed` property is missing. We added `claimed: boolean` to the `Item` type in `types.ts`, so every item in `STARTER_ITEMS` now needs to have that property. For example, we can set it to `false`.

### Q2. What do the counter and footer show? Where does the footer text come from?

The counter shows:

`3 items reported · 2 still waiting for their owner`

The footer shows:

`Running on android`

The platform name comes from `Platform.OS`, which tells us whether the app is running on Android or iOS.

### Q3. How does the home screen get the items added in `add.tsx`?

Both screens use the same `ItemsContext` through the `useItems()` hook. When we add an item, the context gets updated, so the home screen receives the new list and updates automatically.

### Q4. How does `item/[id].tsx` know which item to display?

It uses `useLocalSearchParams` to get the item's ID from the URL. Then `items.find(...)` searches the shared list and gets the item with that ID.

### Q5. What happens after toggling the switch? What would it look like on an iPhone?

The card becomes faded (`opacity: 0.6`) and shows `✓ Claimed`. The number of items still waiting for their owner goes down by one.

On an iPhone, the switch uses the normal iOS green toggle (`UISwitch`).

### Q6. 
/item/999 shows This item does not exist (anymore). and a Back to the list link.

No confirmation dialog appears in the browser when clicking Remove this item, because Alert.alert only works on a phone/emulator.
