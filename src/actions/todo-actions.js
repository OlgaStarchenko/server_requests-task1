import { ACTION_TYPE } from './action-type';

export function loadingStart() {
	return { type: ACTION_TYPE.LOADING_START };
}

export function loadingEnd() {
	return { type: ACTION_TYPE.LOADING_END };
}

export function setOriginalToDoList(todos) {
	return {
		type: ACTION_TYPE.SET_ORIGINAL_TODO_LIST,
		payload: todos,
	};
}

export function setViewToDoList(todos) {
	return {
		type: ACTION_TYPE.SET_VIEW_TODO_LIST,
		payload: todos,
	};
}
