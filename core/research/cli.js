import fs from "node:fs/promises";
import path from "node:path";
import { ResearchStore } from "./store.js";

const store = new ResearchStore();

async function main() {
    const [command, argument] = process.argv.slice(2);

    switch (command) {
        case "list": {
            const records = await store.list();

            if (records.length === 0) {
                console.log("Noch keine Research-Datensätze vorhanden.");
                return;
            }

            console.log(`Research-Datensätze: ${records.length}\n`);

            for (const record of records) {
                console.log(
                    `${record.research_id} | ${record.module} | ${record.question}`
                );
            }
            break;
        }

        case "get": {
            if (!argument) {
                throw new Error("Bitte eine Research-ID angeben.");
            }

            const record = await store.get(argument);

            if (!record) {
                throw new Error(`Datensatz nicht gefunden: ${argument}`);
            }

            console.log(JSON.stringify(record, null, 2));
            break;
        }

        case "save": {
            if (!argument) {
                throw new Error("Bitte einen JSON-Dateipfad angeben.");
            }

            const filePath = path.resolve(argument);
            let content = await fs.readFile(filePath, "utf8");

            content = content.replace(/^\uFEFF/, "");

            const record = JSON.parse(content);
            await store.save(record);

            console.log("Research-Datensatz erfolgreich gespeichert.");
            console.log(`ID: ${record.research_id}`);
            break;
        }

        default:
            console.log("BIZCORE AI – Research CLI");
            console.log("");
            console.log("Verwendung:");
            console.log("npm run research -- list");
            console.log("npm run research -- get <ID>");
            console.log("npm run research -- save <datei.json>");
            process.exitCode = 1;
    }
}

main().catch(error => {
    console.error("FEHLER:", error.message);
    process.exitCode = 1;
});
