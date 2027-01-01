import './style.css'
import { supabase } from './supabase.js'

const app = document.querySelector('#app')

app.innerHTML = `
  <h1>My Supabase Todo App</h1>

  <form id="todo-form">
    <input
      id="todo-input"
      type="text"
      placeholder="Enter a task..."
      required
    />

    <button type="submit">Add Todo</button>
  </form>

  <ul id="todo-list"></ul>
  <p id="message"></p>
`

const form = document.querySelector('#todo-form')
const input = document.querySelector('#todo-input')
const list = document.querySelector('#todo-list')
const message = document.querySelector('#message')

async function loadTodos() {
  const { data, error } = await supabase
    .from('todos')
    .select('*')
    .order('created_at', { ascending: false })

  if (error) {
    message.textContent = error.message
    return
  }

  list.innerHTML = ''

  data.forEach(todo => {
    const li = document.createElement('li')
    li.textContent = todo.title
    list.appendChild(li)
  })
}

form.addEventListener('submit', async (event) => {
  event.preventDefault()

  const title = input.value.trim()

  if (!title) return

  const { error } = await supabase
    .from('todos')
    .insert([{ title }])

  if (error) {
    message.textContent = error.message
    return
  }

  input.value = ''
  message.textContent = 'Todo added!'

  await loadTodos()
})

loadTodos()