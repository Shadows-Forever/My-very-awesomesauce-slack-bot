import {App} from "@slack/bolt"
import {config} from "dotenv";
import { VercelReceiver } from "@vercel/slack-bolt";

config();

const receiver = new VercelReceiver();

const app = new App({
    token: process.env.SLACK_BOT_TOKEN!,
    signingSecret: process.env.SLACK_SIGNING_SECRET!,
    receiver,
    deferInitialization: true,
});

    app.event("member_joined_channel", async ({event, say}) => {
        if (event.channel === process.env.CHANNEL_ID) {
            await say(`HAIIII <@${event.user}> SIGMA 6'2 MAFIA BOSS WELCOME TO THE MAID CAFE`)
        }
    });

    app.message("femboys", async ({message, say}) => {
        await say (`<@U0ACZ91FG75> is the biggest femboy ever, trust!`)
    });

    app.message("divi", async ({message, say}) => {
        await say (`You should totally play Shattercore at https://divybhawnani.itch.io/shattercore`)
    });

    app.event("member_left_channel", async ({event, say}) => {
        if (event.channel === process.env.CHANNEL_ID) {
            await say(`NOOOOO SIGMA DADDY <@${event.user}> LEFT THE MAID CAFE :( COME BACK SOON SENPAI`)
        }
    });

    export default {fetch: receiver.fetch};