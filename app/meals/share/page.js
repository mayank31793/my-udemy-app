
import classes from './share.module.css';
import { handleAction } from '@/lib/actions.js';

export const metadata = {
    title: "Meals Share",
    description: "Share your meals",
};

const Share = () => {

    return (
        <>
            <div className={classes.shareMeal}>
                <h1>Share your meal and share with others</h1>
                <form action={handleAction}>
                    <input type="text" name="name" required />
                    <input type="email" name="email" required />
                    <input type="file" name="image" accept="image/jpeg,image/png" required />
                    <button type='submit'>Share</button>
                </form>
            </div>
        </>
    )
}

export default Share