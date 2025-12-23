import { useState } from 'react'
import './App.css'

const initialTasks = [
  { id: 1, task: 'Cook food', status: 'todo' },
  { id: 2, task: 'Study React', status: 'todo' },
  { id: 3, task: 'Build Kanban', status: 'progress' },
  { id: 4, task: 'Sleep', status: 'done' },
]

function App() {
  const [tasks, setTasks] = useState(initialTasks)
  const [input, setInput] = useState('')
  const [isDragOver, setisDragOver] = useState(false);
  function handleAdd(e) {
    e.preventDefault()
    if (!input.trim()) return
    setTasks([
      ...tasks,
      { id: Date.now(), task: input, status: 'todo' },
    ])
    setInput('')
  }

  function moveTask(id, newStatus) {
    setTasks(tasks.map(t =>
      t.id === id ? { ...t, status: newStatus } : t
    ))
  }

  function TaskList({ title, status }) {
    return (
      <div
        className={`
          w-80 min-h-[260px] rounded-xl p-4 transition bg-white `
        }
        onDragOver={e =>{ e.preventDefault();
           setisDragOver(true)}}
        onDrop={e => {moveTask(Number(e.dataTransfer.getData('id')), status)
          setisDragOver(false)}
        }
      >
        <h2 className="text-lg font-semibold text-center mb-4">{title}</h2>

        <div className="space-y-3">
          {tasks
            .filter(t => t.status === status)
            .map(t => (
              <div
                key={t.id}
                draggable
                onDragStart={e => e.dataTransfer.setData('id', t.id) }
                className={`bg-white rounded-md px-3 py-2 shadow-sm cursor-grab active:cursor-grabbing ${isDragOver ? 'opacity-25' : 'opacity-100'} `}
              >
                {t.task}
              </div>
            ))}
        </div>
      </div>
    )
  }

  return (
    <div className="bg-slate-100 min-h-screen w-full">

      {/* Header */}
      <div className="pt-14 pb-10 flex justify-center">
        <div className="rounded-xl bg-white px-8 py-5 shadow-sm">
          <h1 className="text-xl font-medium text-slate-800">Todo Kanban</h1>
        </div>
      </div>


      <div className="flex justify-center">
        <form
          onSubmit={handleAdd}
          className="bg-white rounded-xl p-5 w-[320px] shadow-sm"
        >
          <label className="block mb-2 text-sm text-gray-600">Add your task</label>
          <input
            value={input}
            onChange={e => setInput(e.target.value)}
            className="w-full border border-gray-300 rounded-md px-3 py-2"
          />
          <div className="flex justify-center mt-4">
            <button className="px-4 py-1.5 rounded-md text-sm bg-slate-700 text-white hover:bg-slate-800">
              Submit
            </button>
          </div>
        </form>
      </div>

      {/* Kanban */}
      <div className="mt-16 flex justify-center">
        <div className="flex gap-6">
          <TaskList title="TASK" status="todo" />
          <TaskList title="IN PROGRESS" status="progress" />
          <TaskList title="DONE" status="done" />
        </div>
      </div>

    </div>
  )
}

export default App
