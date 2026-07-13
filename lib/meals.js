import sql from "better-sqlite3";

const db = sql("meals.db");

export async function getMeals() {
    await new Promise((resolve) => setTimeout(resolve, 2000));
    // throw new Error('this is new error')
    return db.prepare("SELECT * FROM meals").all();
}

export async function getMeal(slug) {
    return db.prepare("SELECT * FROM meals WHERE slug = ?").get(slug);
}

export async function saveMeal({ name, email, imagePath }) {
    return db
        .prepare(
            `
        INSERT INTO meals (
            slug,
            title,
            image,
            summary,
            instructions,
            creator,
            creator_email
        )
        VALUES (?, ?, ?, ?, ?, ?, ?)
        `,
        )
        .run(
            `meal-${Date.now()}`, // Unique slug
            "My First Meal", // Hardcoded title
            imagePath, // Uploaded image path
            "This is a demo summary.",
            "These are demo instructions.",
            name, // From form
            email, // From form
        );
}
