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

export function addingStart() {
	return {
		type: ACTION_TYPE.ADDING_START,
	};
}

export function addingEnd() {
	return {
		type: ACTION_TYPE.ADDING_END,
	};
}

export function refreshToDosFlagToggle() {
	return {
		type: ACTION_TYPE.SET_REFRESH_TODOS_FLAG_TOGGLE,
	};
}

export function setInputValue(value) {
	return {
		type: ACTION_TYPE.SET_INPUT_VALUE,
		payload: value,
	};
}

export function setSearchText(value) {
	return {
		type: ACTION_TYPE.SET_SEARCH_TEXT,
		payload: value,
	};
}

export function setItemText(value) {
	return {
		type: ACTION_TYPE.SET_ITEM_TEXT,
		payload: value,
	};
}

export function hasInputStart() {
	return {
		type: ACTION_TYPE.HAS_INPUT_START,
	};
}

export function hasInputEnd() {
	return {
		type: ACTION_TYPE.HAS_INPUT_END,
	};
}

export function setIdTask(id) {
	return {
		type: ACTION_TYPE.SET_ID_TASK,
		payload: id,
	};
}

export function updatingStart() {
	return {
		type: ACTION_TYPE.UPDATING_START,
	};
}

export function updatingEnd() {
	return {
		type: ACTION_TYPE.UPDATING_END,
	};
}

export function deletingStart() {
	return {
		type: ACTION_TYPE.DELETING_START,
	};
}

export function deletingEnd() {
	return {
		type: ACTION_TYPE.DELETING_END,
	};
}

export function setTitleTask(value) {
	return {
		type: ACTION_TYPE.SET_TITLE_TASK,
		payload: value,
	};
}

export function setIsSortedAlphabeticallyToggle() {
	return {
		type: ACTION_TYPE.SET_IS_SORTED_ALPHABETICALLY_TOGGLE,
	};
}
