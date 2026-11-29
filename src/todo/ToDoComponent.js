import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import FilterBar from './components/FilterBar/FilterBar';
import TodoItem from './components/TodoItem/TodoItem';
import Button from '../components/Button/Button';
import { sortTodos } from './utils/sortTodos';
import { getTodos, deleteTodo, clearAllTodos, updateTodo } from './api/todoApi';
import styles from './ToDoComponent.module.scss';

const ToDoComponent = () => {  
    const queryClient = useQueryClient();  
    const navigate = useNavigate();

    // фильтр 
    const [filter, setFilter] = useState('all');
    //для живого поиска 
    const [searchQuery, setSearchQuery] = useState('');
    // для сортировки
    const [sortBy, setSortBy] = useState('date-desc');

    // для загрузки
    const {
        data: todos = [],
        isLoading,
        isError,
        error
    } = useQuery(
        {
            queryKey: ['todos'],
            queryFn: getTodos
        }
    );

    const deleteMutation = useMutation({
        mutationFn: (idToRemove) => deleteTodo(idToRemove),
        onSuccess: () => queryClient.invalidateQueries({ queryKey: ['todos'] })
    });

    const clearListMutation = useMutation({
        mutationFn: (removeList) => clearAllTodos(removeList),
        onSuccess: () => queryClient.invalidateQueries({ queryKey: ['todos'] })
    });

    // очистка списка
    const onClearList = () => { 
        if (todos.length > 0) {
            clearListMutation.mutate(todos);
        }
    }

    // с Optimistic UI
    const toggleMutation = useMutation({
        mutationFn: (updatedTodo) => updateTodo(updatedTodo.id, updatedTodo),
        // срабатывает до отправки запроса на сервер
        onMutate: async (updatedTodo) => { 
            // Отменяем текущие фоновые перезагрузки списка, чтобы они не перезаписали наше оптимистичное изменение
            await queryClient.cancelQueries({ queryKey: ['todos'] });

            // Сохраняем снимок предыдущего кэша на случай ошибки
            const previousTodos = queryClient.getQueryData(['todos']);

            // Мгновенно обновляем задачу прямо в кэше React Query
            queryClient.setQueryData(['todos'], (oldTodos = []) =>
                oldTodos.map((todo) =>
                    todo.id === updatedTodo.id ? updatedTodo : todo
                )
            );

            // Возвращаем снимок в контекст (он попадет в третий аргумент onError)
            return { previousTodos };
        },
        // Срабатывает, если сервер вернул ошибку
        onError: (err, updatedTodo, context) => { 
            // Откатываем кэш к сохраненному снимку
            if (context?.previousTodos) { 
                queryClient.setQueryData(['todos'], context.previousTodos);
            }
            console.error('Update error:', err);
        },
        // Срабатывает в любом случае после завершения (успех или ошибка)
        onSettled: () => {
            // Помечаем кэш устаревшим, чтобы подтянуть актуальные данные с сервера
            queryClient.invalidateQueries({ queryKey: ['todos'] });
        },
    })

    // установка флажка выполнения
    const setCompleted= (event) => { 
        const id = event.target.id;
        const isChecked = event.target.checked;

        // Находим полную задачу в текущем списке, чтобы не потерять name, description и creationDate
        const targetTodo = todos.find((todo) => todo.id === id);
        if (!targetTodo) return;

        toggleMutation.mutate({ ...targetTodo, completed: isChecked });
    };

    // фильтрация 
    const filteredTodos = todos.filter((todo) => {
        // по состоянию
        const matchesStatus = (filter === 'all') ||
            (filter === 'active' && !todo.completed) ||
            (filter === 'completed' && todo.completed); 

        // по строке
        const matchesQuery = todo.name
            .toLowerCase()
            .includes(searchQuery.toLowerCase().trim());

        return matchesStatus && matchesQuery;
    });

    // сортировочка
    const sortedTodos = sortTodos(filteredTodos, sortBy);
    const mutationError = deleteMutation.error ||
        clearListMutation.error || toggleMutation.error;

    return (
        <div className={styles.container}> 

            <div className={styles.header}>
                <h1 className={styles.appTitle}>My Tasks</h1>
            </div>

            {/* область фильтра */}
            <FilterBar filter={filter}
                onFilterChange={setFilter}
                onSearchChange={setSearchQuery}
                sortBy={sortBy}
                onSortChange={setSortBy}
            />

            {/* счетчик */}
            <p className={styles.counter}>Elements count: {todos.length}</p>

            <Button className={styles.addNewButton}
                type="button"
                text="Add new"
                onClick={()=> navigate('/tasks/new')}
                disabled={isLoading}
            /> 
               
            {/* ошибки api */}
            {isError && <p className={styles.error}>Loading error:{error.message}</p>}
            {mutationError && <p className={styles.error}>{mutationError.message}</p>}

            {/* список задач */}
            {isLoading ? (
                <p className={styles.loading}>Loading todos....</p>
            ) : (   
                <ul className={styles.list}>
                    {(sortedTodos.length > 0) ? (
                        sortedTodos.map((item, index) => (
                        <TodoItem key={item.id} item={item}
                            onChangeComplete={setCompleted}
                            isHighlited={index % 2 !== 0}>
                                <Button className={styles.editButton}
                                    text="✏️"
                                    onClick={() => navigate(`/tasks/${item.id}/edit`)}
                                    title="Edit"
                                /> 
                                <Button className={styles.deleteButton}
                                    text="🗑️"
                                    disabled={deleteMutation.isPending && deleteMutation.variables === item.id}
                                    onClick={() => deleteMutation.mutate(item.id)}
                                    title="Delete"
                                />
                        </TodoItem>
                        ))
                    ) : (
                       <li className={styles.empty}>
                            {todos.length > 0 ? "Elements not found..." : "List is empty..."}
                        </li>
                        )
                    }
                </ul>
                )}
            {/* кнопка очистки */}
            <Button className={styles.button}
                onClick={onClearList}
                text={clearListMutation.isPending?"Clearing...":"Clear list"}
                disabled={clearListMutation.isPending || todos.length === 0}
            />     
        </div>

    );
}

export default ToDoComponent;