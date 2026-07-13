import { getMeal } from "@/lib/meals"
import { notFound } from "next/navigation"
import classes from './page.module.css';
import Image from "next/image";

const slug = async ({ params }) => {
    let mealInfo = await params
    const meal = await getMeal(mealInfo.slug)
    console.log('meal ', meal)
    if (!meal) {
        notFound()
    }
    return (
        <>
            {/* <div>{"===>" + mealInfo.slug}</div>
            <div>{meal.title}</div> */}
            <div className={classes.splitScreen}>
                <div className="mealImage">
                    <Image src={meal.image} alt={meal.slug} width={300} height={300} />
                </div>
                <div>
                    <h2>{meal.title}</h2>
                    <p>{meal.summary}</p>
                </div>
            </div>
        </>
    )
}

export default slug