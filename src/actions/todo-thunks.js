import {
	addingEnd,
	addingStart,
	deletingEnd,
	deletingStart,
	hasInputEnd,
	hasInputStart,
	loadingEnd,
	loadingStart,
	refreshToDosFlagToggle,
	setItemText,
	setOriginalToDoList,
	setViewToDoList,
	updatingEnd,
	updatingStart,
} from './todo-actions';

export function loadTodos() {
	return async function request(dispatch) {
		try {
			dispatch(loadingStart());

			const response = await fetch('http://localhost:3004/toDos');

			if (!response.ok) {
				throw new Error(`Ошибка загрузки задач: ${response.status}`);
			}

			const loadedTodos = await response.json();

			dispatch(setOriginalToDoList(loadedTodos));
			dispatch(setViewToDoList(loadedTodos));
		} catch (error) {
			console.log(error.message);
		} finally {
			dispatch(loadingEnd());
		}
	};
}

export function addTodo() {
	return async function request(dispatch, getState) {
		try {
			dispatch(addingStart());

			const itemText = getState().editingTodo.itemText;

			const response = await fetch('http://localhost:3004/toDos', {
				method: 'POST',
				headers: { 'Content-Type': 'application/json;charset=utf-8' },
				body: JSON.stringify({
					title: itemText,
				}),
			});

			if (!response.ok) {
				throw new Error(`Ошибка добавления задачи: ${response.status}`);
			}

			dispatch(refreshToDosFlagToggle());
		} catch (error) {
			console.log(error.message);
		} finally {
			dispatch(addingEnd());
			dispatch(setItemText(''));
		}
	};
}

export function updateTodo() {
	return async function request(dispatch, getState) {
		try {
			dispatch(updatingStart());
			dispatch(hasInputStart());

			const itemText = getState().editingTodo.itemText;
			const idTask = getState().editingTodo.idTask;

			const response = await fetch(`http://localhost:3004/toDos/${idTask}`, {
				method: 'PATCH',
				headers: { 'Content-Type': 'application/json;charset=utf-8' },
				body: JSON.stringify({
					title: itemText,
				}),
			});

			if (!response.ok) {
				throw new Error(`Ошибка редактирования задачи: ${response.status}`);
			}

			dispatch(refreshToDosFlagToggle());
		} catch (error) {
			console.log(error.message);
		} finally {
			dispatch(updatingEnd());
			dispatch(setItemText(''));
			dispatch(hasInputEnd());
		}
	};
}

export function deleteTodo() {
	return async function request(dispatch, getState) {
		try {
			dispatch(deletingStart());

			const idTask = getState().editingTodo.idTask;

			const response = await fetch(`http://localhost:3004/toDos/${idTask}`, {
				method: 'DELETE',
			});

			if (!response.ok) {
				throw new Error(`Ошибка удаления задачи: ${response.status}`);
			}

			dispatch(refreshToDosFlagToggle());
		} catch (error) {
			console.log(error.message);
		} finally {
			dispatch(deletingEnd());
		}
	};
}
