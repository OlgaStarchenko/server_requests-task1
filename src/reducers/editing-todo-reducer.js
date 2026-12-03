const editingTodoInitialState = {
	idTask: '',
	titleTask: '',
	isUpdating: false,
	itemText: '',
};

export const EditingTodoReducer = (
	state = editingTodoInitialState,
	{ type, payload },
) => {
	switch (type) {
		default:
			return state;
	}
};
