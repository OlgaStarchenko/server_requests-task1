import {
	loadingEnd,
	loadingStart,
	setOriginalToDoList,
	setViewToDoList,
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
