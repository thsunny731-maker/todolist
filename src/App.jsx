import { useState } from 'react'
import './App.css'
import TeacherLogin from './components/Auth/TeacherLogin'
import StudentSignup from './components/Auth/StudentSignup'
import TodoList from './components/Todo/TodoList'

function App() {
  return (
    <div className="app">
      <h1>할 일 관리 앱</h1>
      <div className="components-preview">
        <TeacherLogin />
        <StudentSignup />
        <TodoList />
      </div>
    </div>
  )
}

export default App
