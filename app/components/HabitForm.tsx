'use client';

import { createHabit } from '../actions';
import { useRef } from 'react';
import styles from './GoalForm.module.css';

export default function HabitForm() {
    const formRef = useRef<HTMLFormElement>(null);

    async function action(formData: FormData) {
        await createHabit(formData);
        formRef.current?.reset();
    }

    return (
        <div className={styles.formContainer}>
            <h2 className={styles.heading}>Add New Habit</h2>
            <form ref={formRef} action={action}>
                <div className={styles.grid}>
                    <div>
                        <label className={styles.label}>Habit Name</label>
                        <input name="name" className={styles.input} required />
                    </div>
                    <div>
                        <label className={styles.label}>Description (optional)</label>
                        <input name="description" className={styles.input} />
                    </div>
                </div>
                <button type="submit" className={styles.button}>Create Habit</button>
            </form>
        </div>
    );
}
