import Image from "next/image";
import mygrid from "./mealsgrid.module.css";
import Link from "next/link";

const Mealsgrid = ({ meals }) => {
    console.log("meals => ", meals);
    return (
        <div className={mygrid.mymealsgrid}>
            {meals.map((res) => (
                <div key={res.id}>
                    <Image src={res.image} width={200} height={200} alt={res.summary} />
                    <p>{res.title}</p>
                    <Link href={'/meals/' + res.slug}>Get Meal</Link>
                </div>
            ))}
        </div>
    );
};

export default Mealsgrid;
