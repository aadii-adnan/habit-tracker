import { getDashboardData } from './actions';
import HabitCard from './components/HabitCard';
import HabitForm from './components/HabitForm';
import Heatmap from './components/Heatmap';
import styles from './page.module.css';

export default async function Home() {
    const habits = await getDashboardData();

    // Aggregate daily logs for overall heatmap across all habits
    const dailyIntensities: Record<string, number> = {};
    habits.forEach(habit => {
        habit.logs.forEach(log => {
            const dateStr = log.date.toISOString().split('T')[0];
            dailyIntensities[dateStr] = (dailyIntensities[dateStr] || 0) + log.intensity;
        });
    });

    const heatmapData = Object.entries(dailyIntensities).map(([date, count]) => ({ date, count }));

    return (
        <main className={styles.container}>
            <header className={styles.header}>
                <h1 className={styles.title}>Habit Tracker</h1>
                <p className={styles.subtitle}>Consistency is key. Track your daily habits and intensity.</p>
            </header>

            <div className="mb-8">
                <h2 className="text-xl font-bold mb-4">Overall Activity Flow</h2>
                <Heatmap data={heatmapData} />
            </div>

            <div className={styles.grid}>
                <div>
                    <HabitForm />
                </div>

                <div>
                    <h2 className="text-xl font-bold mb-4">Your Habits</h2>
                    <div className={styles.goalsGrid}>
                        {habits.map((habit) => (
                            <HabitCard key={habit.id} habit={habit} />
                        ))}
                        {habits.length === 0 && (
                            <p className="text-gray-500 italic">No habits tracked yet. Add one to start building consistency.</p>
                        )}
                    </div>
                </div>
            </div>
        </main>
    );
}
