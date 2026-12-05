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
import {
	addingEnd,
	addingStart,
	deletingEnd,
	deletingStart,
	hasInputEnd,
	hasInputStart,
	loadTodos,
	refreshToDosFlagToggle,
	setIdTask,
	setInputValue,
	setIsSortedAlphabeticallyToggle,
	setItemText,
	setSearchText,
	setTitleTask,
	setViewToDoList,
	updatingEnd,
	updatingStart,
} from './actions';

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
		dispatch(loadTodos());
	}, [refreshToDosFlag]);

	const handleSearchChange = ({ target }) => {
		let newInputValue = target.value;
		dispatch(setInputValue(newInputValue));
		clearTimeout(timerRef.current);
		timerRef.current = setTimeout(() => {
			dispatch(setSearchText(newInputValue));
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
		dispatch(setViewToDoList(updateToDoList));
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
				dispatch(refreshToDosFlagToggle());
			})
			.finally(() => {
				dispatch(addingEnd());
				dispatch(setItemText(''));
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
				dispatch(refreshToDosFlagToggle());
			})
			.finally(() => {
				dispatch(addingEnd());
				dispatch(setItemText(''));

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
				dispatch(refreshToDosFlagToggle());
			})
			.finally(() => closeDeleteItemModal());
	};

	const openAddItemModal = () => {
		dispatch(addingStart());
		dispatch(hasInputStart());
	};

	const closeAddItemModal = () => {
		dispatch(addingEnd());
		dispatch(setItemText(''));
		dispatch(hasInputEnd());
	};
	const openUpdateItemModal = (id, title) => {
		dispatch(setIdTask(id));
		dispatch(setItemText(title));

		dispatch(updatingStart());
		dispatch(hasInputStart());
	};

	const closeUpdateItemModal = () => {
		dispatch(updatingEnd());
		dispatch(setItemText(''));
		dispatch(hasInputEnd());
	};

	const openDeleteItemModal = (id, title) => {
		dispatch(setTitleTask(title));
		dispatch(deletingStart());
		dispatch(hasInputEnd());
		dispatch(setIdTask(id));
	};

	const closeDeleteItemModal = () => {
		dispatch(deletingEnd());
		dispatch(hasInputEnd());
	};

	const toggleIsSorted = () => {
		dispatch(setIsSortedAlphabeticallyToggle());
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
