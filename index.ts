// Task class
class Task {
    id: number;
    title: string;
    description: string;
    completed: boolean;

    constructor(id: number, title: string, description: string) {
        this.id = id;
        this.title = title;
        this.description = description;
        this.completed = false; // default value
    }
}

// TaskManager class
class TaskManager {
    private tasks: Task[] = [];

    // Add a new task
    addTask(task: Task): void {
        this.tasks.push(task);
        console.log(`Task added: ${task.title}`);
    }

    // Get task by ID
    getTaskById(id: number): Task | undefined {
        return this.tasks.find(task => task.id === id);
    }

    // Mark task as complete
    markTaskComplete(id: number): void {
        const task = this.getTaskById(id);
        if (task) {
            task.completed = true;
            console.log(`Task marked as complete: ${task.title}`);
        } else {
            console.log(`Task with ID ${id} not found.`);
        }
    }

    // List all tasks
    listAllTasks(): void {
        console.log("\nTask List:");
        this.tasks.forEach(task => {
            console.log(
                `ID: ${task.id}, Title: ${task.title}, Completed: ${task.completed}`
            );
        });
    }
}

// --- Demonstration ---

// Instantiate TaskManager
const taskManager = new TaskManager();

// Add tasks
const task1 = new Task(1, "Study TypeScript", "Learn classes and interfaces");
const task2 = new Task(2, "Build Project", "Create a task manager app");
const task3 = new Task(3, "Exercise", "Go for a run");

taskManager.addTask(task1);
taskManager.addTask(task2);
taskManager.addTask(task3);

// List all tasks
taskManager.listAllTasks();

// Mark some tasks as complete
taskManager.markTaskComplete(2);
taskManager.markTaskComplete(3);

// List all tasks again to verify
taskManager.listAllTasks();