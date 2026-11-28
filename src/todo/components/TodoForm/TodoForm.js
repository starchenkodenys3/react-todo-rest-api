// форма редактирования задачи
// initialData — объект редактируемой задачи (null - новая)
// onSubmit(formData) — функция, которую вызовет форма после успешной валидации.
// onCancel() — функция закрытия формы (кнопка «Отмена»).
// isSubmitting — флаг блокировки кнопок на время запроса к серверу.
import { useState, useEffect } from 'react';
import Button from '../../../components/Button/Button';
import styles from './TodoForm.module.scss';

const MIN_LEN = 3;
const MAX_LEN = 100;

const ToDoForm = ({ initialData, onSubmit, onCancel, isSubmitting }) => { 
    const [name, setName] = useState('');
    const [description, setDescription] = useState('');
    const [completed, setCompleted] = useState(false);
    const [error, setError] = useState(''); 

    // если initialData не null, то у нас режим редактирования
    useEffect(() => {
        if (initialData) {
            setName(initialData.name || '');
            setDescription(initialData.description || '');
            setCompleted(Boolean(initialData.completed));
        }
        else {
            setName('');
            setDescription('');
            setCompleted(false);
        }
        setError('');
    }, [initialData]);

    // нажатие ок 
    const handleSubmit = (event) => { 
        event.preventDefault();
        // валидация
        const trimName = name.trim();
        if (trimName.length < MIN_LEN) {
            setError(`Min len must be ${MIN_LEN}!`);
            return;
        }

        if (trimName.length > MAX_LEN) { 
            setError(`Max len must be less or equal ${MAX_LEN}!`);
            return;
        }

        // передаем данные наверх в ToDoComponent
        onSubmit({
            name: trimName,
            description: description.trim(),
            completed
        });
    }

    return (
        <form className={styles.formCard} onSubmit={handleSubmit}>
            <h3>{initialData ? "Edit todo" : "New todo"}</h3>
            {/* наименование задачи */}
            <div className={styles.fieldGroup}>
                <input className={error ? styles.inputError : styles.input} 
                    type="text"
                    value={name}
                    onChange={(e) => { 
                        setName(e.target.value);
                        if (error) setError('');
                    }}
                    placeholder="Task name"
                    disabled={isSubmitting}
                />
                {error && <div className={styles.errorText}>{error}</div>}
            </div>

            {/* описание */}
            <div className={styles.fieldGroup}>
                <textarea className={styles.textarea}
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="Description (optional)"
                    disabled={isSubmitting}
                />
            </div>

            <label className={styles.checkboxLabel}>
                <input 
                    type="checkbox"
                    checked={completed}
                    onChange={(e) => setCompleted(e.target.checked)}
                    disabled={isSubmitting}
                />
                Completed
            </label>

            <div className={styles.buttonGroup}>
                <Button className={styles.cancelButton}
                    type="button"
                    text="Cancel"
                    onClick={onCancel}
                    disabled={isSubmitting}
                />
                <Button className={styles.saveButton}
                    type="submit"
                    text={isSubmitting ? 'Saving...' : 'Save'}
                    disabled={isSubmitting}
                />
            </div>
        </form>
    );
}

export default ToDoForm;