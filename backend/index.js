import express from "express";
import dotenv from "dotenv";
import openApi from "openai";

const app = express();
app.use(express.json());
dotenv.config();
const client= new openApi({
    apiKey: process.env.OPENAI_API_KEY,
});

const PORT = 3000;

app.get('/', (req, res) => {
    res.send('Hello Tarun, your backend is working!');
});

app.post('/api/chat/',async (req,res)=>{
    try{
        const {prompt} = req.body;
        if(!prompt){
            return res.status(400).json({error:'Prompt required'});
        }

        const completion = await client.chat.completions.create({
          model: "gpt-4o-mini",
          messages: [
            // { role: "system", content: "You are a storyteller." },
            { role: "user", content: prompt }
          ]
        });

        const gptResponse = completion.choices[0].message.content;
        res.json({reply: gptResponse});
    } catch(error){
        console.error('Error calling OpenAi: ',error);
        res.status(500).json({error: 'Failed to communicate'});
    }
});



app.listen(PORT,()=>{
    console.log(`server is running on ${PORT}`)
})
// console.log(response.choices[0].message.content);
