import { ACTION_TYPE } from '../actions/action-type';

const optionsInitialState = {
	inputValue: '',
	searchText: '',
	isSortedAlphabetically: false,
	isLoading: true,
	isAdding: false,
	isDeleting: false,
	hasInput: false,
	refreshToDosFlag: false,
};

export const optionsReducer = (state = optionsInitialState, { type, payload }) => {
	switch (type) {
		case ACTION_TYPE.SET_INPUT_VALUE:
			return {
				...state,
				inputValue: payload,
			};

		case ACTION_TYPE.SET_SEARCH_TEXT:
			return {
				...state,
				searchText: payload,
			};

		case ACTION_TYPE.SET_IS_SORTED_ALPHABETICALLY_TOGGLE:
			return {
				...state,
				isSortedAlphabetically: !state.isSortedAlphabetically,
			};

		case ACTION_TYPE.LOADING_START:
			return {
				...state,
				isLoading: true,
			};
		case ACTION_TYPE.LOADING_END:
			return {
				...state,
				isLoading: false,
			};

		case ACTION_TYPE.ADDING_START:
			return {
				...state,
				isAdding: true,
			};
		case ACTION_TYPE.ADDING_END:
			return {
				...state,
				isAdding: false,
			};

		case ACTION_TYPE.DELETING_START:
			return {
				...state,
				isDeleting: true,
			};
		case ACTION_TYPE.DELETING_END:
			return {
				...state,
				isDeleting: false,
			};

		case ACTION_TYPE.HAS_INPUT_START:
			return {
				...state,
				hasInput: true,
			};
		case ACTION_TYPE.HAS_INPUT_END:
			return {
				...state,
				hasInput: false,
			};

		case ACTION_TYPE.SET_REFRESH_TODOS_FLAG_TOGGLE:
			return {
				...state,
				refreshToDosFlag: !state.refreshToDosFlag,
			};

		default:
			return state;
	}
};
