import React, {useState, useEffect} from "react";
//include images into your bundle
import rigoImage from "../../img/rigo-baby.jpg";

//create your first component
const Home = () => {
	const [task, setTask] = useState("");
	const [taskList, setTaskList] =useState([]);

	const createUser = async () => {
		await fetch ("https://playground.4geeks.com/todo/users/Joseph",
			{
			method:"POST",
			headers: {
				"Content-Type": "application/json"
			},
			body: JSON.stringify([])
		});
	};
	const loadTask = async () => {
		const response = await fetch(
		"https://playground.4geeks.com/todo/users/Joseph"	
		);
		const data =await response.json();
		setTaskList(data.todos);
	};

	useEffect (() => {
		createUser().then (() => loadTask ());
	}, []);

	const addTask =  () => {
		if (task.trim() === "") return;
		fetch ("https://playground.4geeks.com/todo/todos/Joseph",
			{
				method: "POST",
				body: JSON.stringify({
					label:task,
					is_done: false
				}),
				headers: {
					"Content-Type": "application/json"
				}
			} )
			.then(resp => {
				console.log(resp.ok);
				console.log(resp.status);
				return resp.json();
			})
		.then(data =>{
		console.log(data);
		setTask("");
		loadTask();
		})
		.catch(error => {
		console.log(error);
		});
	};
	const deleteTask = async (taskId) => {
		await fetch (
		`https://playground.4geeks.com/todo/todos/${taskId}`,
		{
			method: "DELETE"
		}	
		);
		loadTask ();
	};
	const clearAllTask = async () => {
		await fetch (
		"https://playground.4geeks.com/todo/users/Joseph",
		{
			method: "DELETE"
		}	
		);
	await createUser ();
	loadTask();
    };
	return(
		<div className="todo-container">
		<h1 className="todo-title text-center"> To-Do List</h1>
		<div className="todo-card shadow-lg p-4" style={{width: "400px" }}> 
		<input
		type="text"
		value={task}
		placeholder="What needs to be done?"
		className="form-control mb-2"
		onChange={(e) => setTask (e.target.value)}
		onKeyUp={(e) =>{
			if (e.key === "Enter") addTask ();
		}}
		/>
		{taskList.length ===0 && <p className="text-center text-muted"> No tasks yet</p>}
		<div className="task-list">
			{taskList.map((task) => (
			<div 
			key= {task.id} 
			className="task-item d-flex justify-content-between align-items-center mb-2 p-2 rounded shadow-sm">
			<span>{task.label}</span>
			<button className="btn btn-sm btn-danger btn-delete" onClick={() => deleteTask(task.id)}>
				Delete
			</button>
			</div>
			))}
			</div>

			<p className="text-muted mt-3 text-center">
				{taskList.length} {taskList.length === 1 ? "task" : "tasks" } left
			</p>
		
	<button
	 className="btn btn-warning w-100 mt-2" onClick= {clearAllTask}>
		Clear All Tasks
		</button>
		</div>
		</div>
		);
	};

export default Home;