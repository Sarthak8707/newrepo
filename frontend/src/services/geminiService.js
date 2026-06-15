import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(
 ""
);

export async function generateBookDescription(
  bookName,
  author
) {
  const model = genAI.getGenerativeModel({
    model: "gemini-1.5-flash",
  });

  const prompt = `
Generate a short book description.

Book Name: ${bookName}
Author: ${author}

Requirements:
- Maximum 2-3 lines
- Professional tone
- Do not use bullet points
- Return only the description
`;

  const result = await model.generateContent(prompt);

  return result.response.text();
}