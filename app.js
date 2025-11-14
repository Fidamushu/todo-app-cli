const fs = require("fs");
const readline = require("readline");

const FILE = "todos.json";

// Make sure file exists
if (!fs.existsSync(FILE)) {
  fs.writeFileSync(FILE, "[]");
}

// Helper functions
function readTodos() {
  return JSON.parse(fs.readFileSync(FILE, "utf8"));
}

function writeTodos(todos) {
  fs.writeFileSync(FILE, JSON.stringify(todos, null, 2));
}

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

function showMenu() {
  console.log(`
1. Add Task
2. View Tasks
3. Exit
`);
  rl.question("Choose an option: ", handleChoice);
}

function handleChoice(choice) {
  let todos = readTodos();

  if (choice === "1") {
    rl.question("Enter new task: ", (task) => {
      todos.push(task);
      writeTodos(todos);
      console.log("✅ Task added!\n");
      showMenu();
    });
  } else if (choice === "2") {
    console.log("\nYour Tasks:");
    if (todos.length === 0) console.log("No tasks yet!\n");
    else todos.forEach((t, i) => console.log(`${i + 1}. ${t}`));
    console.log();
    showMenu();
  } else if (choice === "3") {
    console.log("👋 Goodbye!");
    rl.close();
  } else {
    console.log("❌ Invalid choice!\n");
    showMenu();
  }
}

showMenu();
