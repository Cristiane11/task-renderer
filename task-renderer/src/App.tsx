import "./App.css";

function App() {
	
  type Task = {
    title: string;
    description: string;
    completed: boolean;
  };

  const tasks: Task[] = [];

  const task1: Task = {
    title: "Conquer TypeScript",
    description: "Master the art of TypeScript sorcery",
    completed: false,
  };

  const task2: Task = {
    title: "Vanquish Bugs",
    description: "Embark on a bug-slaying adventure",
    completed: true,
  };

  const task3: Task = {
    title: "Build React Realms",
    description: "Construct kingdoms with the power of React",
    completed: false,
  };

  tasks.push(task1);
  tasks.push(task2);
  tasks.push(task3);

  console.log("Tasks ", tasks);
  return (
    <div>
      {tasks.map((task, index) => (
        <div key={index}>
          <h3>{task.title}</h3>
          <p>{task.description}</p>
          <p>{task.completed ? "Completed" : "Incomplete"}</p>
        </div>
      ))}
    </div>
  );
}

export default App;
