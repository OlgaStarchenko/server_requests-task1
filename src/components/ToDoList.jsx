import styles from './toDoList.module.css';
import { ToDoItem } from './ToDoItem';
import { useSelector } from 'react-redux';
import { selectViewToDoList } from '../selectors';
import { selectIsLoading } from './../selectors';

export function ToDoList({ openUpdateItemModal, openDeleteItemModal }) {
	const viewToDoList = useSelector(selectViewToDoList);
	const isLoading = useSelector(selectIsLoading);

	return (
		<div className={styles.todo__list}>
			<ul>
				{isLoading ? (
					<div className={styles.loader}></div>
				) : (
					viewToDoList.map((item, id) => (
						<ToDoItem
							id={item.id}
							key={item.id}
							title={item.title}
							openUpdateItemModal={openUpdateItemModal}
							openDeleteItemModal={openDeleteItemModal}
						/>
					))
				)}
			</ul>
		</div>
	);
}
