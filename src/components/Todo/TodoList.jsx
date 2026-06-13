import React from 'react';
import TodoItem from './TodoItem';

export default function TodoList() {
  return (
    <div className="todo-container">
      <h2>할 일 목록</h2>
      <div className="todo-input-group">
        <input type="text" placeholder="새로운 할 일을 입력하세요" />
        <button>추가</button>
      </div>
      <ul className="todo-list">
        <TodoItem text="Firebase 연동하기" />
        <TodoItem text="디자인 입히기" />
      </ul>
    </div>
  );
}
