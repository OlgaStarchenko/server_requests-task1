import styles from './App.module.css';
import { useSelector, useDispatch } from 'react-redux';
import {
	selectOriginalToDoList,
	selectViewToDoList,
	selectRefreshToDosFlag,
	selectSearchText,
	selectItemText,
	selectIsSortedAlphabetically,
	selectIdTask,
	selectInputValue,
	selectIsLoading,
	selectIsAdding,
	selectIsUpdating,
	selectIsDeleting,
	selectTitleTask,
} from './selectors';
import { ToDoList } from './components/ToDoList';
import { Button } from './components/Button';
import { useEffect, useRef } from 'react';
import { Modal } from './components/Modal';
import { Input } from './components/Input';
import { ACTION_TYPE } from './actions/action-type';

export function App() {
	const originalToDoList = useSelector(selectOriginalToDoList);
	const viewToDoList = useSelector(selectViewToDoList);
	const refreshToDosFlag = useSelector(selectRefreshToDosFlag);
	const searchText = useSelector(selectSearchText);
	const itemText = useSelector(selectItemText);
	const isSortedAlphabetically = useSelector(selectIsSortedAlphabetically);
	const idTask = useSelector(selectIdTask);
	const inputValue = useSelector(selectInputValue);
	const isLoading = useSelector(selectIsLoading);
	const isAdding = useSelector(selectIsAdding);
	const isUpdating = useSelector(selectIsUpdating);
	const isDeleting = useSelector(selectIsDeleting);
	const titleTask = useSelector(selectTitleTask);

	const dispatch = useDispatch();

	const timerRef = useRef(null);

	useEffect(() => {
		dispatch(ACTION_TYPE.LOADING_START);

		fetch('http://localhost:3004/toDos')
			.then((loadedData) => loadedData.json())
			.then((loadedToDos) => {
				dispatch(ACTION_TYPE.SET_ORIGINAL_TODO_LIST(loadedToDos));
				dispatch(ACTION_TYPE.SET_VIEW_TODO_LIST(loadedToDos));
			})
			.finally(() => dispatch(ACTION_TYPE.LOADING_END));
	}, [refreshToDosFlag]);

	const handleSearchChange = ({ target }) => {
		let newInputValue = target.value;
		dispatch(ACTION_TYPE.SET_INPUT_VALUE(newInputValue));
		clearTimeout(timerRef.current);
		timerRef.current = setTimeout(() => {
			dispatch(ACTION_TYPE.SET_SEARCH_TEXT(newInputValue));
		}, 1500);
	};

	useEffect(() => {
		let updateToDoList = [...originalToDoList];
		if (searchText.trim() !== '') {
			updateToDoList = updateToDoList.filter((itemTask) =>
				itemTask.title.toLowerCase().includes(searchText.trim().toLowerCase()),
			);
		}
		if (isSortedAlphabetically) {
			updateToDoList.sort((a, b) => a.title.localeCompare(b.title));
		}
		dispatch(ACTION_TYPE.SET_VIEW_TODO_LIST(updateToDoList));
	}, [originalToDoList, searchText, isSortedAlphabetically]);

	const requestAddToDoItem = () => {
		fetch('http://localhost:3004/toDos', {
			method: 'POST',
			headers: { 'Content-Type': 'application/json;charset=utf-8' },
			body: JSON.stringify({
				title: itemText,
			}),
		})
			.then((rawResponse) => rawResponse.json())
			.then((newItem) => {
				dispatch(ACTION_TYPE.SET_REFRESH_TODOS_FLAG_TOGGLE);
			})
			.finally(() => {
				dispatch(ACTION_TYPE.ADDING_END);
				dispatch(ACTION_TYPE.SET_ITEM_TEXT(''));
			});
	};

	const requestUpdateToDoItem = () => {
		fetch(`http://localhost:3004/toDos/${idTask}`, {
			method: 'PATCH',
			headers: { 'Content-Type': 'application/json;charset=utf-8' },
			body: JSON.stringify({
				title: itemText,
			}),
		})
			.then((rawResponse) => rawResponse.json())
			.then(() => {
				dispatch(ACTION_TYPE.SET_REFRESH_TODOS_FLAG_TOGGLE);
			})
			.finally(() => {
				dispatch(ACTION_TYPE.ADDING_END);
				dispatch(ACTION_TYPE.SET_ITEM_TEXT(''));

				closeUpdateItemModal();
			});
	};

	const requestDeleteToDoItem = (id) => {
		fetch(`http://localhost:3004/toDos/${idTask}`, {
			method: 'DELETE',
		})
			.then((rawResponse) => {
				rawResponse.json();
			})
			.then(() => {
				dispatch(ACTION_TYPE.SET_REFRESH_TODOS_FLAG_TOGGLE);
			})
			.finally(() => closeDeleteItemModal());
	};

	const openAddItemModal = () => {
		dispatch(ACTION_TYPE.ADDING_START);
		dispatch(ACTION_TYPE.HAS_INPUT_START);
	};

	const closeAddItemModal = () => {
		dispatch(ACTION_TYPE.ADDING_END);
		dispatch(ACTION_TYPE.SET_ITEM_TEXT(''));
		dispatch(ACTION_TYPE.HAS_INPUT_END);
	};
	const openUpdateItemModal = (id, title) => {
		dispatch(ACTION_TYPE.SET_ID_TASK(id));
		dispatch(ACTION_TYPE.SET_ITEM_TEXT(title));

		dispatch(ACTION_TYPE.UPDATING_START);
		dispatch(ACTION_TYPE.HAS_INPUT_START);
	};

	const closeUpdateItemModal = () => {
		dispatch(ACTION_TYPE.UPDATING_END);
		dispatch(ACTION_TYPE.SET_ITEM_TEXT(''));
		dispatch(ACTION_TYPE.HAS_INPUT_END);
	};

	const openDeleteItemModal = (id, title) => {
		dispatch(ACTION_TYPE.SET_TITLE_TASK(title));
		dispatch(ACTION_TYPE.DELETING_START);
		dispatch(ACTION_TYPE.HAS_INPUT_END);
		dispatch(ACTION_TYPE.SET_ID_TASK(id));
	};

	const closeDeleteItemModal = () => {
		dispatch(ACTION_TYPE.DELETING_END);
		dispatch(ACTION_TYPE.HAS_INPUT_END);
	};

	const toggleIsSorted = () => {
		dispatch(ACTION_TYPE.SET_IS_SORTED_ALPHABETICALLY_TOGGLE);
	};

	return (
		<div className={styles.container}>
			<h1 className={styles.title}>To Do List</h1>
			<div className={styles.input__search__container}>
				<Input
					variant="input__search"
					placeholder="Search..."
					value={inputValue}
					onChange={handleSearchChange}
				/>

				<Button
					text={'Sort A → Z'}
					onClick={toggleIsSorted}
					variant={isSortedAlphabetically ? 'btn__sort__active' : 'btn__sort'}
				/>
			</div>

			<ToDoList
				viewToDoList={viewToDoList}
				isLoading={isLoading}
				openUpdateItemModal={openUpdateItemModal}
				openDeleteItemModal={openDeleteItemModal}
			/>

			<div className={styles.btn__add__container}>
				<Button
					text={'+'}
					onClick={openAddItemModal}
					variant="btn__open_add_modal"
				/>
			</div>
			{isAdding && (
				<Modal
					acceptButtonText={'Add'}
					cancelButtonText={'Cancel'}
					cancelButtonOnClick={closeAddItemModal}
					acceptButtonOnClick={requestAddToDoItem}
					disabledAcceptButton={itemText.trim() === ''}
					placeholder={'Enter a new task...'}
				/>
			)}
			{isUpdating && (
				<Modal
					acceptButtonText={'Edit'}
					cancelButtonText={'Cancel'}
					cancelButtonOnClick={closeUpdateItemModal}
					acceptButtonOnClick={requestUpdateToDoItem}
					disabledAcceptButton={itemText.trim() === ''}
				/>
			)}
			{isDeleting && (
				<Modal
					acceptButtonText={'Delete'}
					cancelButtonText={'Cancel'}
					cancelButtonOnClick={closeDeleteItemModal}
					acceptButtonOnClick={requestDeleteToDoItem}
					questionText={`Do you really want to delete the task "${titleTask}"?`}
				></Modal>
			)}
		</div>
	);
}
