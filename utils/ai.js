import OpenAI from 'openai';
export async function autopilotEngine(prompt){
 if(!process.env.OPENAI_API_KEY)throw new Error('AI provider not configured');
 const client=new OpenAI({apiKey:process.env.OPENAI_API_KEY,timeout:30000,maxRetries:1});
 const response=await client.chat.completions.create({model:process.env.OPENAI_MODEL||'gpt-4o-mini',messages:[{role:'system',content:'You are AuraFlow AI. Provide a draft or plan only. Never claim external actions have been executed.'},{role:'user',content:prompt}],max_tokens:1000});
 const content=response.choices[0]?.message?.content;
 if(!content)throw new Error('Empty AI response');
 return content;
}
