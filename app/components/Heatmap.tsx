'use client';

import styles from './Heatmap.module.css';

type DayData = {
    date: string;
    count: number;
};

export default function Heatmap({ data }: { data: DayData[] }) {
    // Generate last 365 days
    const days = [];
    const today = new Date();
    for (let i = 364; i >= 0; i--) {
        const d = new Date(today);
        d.setDate(d.getDate() - i);
        const dateStr = d.toISOString().split('T')[0];
        const dayData = data.find(item => item.date === dateStr);
        days.push({
            date: dateStr,
            count: dayData ? dayData.count : 0,
        });
    }

    function getLevel(count: number) {
        if (count === 0) return '';
        if (count <= 3) return styles.level1;
        if (count <= 7) return styles.level2;
        if (count <= 10) return styles.level3;
        return styles.level4;
    }

    return (
        <div className={styles.container}>
            <div className={styles.grid}>
                {days.map((day) => (
                    <div
                        key={day.date}
                        className={`${styles.cell} ${getLevel(day.count)}`}
                        title={`${day.date}: Intensity ${day.count}`}
                    />
                ))}
            </div>
        </div>
    );
}
