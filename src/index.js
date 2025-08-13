import prompt from "prompt";


import PromptSchemaMain from "./prompts-schema/schema-main.js"
import createQRCode from "./services/qrcode/create.js";
import createPassword from "./password/create.js";
import dotenv from "dotenv";
dotenv.config();



async function main() {
        prompt.get(PromptSchemaMain, async (err, choose) => {

        if(err) console.log(err);
            
        if(choose.select == 1) await createQRCode();
        if(choose.select == 2) await createPassword();

    });

    prompt.start();
}

main();