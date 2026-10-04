To-Do List Web Application

A simple and interactive To-Do List web application built using
HTML, CSS, and JavaScript.
The application allows users to add, edit, complete, and delete tasks
while keeping tasks saved in the browser using Local Storage.

🚀 Features
- Add new tasks
- Edit existing tasks
- Delete tasks
- Mark pending tasks as completed
- Separate Pending Tasks and Completed Tasks sections
- Display the number of pending and completed tasks
- Show the date and time when a task was added
- Save tasks using browser localStorage
- Display helpful empty-state messages when there are no tasks
- Prevent empty tasks from being added

🛠️ Technologies Used
- HTML5 -- Structure of the application
- CSS3 -- Styling, layout, colors, and responsive sections
- JavaScript -- Task management and application logic
- Local Storage API -- Persistent storage of tasks in the browser



📌 How It Works
1. Add a Task
Enter a task in the input field and click the Add button.
The JavaScript creates a task object containing:
- Task text
- Completion status
- Creation date and time
The task is then stored in localStorage.
2. Pending Tasks
New tasks are initially added as pending tasks.
Each pending task has:
- Edit button
- Delete button
- Complete button
3. Complete a Task
Clicking Complete changes the task's completed value to true and
moves the task into the Completed Tasks section.
4. Edit a Task
Click Edit to replace the task text with an input field.
After entering the updated task, click Save to store the changes.
5. Delete a Task
Clicking Delete removes the selected task from the task array and
updates localStorage.
6. Task Counters
The application automatically counts:
- Pending tasks
- Completed tasks
The counters are updated whenever the task list changes.


💾 Data Persistence
The project uses the browser's Local Storage API, so tasks remain
available even after refreshing or reopening the page in the same
browser.
Tasks are stored as JSON data under the key:
"tasks"

🎨 UI & Design
The interface uses:
- A blue-themed color palette
- A navigation/header section
- Separate pending and completed task containers
- Rounded borders
- Simple buttons and input fields
- Flexbox for arranging the task sections

▶️ How to Run
1. Download or clone this repository.
2. Make sure index.html, style.css, and first.js are in the same
   folder.
3. Open index.html in a web browser.
4. Start adding tasks.
For development, you can also open the project folder in VS Code and
use a local development extension such as Live Server.

🧠 JavaScript Concepts Used
This project demonstrates practical use of:
- DOM selection
- Event listeners
- Functions
- Arrays
- Objects
- forEach()
- filter()
- Conditional statements
- Dynamic HTML element creation
- localStorage
- JSON parsing and stringification
- Date and time handling
- Array methods such as push() and splice()
🔮 Possible Future Improvements
Some features that could be added later:
- Undo completed tasks
- Clear all completed tasks
- Search and filter tasks
- Task priorities
- Due dates and reminders
- Categories/tags
- Dark mode
- Better mobile responsiveness
- Drag-and-drop task ordering


👩‍💻 Author
Aastha Singh
B.Tech CSE (Data Science)
