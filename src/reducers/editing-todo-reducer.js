import { ACTION_TYPE } from '../actions/action-type';

const editingTodoInitialState = {
	idTask: '',
	titleTask: '',
	isUpdating: false,
	itemText: '',
};

export const editingTodoReducer = (
	state = editingTodoInitialState,
	{ type, payload },
) => {
	switch (type) {
		case ACTION_TYPE.UPDATING_START:
			return {
				...state,
				isUpdating: true,
			};
		case ACTION_TYPE.UPDATING_END:
			return {
				...state,
				isUpdating: false,
			};

		case ACTION_TYPE.SET_ID_TASK:
			return {
				...state,
				idTask: payload,
			};

		case ACTION_TYPE.SET_ITEM_TEXT:
			return {
				...state,
				itemText: payload,
			};

		case ACTION_TYPE.SET_TITLE_TASK:
			return {
				...state,
				titleTask: payload,
			};

		default:
			return state;
	}
};
