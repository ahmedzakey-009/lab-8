const express = require('express');
const mongoose = require('mongoose');

const app = express();
app.use(express.json());

mongoose.connect(process.env.MONGO_URL)
  .then(() => console.log('Connected to MongoDB'))
  .catch(err => console.error(err));

const Task = mongoose.model('Task', new mongoose.Schema({
  id: Number,
  name: String,
  status: String
}));

app.get('/tasks', async (req, res) => {
  const tasks = await Task.find();
  res.json(tasks);
});

app.listen(3000, () => console.log('App running on port 3000'));