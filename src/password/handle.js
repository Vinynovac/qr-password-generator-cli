import permittedCharacters from "./utils/permitted-characters.js";

async function handle() {
    let password = "";
    const passwordLength = parseInt(process.env.PASSWORD_LENGTH, 10) || 12; // valor padrão 8
    const characters = await permittedCharacters();

    if (characters.length === 0) {
        throw new Error("Nenhum conjunto de caracteres permitido foi configurado.");
    }

    for (let i = 0; i < passwordLength; i++) {
        const index = Math.floor(Math.random() * characters.length);
        password += characters[index];
    }

    return password;
}

export default handle;
