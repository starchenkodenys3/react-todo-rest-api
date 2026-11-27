// сортировка
export const sortTodos = (todos, sortBy) => { 
    return [...todos].sort((a, b) => { 
        switch (sortBy) { 
            case 'date-asc': // по дате (сначала старые)
                return new Date(a.creationDate || 0) - new Date(b.creationDate || 0);
            case 'date-desc': // по дате (вначале новые)
                return new Date(b.creationDate || 0) - new Date(a.creationDate || 0);
            case 'name-asc':  // по имени (а-я)
                return a.name.localeCompare(b.name);
            case 'name-desc': // по имени (я-а)
                return b.name.localeCompare(a.name);
            default:
                return 0;
        }
    })
}