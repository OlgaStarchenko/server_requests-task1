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
		default:
			return state;
	}
};
