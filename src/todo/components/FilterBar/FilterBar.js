import { useMemo, useEffect } from 'react';
import debounce from 'lodash/debounce';
import styles from './FilterBar.module.scss';

const FILTER_OPTIONS = ['all', 'active', 'completed'];

const SORT_OPTIONS = [
    { value: 'date-desc', label: 'Date (newest)' },
    { value: 'date-asc', label: 'Date (oldest)' },
    { value: 'name-asc', label: 'Name (A-Z)' },
    { value: 'name-desc', label: 'Name (Z-A)' }
];

const FilterBar = ({ filter, onFilterChange, onSearchChange, sortBy, onSortChange }) => {
    // Запоминаем debounced-функцию через useMemo
    const debouncedSetSearch = useMemo(
        () => debounce((value) => {
            onSearchChange(value);
        }, 250),
    [onSearchChange]);  

    // Отменяем отложенный вызов, если компонент удалится со страницы
    useEffect(() => {
        return () => {
            debouncedSetSearch.cancel();
        };
    }, [debouncedSetSearch]);

    const handleQueryChange = (event) => { 
        //setSearchQuery(event.target.value);
        debouncedSetSearch(event.target.value);
    } 

    return (
        <div className={ styles.filterBar}>
            <div className={styles.searchWrapper}>
                <input
                    className={styles.searchInput}
                    type="text"
                    placeholder="Enter name to search..."
                    onChange={handleQueryChange}
                    name="searchquery"
                />
            </div> 

            <div className={styles.selectWrapper}>
                <label htmlFor="filterSelect">Show:</label>
                <select
                    className={styles.select}
                    name="filterSelect"
                    id="filterSelect"
                    value={filter}
                    onChange={(event) => onFilterChange(event.target.value)}
                >
                    {FILTER_OPTIONS.map((option) => { 
                        return <option key={option}>{option}</option>
                    })}
                </select>
            </div>

            <div className={styles.selectWrapper}>
                <label htmlFor="sortSelect">Sort:</label>
                <select
                    className={styles.select}
                    name="sortSelect"
                    id="sortSelect"
                    value={sortBy}
                    onChange={(event) => onSortChange(event.target.value)}
                >
                    {SORT_OPTIONS.map((option) => { 
                        return <option key={option.value} value={option.value}>
                            {option.label}
                        </option>
                    })}
                </select>
            </div>
        </div>
    );

}

export default FilterBar;