'use client';

import { logHabitProgress } from '../actions';
import { useRef, useState } from 'react';
import styles from './GoalForm.module.css';

export default function LogProgress({ habitId }: { habitId: string }) {
    const formRef = useRef<HTMLFormElement>(null);
    const [showIntensity, setShowIntensity] = useState(false);

    async function action(formData: FormData) {
        // If the slider isn't shown, we default to 5.
        const intensity = parseInt(formData.get('intensity') as string) || 5;
        const date = formData.get('date') as string;
        await logHabitProgress(habitId, intensity, date);
        formRef.current?.reset();
        setShowIntensity(false);
    }

    return (
        <form ref={formRef} action={action} className="mt-2">
            <div className="flex gap-2 items-center">
                <div className="flex-1">
                    <label className="block text-xs font-medium mb-1">Date</label>
                    <input
                        type="date"
                        name="date"
                        className={styles.input}
                        style={{ padding: '0.25rem 0.5rem' }}
                        defaultValue={new Date().toISOString().split('T')[0]}
                        required
                    />
                </div>

                {!showIntensity ? (
                   <button
                       type="submit"
                       className={styles.button}
                       style={{ width: 'auto', marginBottom: 0, marginTop: '1.25rem', padding: '0.25rem 1rem' }}
                   >
                       Done
                   </button>
                ) : (
                   <div className="flex gap-2 items-end flex-1">
                       <div className="flex-1">
                           <label className="block text-xs font-medium mb-1">Intensity (1-10)</label>
                           <input
                               type="range"
                               name="intensity"
                               min="1"
                               max="10"
                               defaultValue="5"
                               className="w-full"
                           />
                       </div>
                       <button
                           type="submit"
                           className={styles.button}
                           style={{ width: 'auto', marginBottom: 0, padding: '0.25rem 1rem' }}
                       >
                           Save
                       </button>
                   </div>
                )}
            </div>
            
            {!showIntensity && (
               <button 
                  type="button" 
                  onClick={() => setShowIntensity(true)}
                  className="text-xs text-blue-500 mt-2 hover:underline"
               >
                   Log specific intensity instead?
               </button>
            )}
        </form>
    );
}
