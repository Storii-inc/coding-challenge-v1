## React Todo List

The goal of this exercise is to create a working todo list app.

To start with, we have a styled todo list that supports adding todos. We also have premade styles for completed todo items. Although there's no working mechanism for "completing" a todo.

## Setup

1. `npm install` - Install dependencies
2. `npm run start-server` - Start local server
3. Open `http://localhost:3003` in browser

## Requirements

1. Fix the spacing between letters in the title, use Browsers Dev Tools to locate the problem
2. Change styles of the TODO List Item Label when the task is done ie add strike through or change color etc.
3. Clicking on a todo item should toggle the "checked" state
4. Checked items should sink to the bottom of the list automatically

## Stretch Goals

1. The todo list state should be saved and loaded from local storage
2. Allow todos to be deleted. When you hover your mouse over a todo, an X should appear on the far right side, clicking the X should remove it from the list.
3. Add timestamps to todos (createdAt, completedAt), these will be used for sorting
  - The active todos should be sorted by createdAt descending
  - The completed todos should be sorted by completedAt ascending
