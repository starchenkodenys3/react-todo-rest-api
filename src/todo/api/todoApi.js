import axios from 'axios';

const api = axios.create({
    baseURL: 'http://localhost:3030/',
    headers: {
        'Content-Type': 'application/json',
    },
});

// получить список всех todo (GET /todos)
export const getTodos = async () => {
    const response = await api.get('todos');
    return response.data;
};

// создание новой задачи (POST /todos)
export const createTodo = async (todoData) => {
    const response = await api.post('todos', todoData);
    return response.data;
};

// обновление задачи (PATCH /todos) 
export const updateTodo = async (id, updates) => { 
    const response = await api.patch(`todos/${id}`, updates);
    return response.data; 
}

// удаление (DELETE /todos)
export const deleteTodo = async (id) => { 
    await api.delete(`todos/${id}`);
    return id;
}

// очистка списка
export const clearAllTodos = async (todos) => { 
    // Создаем массив промисов на удаление каждой задачи
    const deletePromises = todos.map((todo) => api.delete(`todos/${todo.id}`));
    // ждем пока сервер удалит их все одновременно
    await Promise.all(deletePromises);
}
