import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { getTodoById, updateTodo, createTodo } from '../todo/api/todoApi';
import TodoForm from '../todo/components/TodoForm/TodoForm';
import styles from './PageCard.module.scss';

const TaskFormPage = () => { 
    const { id } = useParams();

    const [initialData, setInitialData] = useState(null);
    const [isLoading, setIsLoading] = useState(Boolean(id));
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [apiError, setApiError] = useState('');

    const navigate = useNavigate();
    
    useEffect(() => {
        let isMounted = true;
        const fetchTask = async (id) => {
            try {
                setIsLoading(true);
                setApiError('');
                const data = await getTodoById(id);
                if (isMounted) {
                    setInitialData(data);
                }
            }
            catch (err) {
                if (isMounted) {
                    setApiError('Error loading todo data!');
                    console.error('Error obtain todo data:', err);
                }
            }
            finally { 
                if (isMounted) {
                    setIsLoading(false);
                }
            }
        }

        if (!id) {
           setInitialData(null);
           setIsLoading(false);
           return;
        }
        fetchTask(id);

        return () => { 
            isMounted = false;
        }
    }, [id]);

    // сохранение
    const handleSave = async (formData) => { 
        try {
            setIsSubmitting(true);
            setApiError('');

            if (id) { // редактировние
                await updateTodo(id, { ...initialData, ...formData });
            }
            else { // создание 
                const newTodoPayload = {
                    ...formData,
                    creationDate: new Date().toISOString()
                };
                await createTodo(newTodoPayload);
            }
            navigate('/tasks'); // закрываем форму
        }
        catch (err) {
            setApiError(id?'Failed to update todo.':'Failed to create todo.');
            console.error('Save error:', err);
        }
        finally { 
            setIsSubmitting(false);
        }
    }

    return (
        <div className={styles.card}>
            {apiError && !initialData && id ? (
                <>
                    <p>{apiError}</p>
                    <Link to="/tasks" className={styles.ctaButton}>
                        Back to tasks
                    </Link>
                </>
            ) : isLoading ? (
                <p>Loading...</p>
            ) : (
                <>
                   {apiError && <p style={{ color: 'var(--color-danger)' }}>{apiError}</p>}
                    <TodoForm
                        initialData={initialData}
                        onSubmit={handleSave}
                        onCancel={() => navigate('/tasks')}
                        isSubmitting={isSubmitting}
                    />
                </>
        )}
    </div>
);

}

export default TaskFormPage;