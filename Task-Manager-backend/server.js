/*
* ======================================
* Node.js, Express, & MySQL Backend
* ======================================
*
* This is your new backend server.
* You will run this in a separate terminal from your React app.
*
* See `backend-setup-guide.md` for setup instructions.
*
*/
import express from 'express';
import mysql from 'mysql2/promise';
import cors from 'cors';
import 'dotenv/config'; // Make sure to install dotenv: npm install dotenv

const app = express();
const port = process.env.PORT || 3001;

// --- Middleware ---
// Enable CORS (Cross-Origin Resource Sharing) so your
// React app (on localhost:5173) can talk to this server (on localhost:3001)
app.use(cors());
// Enable built-in JSON parsing
app.use(express.json());

// --- MySQL Connection Pool ---
// The pool manages connections to your database.
// It gets connection details from your .env file.
let db;
try {
  db = mysql.createPool({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
  });
  console.log("Successfully connected to the MySQL database.");
} catch (error) {
  console.error("Error creating MySQL connection pool:", error);
  process.exit(1); // Exit if we can't connect to the DB
}


// --- API Endpoints (Routes) ---

// GET /api/tasks
// Fetches all tasks from the database
app.get('/api/tasks', async (req, res) => {
  try {
    // Note: We are not ordering here, but you could add "ORDER BY createdAt DESC"
    const [rows] = await db.query('SELECT * FROM tasks');
    res.json(rows);
  } catch (err) {
    console.error("Error fetching tasks:", err);
    res.status(500).json({ error: 'Failed to fetch tasks' });
  }
});

// POST /api/tasks
// Creates a new task in the database
app.post('/api/tasks', async (req, res) => {
  const { name, priority } = req.body;
  if (!name || !priority) {
    return res.status(400).json({ error: 'Task name and priority are required' });
  }

  try {
    const [result] = await db.query(
      'INSERT INTO tasks (name, priority, completed) VALUES (?, ?, ?)',
      [name, priority, false]
    );
    
    // Get the new task (including its new ID and timestamp) to send back
    const [newTask] = await db.query('SELECT * FROM tasks WHERE id = ?', [result.insertId]);
    res.status(201).json(newTask[0]);
  } catch (err) {
    console.error("Error creating task:", err);
    res.status(500).json({ error: 'Failed to create task' });
  }
});

// PUT /api/tasks/:id
// Updates a task (used for toggling completion)
app.put('/api/tasks/:id', async (req, res) => {
  const { id } = req.params;
  const { completed } = req.body; // Only expecting 'completed' status

  if (typeof completed !== 'boolean') {
    return res.status(400).json({ error: 'Invalid "completed" status' });
  }

  try {
    await db.query(
      'UPDATE tasks SET completed = ? WHERE id = ?',
      [completed, id]
    );
    
    // Get the updated task to send back
    const [updatedTask] = await db.query('SELECT * FROM tasks WHERE id = ?', [id]);
    if (updatedTask.length === 0) {
      return res.status(404).json({ error: 'Task not found' });
    }
    res.json(updatedTask[0]);
  } catch (err) {
    console.error(`Error updating task ${id}:`, err);
    res.status(500).json({ error: 'Failed to update task' });
  }
});

// DELETE /api/tasks/:id
// Deletes a task from the database
app.delete('/api/tasks/:id', async (req, res) => {
  const { id } = req.params;

  try {
    const [result] = await db.query('DELETE FROM tasks WHERE id = ?', [id]);
    
    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'Task not found' });
    }
    
    // Send a 204 No Content response, or a success message
    res.status(200).json({ message: 'Task deleted successfully' });
  } catch (err) {
    console.error(`Error deleting task ${id}:`, err);
    res.status(500).json({ error: 'Failed to delete task' });
  }
});


// --- Start the Server ---
app.listen(port, () => {
  console.log(`Backend server is running on http://localhost:${port}`);
});
