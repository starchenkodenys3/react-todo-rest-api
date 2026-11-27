import { formatDate } from './utils/formatDate';
import styles from './ToDoListComponent.module.scss';

const ToDoListComponent = ({item, onChangeComplete, isHighlited, children}) => { 

    return (
        <li className={isHighlited ? styles.highlighted : styles.item}>
            <input
                type="checkbox"
                id={item.id}
                checked={item.completed}
                onChange={onChangeComplete}
            />

            <div className={styles.content}>
                <span className={item.completed ? styles.completedText : ''}>
                    {item.name}
                </span>
                {/* Выводим отформатированную дату, если она есть */}
                {item.creationDate && (
                    <small className={styles.date}>
                        {formatDate(item.creationDate)}
                    </small>
                )}
            </div>
            <div className={styles.actions}>{children}</div>
        </li>
    );
}

export default ToDoListComponent;