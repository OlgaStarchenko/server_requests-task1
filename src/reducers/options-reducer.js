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
		default:
			return state;
	}
};
