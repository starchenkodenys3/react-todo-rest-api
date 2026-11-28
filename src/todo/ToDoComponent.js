import { useState, useEffect } from 'react';
import FilterBar from './components/FilterBar/FilterBar';
import TodoItem from './components/TodoItem/TodoItem';
import Button from '../components/Button/Button';
import TodoForm from './components/TodoForm/TodoForm';
import { useTheme } from '../hooks/useTheme';
import { sortTodos } from './utils/sortTodos';
import { getTodos, createTodo, deleteTodo, clearAllTodos, updateTodo } from './api/todoApi';
import styles from './ToDoComponent.module.scss';

const ToDoComponent = () => { 
    const { theme, toggleTheme } = useTheme();  // тема

    const [todos, setTodos] = useState([]);

    const [filter, setFilter] = useState('all');

    //для живого поиска 
    const [searchQuery, setSearchQuery] = useState('');
    // для сортировки
    const [sortBy, setSortBy] = useState('date-desc');

    const [isLoading, setIsLoading] = useState(true); // состояние загрузки
    const [apiError, setApiError] = useState(''); // ошибка API
    const [isSubmitting, setIsSubmitting] = useState(false); // флаг для блокировки кнопки добавления пока идет запрос
    const [deletingId, setDeletingId] = useState(null);
    const [isClearing, setIsClearing] = useState(false);

    // состояния для формы
    const [isFormOpen, setIsFormOpen] = useState(false);
    const [editingTodo, setEditingTodo] = useState(null);  // объект для редактирования (null) - новый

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

    // ФОРМА begin
    // нажатие "Add new"
    const handleOpenCreateForm = () => {
        setEditingTodo(null);
        setIsFormOpen(true);
    }

    // нажатие "Edit" на задаче 
    const handleOpenEditForm = (todo) => { 
        setEditingTodo(todo);
        setIsFormOpen(true);
    }

    // нажатие "Cancel" в форме или при завершении сохранения
    const handleCloseForm = () => { 
        setIsFormOpen(false);
        setEditingTodo(null);
    }

    // сохранение формы
    const handleSaveTodo = async (formData) => {
        try {
            setIsSubmitting(true);
            setApiError('');

            if (editingTodo) { // редактировние
                const updatedTodo = await updateTodo(editingTodo.id, formData);
                setTodos((prev) => 
                    prev.map((item) => (item.id === editingTodo.id ? updatedTodo : item))
                );
            }
            else { // создание 
                const newTodoPayload = {
                    ...formData,
                    creationDate: new Date().toISOString()
                };
                const createdTodo = await createTodo(newTodoPayload);
                setTodos((prev) => [...prev, createdTodo]);
            }
            handleCloseForm();  // закрываем форму
        }
        catch (err) {
            setApiError(editingTodo?'Failed to update todo.':'Failed to create todo.');
            console.error('Save error:', err);
        }
        finally { 
            setIsSubmitting(false);
        }
    
    }
    // end ФОРМА

    // удаление todo
    const onDeleteHandler = async (idToRemove) => { 
        try {
            setDeletingId(idToRemove);
            setApiError('');
            const deletedId = await deleteTodo(idToRemove);
            setTodos((prev) => prev.filter(item => item.id !== deletedId));
            // если, вдруг на редактирование открыта удаленная задачка
            if (editingTodo?.id === deletedId) {
                handleCloseForm();
            }
        }
        catch (err) {
            setApiError('Deleting error!');
            console.error('Deleting error:', err);
        }
        finally { 
            setDeletingId(null);
        }
    }

    const onClearList = async () => { 
        if (todos.length === 0) return;
        try {
            setIsClearing(true);
            setApiError('');
            await clearAllTodos(todos);
            setTodos([]);
            handleCloseForm(); // вдруг форма открыта при очистке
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

        // 1. Оптимистично обновляем интерфейс сразу, чтобы чекбокс не «тормозил»
        setTodos(prevTodos => 
            prevTodos.map(todo => 
                todo.id === id 
                  ? { ...todo, completed: isChecked } // Создаем копию нужного объекта с новым значением
                    : todo                                          // Остальные объекты оставляем без изменений
            )
        );

        // отправляем изменния на сервер
        try {
            await updateTodo(id, { completed: isChecked });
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
            {/* переключатель темы */}
            <div className={styles.header}>
                <h1 className={styles.appTitle}>My Tasks</h1>
                <Button
                    className={styles.themeButton}
                    type="button"
                    text={theme === 'light' ? '🌙 Dark' : '☀️ Light'}
                    onClick={toggleTheme}
                />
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

            {isFormOpen ? (
                <TodoForm
                    initialData={editingTodo}
                    onSubmit={handleSaveTodo}
                    onCancel={handleCloseForm}
                    isSubmitting={isSubmitting}
                />
            ) : (
                    <Button className={styles.addNewButton}
                    type="button"
                    text="Add new"
                    onClick={handleOpenCreateForm}
                    disabled={isLoading}
                />  
            )}
               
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
                                    onClick={() => handleOpenEditForm(item)}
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