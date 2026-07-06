from openai import OpenAI

client = OpenAI(
    base_url="http://127.0.0.1:1234/v1",
    api_key="lm-studio"
)

with open("note.txt", "r", encoding="utf-8") as f:
    text = f.read()

response = client.chat.completions.create(
    model="openai/gpt-oss-20b",
    messages=[
        {"role": "system", "content": "Summarize in three bullet points."},
        {"role": "user", "content": text}
    ]
)

print(response.choices[0].message.content)
