import Mealsgrid from "@/components/mealsgrid/mealsgrid";
import { getMeals } from "@/lib/meals";
import Link from "next/link";
import { Suspense } from "react";
import classes from './page.module.css';

async function Meals() {
  const meals = await getMeals()
  return <Mealsgrid meals={meals} />
}

export default async function Home() {
  return (
    <div className="">
      <main className={classes.heading}>
        <h1>Share your own meal</h1>
        <Link href="/meals/share">
          <button>Share your Meal</button>
        </Link>
        <Suspense fallback={<div>loading....</div>}><Meals /></Suspense>
      </main>
    </div>
  );
}
