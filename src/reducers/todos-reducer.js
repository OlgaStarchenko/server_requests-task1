import { ACTION_TYPE } from './../actions/action-type';

const todosInitialState = {
	originalToDoList: [],
	viewToDoList: [],
};

export const todosReducer = (state = todosInitialState, { type, payload }) => {
	switch (type) {
		case ACTION_TYPE.SET_ORIGINAL_TODO_LIST:
			return {
				...state,
				originalToDoList: payload,
			};

		case ACTION_TYPE.SET_VIEW_TODO_LIST:
			return {
				...state,
				viewToDoList: payload,
			};
		default:
			return state;
	}
};
