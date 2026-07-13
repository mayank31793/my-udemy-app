"use server";

import { writeFile } from "fs/promises";
import { redirect } from "next/navigation";
import { saveMeal } from "@/lib/meals.js";

export async function handleAction(formData) {
    const name = formData.get("name");
    const email = formData.get("email");
    const image = formData.get("image");
    const bytes = await image.arrayBuffer();
    const buffer = Buffer.from(bytes);

    await writeFile(`public/images/${image.name}`, buffer);

    const imagePath = `/images/${image.name}`;

    await saveMeal({ name, email, imagePath });

    redirect("/");
}
