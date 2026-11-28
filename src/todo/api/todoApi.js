import axiosInstance from '../../api/axiosInstance';

// получить список всех todo (GET /todos)
export const getTodos = async () => {
    const response = await axiosInstance.get('todos');
    return response.data;
};

// получение задачи по id
export const getTodoById = async (id) => {
    const response = await axiosInstance.get(`todos/${id}`);
    return response.data;
};

// создание новой задачи (POST /todos)
export const createTodo = async (todoData) => {
    const response = await axiosInstance.post('todos', todoData);
    return response.data;
};

// обновление задачи (PATCH /todos) 
export const updateTodo = async (id, updates) => { 
    const response = await axiosInstance.put(`todos/${id}`, updates);
    return response.data; 
}

// удаление (DELETE /todos)
export const deleteTodo = async (id) => { 
    await axiosInstance.delete(`todos/${id}`);
    return id;
}

// очистка списка
export const clearAllTodos = async (todos) => { 
    // Создаем массив промисов на удаление каждой задачи
    const deletePromises = todos.map((todo) => axiosInstance.delete(`todos/${todo.id}`));
    // ждем пока сервер удалит их все одновременно
    await Promise.all(deletePromises);
}
