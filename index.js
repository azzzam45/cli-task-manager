const fs = require('fs').promises;
const path = require('path');
const readline = require('readline');

const FILE = path.join(__dirname, 'tasks.json');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});


function ask(question) {
  return new Promise((resolve) => {
    rl.question(question, (answer) => resolve(answer));
  });
}

async function loadTasks() {
  try {
    const data = await fs.readFile(FILE, 'utf8');
    const tasks = JSON.parse(data);
    return Array.isArray(tasks) ? tasks : [];
  } catch (error) {
    if (error.code === 'ENOENT') return [];
    console.error('Error reading file:', error.message);
    return [];
  }
}

async function saveTasks(tasks) {
  try {
    await fs.writeFile(FILE, JSON.stringify(tasks, null, 2));
  } catch (error) {
    console.error('Error saving file:', error.message);
  }
}

async function addTask(title) {
  const tasks = await loadTasks();
  const id = tasks.length === 0 ? 1 : Math.max(...tasks.map(t => t.id)) + 1;
  const newTask = { id, title, done: false };
  await saveTasks([...tasks, newTask]);
  console.log(`Task "${title}" added successfully.`);
}

async function listTasks() {
  const tasks = await loadTasks();

  if (tasks.length === 0) {
    console.log('No tasks found.');
    return;
  }

  console.log('Tasks:');
  const lines = tasks.map(({ id, title, done }) => {
    const status = done ? 'Completed' : 'Pending';
    return `${id}. ${title} - ${status}`;
  });

  lines.forEach((line) => console.log(line));
}

async function updateTask(id) {
  const tasks = await loadTasks();
  const task = tasks.find((t) => t.id === id);

  if (!task) {
    console.log(`Task with ID ${id} not found.`);
    return;
  }

  if (task.done){
    task.done = false;
    await saveTasks(tasks);
    console.log(`Task "${task.title}" marked as pending.`);
  } else {
    task.done = true;
  await saveTasks(tasks);
  console.log(`Task "${task.title}" marked as completed.`);
  }
  }

async function deleteTask(id) {
  const tasks = await loadTasks();
  const newTasks = tasks.filter((t) => t.id !== id);

  if (newTasks.length === tasks.length) {
    console.log(`Task with ID ${id} not found.`);
    return;
  }

  await saveTasks(newTasks);
  console.log(`Task with ID ${id} deleted successfully.`);
}

async function main() {
  try {
    console.log('Welcome to the Task Manager!');
    console.log('Commands: add, list, update, delete, exit');

    while (true) {
      const command = await ask('Enter a command: ');

      if (command === 'add') {
        const title = await ask('Enter a task title: ');
        await addTask(title);
      } else if (command === 'list') {
        await listTasks();
      } else if (command === 'update') {
        const id = Number(await ask('Enter a task ID: '));
        await updateTask(id);
      } else if (command === 'delete') {
        const id = Number(await ask('Enter a task ID: '));
        await deleteTask(id);
      } else if (command === 'exit') {
        console.log('Exiting...');
        break;
      } else {
        console.log('Invalid command. Try: add, list, update, delete, exit');
      }
    }
  } catch (error) {
    console.error('Something went wrong:', error.message);
  } finally {
    rl.close();
  }
}

main();
