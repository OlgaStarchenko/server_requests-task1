export const selectOriginalToDoList = ({ todos }) => todos.originalToDoList;

export const selectViewToDoList = ({ todos }) => todos.viewToDoList;

export const selectRefreshToDosFlag = ({ options }) => options.refreshToDosFlag;

export const selectSearchText = ({ options }) => options.searchText;

export const selectIsSortedAlphabetically = ({ options }) =>
	options.isSortedAlphabetically;

export const selectInputValue = ({ options }) => options.inputValue;

export const selectIsLoading = ({ options }) => options.isLoading;

export const selectIsAdding = ({ options }) => options.isAdding;

export const selectIsDeleting = ({ options }) => options.isDeleting;

export const selectItemText = ({ editingTodo }) => editingTodo.itemText;

export const selectIsUpdating = ({ editingTodo }) => editingTodo.isUpdating;

export const selectTitleTask = ({ editingTodo }) => editingTodo.titleTask;

export const selectIdTask = ({ editingTodo }) => editingTodo.idTask;

export const selectHasInput = ({ editingTodo }) => editingTodo.hasInput;
