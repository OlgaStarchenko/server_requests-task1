import { useEffect, useRef } from 'react';
import styles from './modal.module.css';
import { Button } from './Button';
import { Input } from './Input';
import { useSelector, useDispatch } from 'react-redux';
import {
	selectHasInput,
	selectIsAdding,
	selectIsUpdating,
	selectItemText,
} from '../selectors';
import { ACTION_TYPE } from '../actions/action-type';

export function Modal({
	acceptButtonText,
	acceptButtonOnClick,
	cancelButtonText,
	cancelButtonOnClick,
	questionText,
	disabledAcceptButton,
	disabledCancelButton,
	placeholder,
}) {
	const inputRef = useRef(null);
	const dispatch = useDispatch();

	const itemText = useSelector(selectItemText);
	const hasInput = useSelector(selectHasInput);
	const isAdding = useSelector(selectIsAdding);
	const isUpdating = useSelector(selectIsUpdating);

	useEffect(() => {
		if (isAdding || isUpdating) {
			inputRef.current?.focus();
		}
	}, [isAdding, isUpdating]);

	useEffect(() => {
		const handleKeyDown = (event) => {
			if (event.key === 'Enter' && !disabledAcceptButton) {
				acceptButtonOnClick();
			} else if (event.key === 'Escape') {
				cancelButtonOnClick();
			}
		};

		document.addEventListener('keydown', handleKeyDown);

		return () => {
			document.removeEventListener('keydown', handleKeyDown);
		};
	}, [disabledAcceptButton, acceptButtonOnClick, cancelButtonOnClick]);

	return (
		<div className={styles.container}>
			{hasInput ? (
				<Input
					variant="input__add"
					ref={inputRef}
					className={styles.input__add}
					placeholder={placeholder}
					value={itemText}
					onChange={({ target }) =>
						dispatch(ACTION_TYPE.SET_ITEM_TEXT(target.value))
					}
				/>
			) : (
				<h2 className={styles.textH2}>{questionText}</h2>
			)}
			<div className={styles.btn__container}>
				<Button
					text={acceptButtonText}
					variant="btn__add"
					onClick={acceptButtonOnClick}
					disabled={disabledAcceptButton}
				/>
				<Button
					text={cancelButtonText}
					variant="btn__cancel"
					onClick={cancelButtonOnClick}
					questionText={'Do you really want to delete the task?'}
				/>
			</div>
		</div>
	);
}
