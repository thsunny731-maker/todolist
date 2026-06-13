import React from 'react';

export default function TodoItem({ text }) {
  return (
    <li className="todo-item">
      <span>{text}</span>
      <div className="actions">
        <button className="edit-btn">수정</button>
        <button className="delete-btn">삭제</button>
      </div>
    </li>
  );
}
