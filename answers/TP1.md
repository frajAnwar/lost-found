# TP1 — Answers

### Q1. How does someone who clones get `node_modules/` back?

After cloning the project, they just need to run `npm install`. It reads the dependencies from `package.json` and installs them in the `node_modules` folder.

### Q2. Which files were left in `src/app/` after the reset, and what do they do?

There were two files:

- `_layout.tsx` handles the app's navigation and shared layout.
- `index.tsx` is the main screen that appears when the app opens.

### Q3. What happens if you put normal text directly inside `<View>`?

React Native shows this error:

`Text strings must be rendered within a <Text> component.`

So, whenever we want to display text, we need to put it inside `<Text>`. `<View>` is used for layout.

### Q4. What is `keyExtractor` used for? What happens if two items have the same ID?

It gives each item in the list a unique key so React can keep track of it. If two items have the same ID, React shows a warning and might update or display the wrong item.

### Q5. What happens to the counter after adding an item? Why do the inputs become empty?

The counter goes from **3 to 4**. The inputs become empty because `setTitle('')` and `setPlace('')` reset their values after the item is added.

### Q6. Why use `setItems([newItem, ...items])` instead of `items.push(newItem)`?

Because we should not directly change React state. `push()` changes the existing array, while `setItems([newItem, ...items])` creates a new array and updates the state. This makes React notice the change and refresh the screen.

### Q7. What appears when the list is empty? Why is that useful?

It shows `0 items reported` and `Nothing reported yet.`. This is useful because the user knows the app is working and that there are simply no items to show.

### Q8. Give one visual difference between the emulator and the browser.

The browser displays the app across a wider desktop screen, while the emulator shows it inside a mobile-sized screen.

### Final 1. What is the difference between props and state?

Props are values passed from a parent component to a child, and the child shouldn't change them. State is data managed inside a component using `useState`. When state changes, the screen updates.

### Final 2. Why does all text need to be inside `<Text>`?

React Native doesn't work like normal HTML. `<View>` is just a container, so we use `<Text>` whenever we want to display words or other text.

### Final 3. Why use `FlatList` instead of writing every card manually?

`FlatList` displays items from an array, so we don't have to create every card ourselves. It also handles scrolling and empty lists, and it performs better with large lists because it doesn't render everything at once.
