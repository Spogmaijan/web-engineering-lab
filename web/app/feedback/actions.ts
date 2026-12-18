"use server";

import { promises as fs } from "fs";
import path from "path";
import { revalidatePath } from "next/cache";

export async function submitFeedback(formData: FormData) {
  const name = formData.get("name")?.toString() || "";
  const email = formData.get("email")?.toString() || "";
  const message = formData.get("message")?.toString() || "";

  if (!name || !email || !message) {
    throw new Error("All fields are required.");
  }

  const filePath = path.join(process.cwd(), "data", "feedback.json");

  const fileContent = await fs.readFile(filePath, "utf8");
  const feedback = JSON.parse(fileContent);

  feedback.push({
    name,
    email,
    message,
    date: new Date().toISOString(),
  });

  await fs.writeFile(filePath, JSON.stringify(feedback, null, 2));

  revalidatePath("/feedback");
}