import { useParams, useNavigate, Link } from 'react-router-dom';
import { useQuery, useQueryClient, useMutation } from '@tanstack/react-query';
import { getTodoById, updateTodo, createTodo } from '../todo/api/todoApi';
import TodoForm from '../todo/components/TodoForm/TodoForm';
import styles from './PageCard.module.scss';

const TaskFormPage = () => { 
    const { id } = useParams();
    const navigate = useNavigate();
    const queryClient = useQueryClient();

    const { 
        data: initialData = null,
        isLoading,
        isError: isLoadError,
        error: loadError
    } = useQuery({
        queryKey: ['todos', id],
        queryFn: () => getTodoById(id),
        enabled: Boolean(id)
    })

    const handleMutationSuccess = () => { 
        // помечаем кэш списка задач как устаревший
        queryClient.invalidateQueries({ queryKey: ['todos'] });
        navigate('/tasks');
    }

    // создание 
    const createMutation = useMutation({
        mutationFn: (newTodo) => createTodo(newTodo),
        onSuccess: handleMutationSuccess,
    });

    // обновление
    const updateMutation = useMutation({
        mutationFn: ({todoId, updatedData}) => updateTodo(todoId, updatedData), 
        onSuccess: handleMutationSuccess
    });

     
    // сохранение
    const handleSave = (formData) => { 
        if (id) { // редактирование 
            updateMutation.mutate({
                todoId: id,
                updatedData: { ...initialData, ...formData }
            });
        }
        else { // создание
            createMutation.mutate({
                ...formData,
                creationDate: new Date().toISOString() 
            })
        }
    }

    // Объединяем статусы загрузки и ошибок от обеих мутаций
    const isSubmitting = createMutation.isPending || updateMutation.isPending;
    const saveError = createMutation.error || updateMutation.error;

    return (
        <div className={styles.card}>
            {isLoadError && id ? (
                <div>
                    <p>Error loading todo: {loadError.message}</p>
                    <Link to="/tasks" className={styles.ctaButton}>
                        Back to tasks
                    </Link>
                </div>
            ) : isLoading ? (
                <p>Loading...</p>
            ) : (
                <>
                    {saveError && (
                        <p style={{ color: 'var(--color-danger)' }}>
                            Failed to save todo: {saveError.message}
                        </p>
                    )}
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