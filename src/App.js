import React, { useState, useEffect, useRef } from "react";
import {Container,Row,Col,Form,Button, ListGroup,ListGroupItem,
} from "react-bootstrap";
import "./App.css";

function App() {
  const [tasks, setTask] = useState(() => {
    const savedTasks = JSON.parse(localStorage.getItem("tasks"));
    return Array.isArray(savedTasks) ? savedTasks : [];
  });

  const [newTask, setNewTask] = useState("");
  const [editIndex, setEditIndex] = useState(null);
  const [filter, setFilter] = useState("All");

  const inputRef = useRef(null);

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  useEffect(() => {
    inputRef.current.focus();
  }, []);

  const addTask = () => {
    if (newTask.trim() === "") return;

    if (editIndex !== null) {
      const updatedTasks = [...tasks];
      updatedTasks[editIndex].text = newTask;
      setTask(updatedTasks);
      setEditIndex(null);
    } else {
      setTask([...tasks, { text: newTask, completed: false }]);
    }

    setNewTask("");
    inputRef.current.focus();
  };

  const toggleTask = (index) => {
    const newTasks = [...tasks];
    newTasks[index].completed = !newTasks[index].completed;
    setTask(newTasks);
  };

  const deleteTask = (index) => {
    const newTasks = tasks.filter((_, i) => i !== index);
    setTask(newTasks);

    if (editIndex === index) {
      setEditIndex(null);
      setNewTask("");
    }
  };

  const editTask = (index) => {
    setNewTask(tasks[index].text);
    setEditIndex(index);
    inputRef.current.focus();
  };

  const filteredTasks = tasks.filter((task) => {
    if (filter === "Completed") return task.completed;
    if (filter === "Incomplete") return !task.completed;
    return true;
  });

  return (
    <Container className="todo-container">
      <Row className="justify-content-center">
        <Col xs={12} md={8} lg={6}>
          <h1 className="text-center mb-4">Todo List</h1>
          <Form
            onSubmit={(e) => {
              e.preventDefault();
              addTask();
            }}
          >
            <Form.Group controlId="formNewTask">
              <Form.Control
                ref={inputRef}
                type="text"
                placeholder="Enter a new Task"
                value={newTask}
                onChange={(e) => setNewTask(e.target.value)}
              />
            </Form.Group>

            <Button variant="success" type="submit" className="w-100 mt-3">
              {editIndex !== null ? "Update Task" : "Add Task"}
            </Button>
          </Form>

          {/* Filter Buttons */}
          <div className="filter-buttons mt-4">
            {["All", "Completed", "Incomplete"].map((item) => (
              <Button
                key={item}
                variant={filter === item ? "primary" : "outline-primary"}
                onClick={() => setFilter(item)}
              >
                {item}
              </Button>
            ))}
          </div>

          {/* Task List */}
          <ListGroup className="mt-4">
            {filteredTasks.map((task) => {
              const index = tasks.indexOf(task);

              return (
                <ListGroupItem
                  key={index}
                  className="d-flex justify-content-between align-items-center task-item"
                >
                  <span className={task.completed ? "completed-task" : ""}>
                    {task.text}
                  </span>

                  <div className="task-buttons">
                    <Button
                      variant={task.completed ? "secondary" : "success"}
                      size="sm"
                      onClick={() => toggleTask(index)}
                    >
                      {task.completed ? "Undo" : "Complete"}
                    </Button>

                    <Button
                      variant="warning"
                      size="sm"
                      onClick={() => editTask(index)}
                    >
                      Edit
                    </Button>

                    <Button
                      variant="danger"
                      size="sm"
                      onClick={() => deleteTask(index)}
                    >
                      Delete
                    </Button>
                  </div>
                </ListGroupItem>
              );
            })}
          </ListGroup>

          {filteredTasks.length === 0 && (
            <p className="text-center mt-3">No tasks found.</p>
          )}
        </Col>
      </Row>
    </Container>
  );
}

export default App;
