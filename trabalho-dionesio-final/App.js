import React, { useState } from 'react';
import HomeScreen from './screens/HomeScreen';
import AddTaskScreen from './screens/AddTaskScreen';
import TaskDetailScreen from './screens/TaskDetailScreen';
import CompletedScreen from './screens/CompletedScreen';
import ProfileScreen from './screens/ProfileScreen';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState('Home');
  const [screenParams, setScreenParams] = useState({});
  const [tasks, setTasks] = useState([
    { id: '1', title: 'Estudar React Native', description: 'Revisar hooks e navegação', category: 'Estudo', priority: 'Alta', completed: false, createdAt: new Date().toISOString() },
    { id: '2', title: 'Fazer compras', description: 'Leite, ovos, pão', category: 'Pessoal', priority: 'Média', completed: false, createdAt: new Date().toISOString() },
    { id: '3', title: 'Reunião de projeto', description: 'Apresentar progresso da sprint', category: 'Trabalho', priority: 'Alta', completed: true, createdAt: new Date().toISOString() },
  ]);

  const navigate = (screen, params = {}) => {
    setCurrentScreen(screen);
    setScreenParams(params);
  };

  const addTask = (task) => {
    setTasks(prev => [...prev, { ...task, id: Date.now().toString(), completed: false, createdAt: new Date().toISOString() }]);
  };

  const completeTask = (id) => {
    setTasks(prev => prev.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  };

  const deleteTask = (id) => {
    setTasks(prev => prev.filter(t => t.id !== id));
  };

  const editTask = (updatedTask) => {
    setTasks(prev => prev.map(t => t.id === updatedTask.id ? updatedTask : t));
  };

  const props = { navigate, tasks, addTask, completeTask, deleteTask, editTask, ...screenParams };

  switch (currentScreen) {
    case 'Home': return <HomeScreen {...props} />;
    case 'AddTask': return <AddTaskScreen {...props} />;
    case 'TaskDetail': return <TaskDetailScreen {...props} />;
    case 'Completed': return <CompletedScreen {...props} />;
    case 'Profile': return <ProfileScreen {...props} />;
    default: return <HomeScreen {...props} />;
  }
}
