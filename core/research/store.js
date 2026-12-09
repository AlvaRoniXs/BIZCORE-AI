import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { validate } from "./validate.js";

const DEFAULT_DIRECTORY = fileURLToPath(
    new URL("../../data/research/", import.meta.url)
);

function validateId(id) {
    if (
        typeof id !== "string" ||
        !/^[A-Za-z0-9][A-Za-z0-9._-]{0,99}$/.test(id) ||
        id === "." ||
        id === ".."
    ) {
        throw new Error(`Ungültige Research-ID: ${id}`);
    }
}

export class ResearchStore {
    constructor(directory = DEFAULT_DIRECTORY) {
        this.directory = path.resolve(directory);
    }

    async init() {
        await fs.mkdir(this.directory, { recursive: true });
    }

    async save(record) {
        const result = validate("research", record);

        if (!result.valid) {
            const details = result.errors
                .map(error => `${error.field}: ${error.message}`)
                .join("; ");

            throw new Error(`Ungültiger Research-Datensatz: ${details}`);
        }

        validateId(record.research_id);
        await this.init();

        const filePath = path.join(
            this.directory,
            `${record.research_id}.json`
        );

        const content = JSON.stringify(record, null, 2) + "\n";

        try {
            await fs.writeFile(filePath, content, {
                encoding: "utf8",
                flag: "wx"
            });
        } catch (error) {
            if (error.code === "EEXIST") {
                throw new Error(
                    `Research-Datensatz existiert bereits: ${record.research_id}`
                );
            }

            throw error;
        }

        return record;
    }

    async get(id) {
        validateId(id);
        await this.init();

        const filePath = path.join(this.directory, `${id}.json`);

        let content;

        try {
            content = await fs.readFile(filePath, "utf8");
        } catch (error) {
            if (error.code === "ENOENT") {
                return null;
            }

            throw error;
        }

        const record = JSON.parse(content);
        const result = validate("research", record);

        if (!result.valid) {
            throw new Error(
                `Gespeicherter Research-Datensatz ist ungültig: ${id}`
            );
        }

        if (record.research_id !== id) {
            throw new Error(`Research-ID stimmt nicht überein: ${id}`);
        }

        return record;
    }

    async list() {
        await this.init();

        const entries = await fs.readdir(this.directory, {
            withFileTypes: true
        });

        const files = entries
            .filter(entry => entry.isFile() && entry.name.endsWith(".json"))
            .map(entry => entry.name)
            .sort();

        const records = [];

        for (const filename of files) {
            const filePath = path.join(this.directory, filename);
            const content = await fs.readFile(filePath, "utf8");
            const record = JSON.parse(content);

            const result = validate("research", record);

            if (!result.valid) {
                throw new Error(
                    `Ungültiger gespeicherter Datensatz: ${filename}`
                );
            }

            const expectedFilename = `${record.research_id}.json`;

            if (filename !== expectedFilename) {
                throw new Error(
                    `Dateiname und Research-ID stimmen nicht überein: ${filename}`
                );
            }

            validateId(record.research_id);
            records.push(record);
        }

        return records;
    }
}
