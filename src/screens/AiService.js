import axios from "axios";

const API_KEY = process.env.EXPO_PUBLIC_OPENROUTER_API_KEY;
export const getAIAdvice = async (summary) => {
  try {
    const response = await axios.post(
      "https://openrouter.ai/api/v1/chat/completions",
      {
        model: "openai/gpt-oss-20b",
        messages: [
          {
            role: "user",
            content: `
You are a professional financial advisor.

Analyze this expense summary:

${summary}

Provide:

1. Spending Analysis
2. Highest Spending Area
3. Unnecessary Expenses
4. Savings Suggestions
5. Monthly Budget Plan
6. Financial Health Score (1-10)

Use Indian Rupees.
Use emojis.
Keep response easy to understand.
`,
          },
        ],
      },
      {
        headers: {
          Authorization: `Bearer ${API_KEY}`,
          "Content-Type": "application/json",
        },
      }
    );

    return response.data.choices[0].message.content;
  } catch (error) {
    console.log("ERROR:", error?.response?.data);

    return `
❌ AI service unavailable.

Possible reasons:
• Invalid API Key
• Free credits exhausted
• OpenRouter server issue

Please check your API key.
`;
  }
};
