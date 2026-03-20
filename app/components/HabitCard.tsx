'use client';

import { HabitWithLogs } from '../actions';
import { Flame } from 'lucide-react';
import LogProgress from './LogProgress';
import Heatmap from './Heatmap';
import styles from './GoalCard.module.css';

export default function HabitCard({ habit }: { habit: HabitWithLogs }) {
    const consistencyColorClass =
        habit.consistency >= 80 ? styles.safeText :
            habit.consistency >= 50 ? styles.warningText :
                styles.dangerText;

    // Transform logs for Heatmap: { date: string, count: number }
    const heatmapData = habit.logs.map((log) => ({
        date: new Date(log.date).toISOString().split('T')[0],
        count: log.intensity
    }));

    return (
        <div className={`${styles.card} ${styles.safe}`}>
            <div className={styles.header}>
                <div>
                    <h3 className={styles.title}>{habit.name}</h3>
                    {habit.description && <p className={styles.subtitle}>{habit.description}</p>}
                </div>
                <div className={styles.badge}>
                    <Flame size={14} />
                    <span className={consistencyColorClass}>{habit.consistency}% Consistency</span>
                </div>
            </div>

            <div className="mt-4">
                <Heatmap data={heatmapData} />
            </div>

            <div className="mt-4 border-t pt-4">
               <LogProgress habitId={habit.id} />
            </div>
        </div>
    );
}
