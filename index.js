import {Client, GatewayIntentBits} from 'discord.js';
import connectDB from './connect.js';
import request from './models/request.js';
import axios from 'axios';
import dotenv from 'dotenv';
import jwt from 'jsonwebtoken';
dotenv.config();

connectDB("mongodb://localhost:27017/discordbotdb");
const client=new Client({
    intents:[GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildMessages,
        GatewayIntentBits.MessageContent]})

    client.on('messageCreate',async (message)=>{
         if(message.author.bot) 
            return;
        if(message.content.startsWith('create'))
        {
            const url=message.content.split('create')[1].trim();
            const userid=message.author.id;

            await request.create({
                userID:userid,
                url:url,
            });
            const token=jwt.sign({user:'discordbot'},process.env.API_KEY);
            try{
                const response=await axios.post('http://localhost:8002/bot/create',{
                    url:url,
                    userID:userid
                    },
                    {
                    headers:{
                        'Content-Type':'application/json',
                        'Authorization': `Bearer ${token}`
                    }
                });
                console.log(response);
           
              const shortid=response.data.shortID;
              console.log("SHORTID:", shortid);
              const shorturl=`http://localhost:8002/${shortid}`;

              return message.reply({
                content: 'URL stored and Resource being created + '+shorturl,
            });
            }catch (err) {
            console.error("AXIOS ERROR STATUS:", err.response?.status);
            console.error("AXIOS ERROR DATA:", err.response?.data);
            console.error("AXIOS ERROR FULL:", err.message);

            return message.reply({
                content: 'URL stored and Resource being created + '+url,
            });

            }
        console.log(`Message received: ${message.content}`);
    
        message.reply({
            content: 'Hello! This is an automated response from the bot.'
        });
    }});
    client.on("interactionCreate", interaction =>{
        interaction.reply("Pong!");
    })
    client.login(process.env.LOGIN_KEY);