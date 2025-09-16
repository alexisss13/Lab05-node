//Importamos express, dotenv y db.js
import express from 'express'
import dotenv from 'dotenv'
import connectToDB from './database/db.js'
import { Todo } from './models/todo.models.js'

dotenv.config()

const app = express()

//Cambiamos el puerto
const PORT = process.env.PORT || 4000

//Middleware
app.use(express.json())
connectToDB()

//Todo API
app.get('/get', async (req, res) => {
  try {
    const result = await Todo.find()
    res.send({
      success: true,
      message: 'Todos Lists Retreived successfully',
      data: result,
    })
  } catch (error) {
    res.send({
      success: false,
      message: 'Failed to Retreived Todo Lists successfully',
      data: result,
    })
  }
})

app.post('/create-todo', async (req, res) => {
  const todoDetails = req.body
  try {
    const result = await Todo.create(todoDetails)
    res.send({
      success: true,
      message: 'Todo Created successfully',
      data: result,
    })
  } catch (error) {
    res.send({
      success: false,
      message: 'Failed to create Todo',
      data: result,
    })
  }
})

app.get('/:todoId', async (req, res) => {
  const todoId = req.params.todoId
  try {
    const result = await Todo.findById(todoId)
    res.send({
      success: true,
      message: 'Todo Retrieved successfully',
      data: result,
    })
  } catch (error) {
    res.send({
      success: false,
      message: 'Failed to retrieve Todo',
      data: result,
    })
  }
})

app.patch('/:todoId', async (req, res) => {
  const todoId = req.params.todoId
  const updatedTodo = req.body
  try {
    const result = await Todo.findByIdAndUpdate(todoId, updatedTodo, {
      new: true,
    })
    res.send({
      success: true,
      message: 'Todo Updated successfully',
      data: result,
    })
  } catch (error) {
    res.send({
      success: false,
      message: 'Failed to Update The Todo',
      data: result,
    })
  }
})

app.delete('/delete/:todoId', async (req, res) => {
  try {
    await Todo.findByIdAndDelete(req.params.todoId)
    res.send({
      success: true,
      message: 'Todo Deleted successfully',
      data: null,
    })
  } catch (error) {
    res.send({
      success: false,
      message: 'Todo Deleted successfully',
      data: null,
    })
  }
})

//Establecemos la ruta raíz
app.get('/', (req, res) => {
  res.send({
    success: true,
    message: 'Server is Active',
  })
})

//Hacemos un llamado al puerto y corremos allí el servidor
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`)
})
