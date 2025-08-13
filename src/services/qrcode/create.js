import prompt from "prompt";
import PromptSchemaQRCode from "../../prompts-schema/schema-qrcode.js";
import handle from "./handle.js";

async function createQRCode() {
    prompt.get(PromptSchemaQRCode, handle); 

}

export default createQRCode