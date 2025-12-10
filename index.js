import {Client, GatewayIntentBits} from 'discord.js';
import dotenv from 'dotenv';
dotenv.config();

const client=new Client({
    intents:[GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildMessages,
        GatewayIntentBits.MessageContent]})

    client.on('messageCreate',(message)=>{
         if(message.author.bot) 
            return;
        if(message.content.startsWith('create'))
        {
            const url=message.content.split('create')[1];
            return message.reply({
                content: 'Resource being created + '+url,
            });
        }
        console.log(`Message received: ${message.content}`);
    
        message.reply({
            content: 'Hello! This is an automated response from the bot.'
        });
    })

    client.on("interactionCreate", interaction =>{
        interaction.reply("Pong!");
    })
    client.login(process.env.LOGIN_KEY);