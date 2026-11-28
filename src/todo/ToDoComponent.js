import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import FilterBar from './components/FilterBar/FilterBar';
import TodoItem from './components/TodoItem/TodoItem';
import Button from '../components/Button/Button';
import { sortTodos } from './utils/sortTodos';
import { getTodos, deleteTodo, clearAllTodos, updateTodo } from './api/todoApi';
import styles from './ToDoComponent.module.scss';

const ToDoComponent = () => { 
    const [todos, setTodos] = useState([]);

    const [filter, setFilter] = useState('all');

    //для живого поиска 
    const [searchQuery, setSearchQuery] = useState('');
    // для сортировки
    const [sortBy, setSortBy] = useState('date-desc');

    const [isLoading, setIsLoading] = useState(true); // состояние загрузки
    const [apiError, setApiError] = useState(''); // ошибка API
    const [deletingId, setDeletingId] = useState(null);
    const [isClearing, setIsClearing] = useState(false);

    const navigate = useNavigate();

    // загружаем список при монтировании
    useEffect(() => {
        let isMounted = true; // флаг для того если вдруг размонтируется до ответа сервера React.StrictMode
        
        const fetchTodos = async () => {
            try {
                setIsLoading(true);
                setApiError('');
                const data = await getTodos();
                if (isMounted) {
                    setTodos(data);  // результат запроса в сотояние
                }
            }
            catch (err) {
                if (isMounted) {
                    setApiError('Cannot load todos. Check server connection.');
                    console.error('Load error:', err)
                }
            }
            finally {
                if (isMounted) {
                    setIsLoading(false);
                }
            }
        };

        fetchTodos();

        //Функция очисти при размонтировании
        return () => { 
            isMounted = false;
        }
     
    }, []);
   
    // удаление todo
    const onDeleteHandler = async (idToRemove) => { 
        try {
            setDeletingId(idToRemove);
            setApiError('');
            const deletedId = await deleteTodo(idToRemove);
            setTodos((prev) => prev.filter(item => item.id !== deletedId));
        }
        catch (err) {
            setApiError('Deleting error!');
            console.error('Deleting error:', err);
        }
        finally { 
            setDeletingId(null);
        }
    }

    // очистка списка 
    const onClearList = async () => { 
        if (todos.length === 0) return;
        try {
            setIsClearing(true);
            setApiError('');
            await clearAllTodos(todos);
            setTodos([]);
        }
        catch (err) {
            setApiError('Error clearing list!');
            console.error('Error clearing list:', err);
        }
        finally { 
            setIsClearing(false);
        }
    }

    // установка флажка выполнения
    const setCompleted= async (event) => { 
        const id = event.target.id;
        const isChecked = event.target.checked;

        // Находим полную задачу в текущем списке, чтобы не потерять name, description и creationDate
        const targetTodo = todos.find((todo) => todo.id === id);
        if (!targetTodo) return;

        // Оптимистично обновляем интерфейс сразу, чтобы чекбокс не «тормозил»
        setTodos(prevTodos => 
            prevTodos.map(todo => 
                todo.id === id 
                  ? { ...todo, completed: isChecked } // Создаем копию нужного объекта с новым значением
                    : todo                                          // Остальные объекты оставляем без изменений
            )
        );

        // отправляем изменния на сервер
        try {
            await updateTodo(id, {...targetTodo, completed: isChecked });
        }
        catch (err) { // если ошибка то откат и заполняем ошибку
            setTodos((prevTodos) =>
                prevTodos.map((todo) =>
                    todo.id === id ? { ...todo, completed: !isChecked } : todo)
            );
            setApiError('Failed to update todo status.');
            console.error('Update error:', err);
        }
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
               
            {/* ошибка api */}
            {apiError && <p className={styles.error}>{apiError}</p>}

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
                                    disabled={deletingId === item.id}
                                    onClick={() => onDeleteHandler(item.id)}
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
                text={isClearing?"Clearing...":"Clear list"}
                disabled={isClearing || todos.length === 0}
            />     
        </div>

    );
}

export default ToDoComponent;