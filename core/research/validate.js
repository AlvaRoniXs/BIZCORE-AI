import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import Ajv from "ajv";

const root = process.cwd();
const schemaDir = path.join(root, "schemas");

const ajv = new Ajv({
    allErrors: true,
    strict: true
});

const schemaFiles = {
    business: "business-context.schema.json",
    research: "research-record.schema.json",
    opportunity: "opportunity.schema.json"
};

const validators = {};

for (const [name, filename] of Object.entries(schemaFiles)) {
    const filePath = path.join(schemaDir, filename);

    if (!fs.existsSync(filePath)) {
        throw new Error(`Schema nicht gefunden: ${filePath}`);
    }

    const schema = JSON.parse(fs.readFileSync(filePath, "utf8"));
    validators[name] = ajv.compile(schema);
}

function validate(type, data) {
    const validator = validators[type];

    if (!validator) {
        throw new Error(`Unbekannter Datentyp: ${type}`);
    }

    const valid = validator(data);

    if (!valid) {
        return {
            valid: false,
            errors: validator.errors.map(error => ({
                field: error.instancePath || "/",
                message: error.message,
                keyword: error.keyword
            }))
        };
    }

    return {
        valid: true,
        errors: []
    };
}

function validateFile(type, filePath) {
    if (!fs.existsSync(filePath)) {
        throw new Error(`Datei nicht gefunden: ${filePath}`);
    }

    const absolutePath = path.resolve(filePath);
    const data = JSON.parse(fs.readFileSync(absolutePath, "utf8"));

    return validate(type, data);
}

function main() {
    const args = process.argv.slice(2);

    if (args.length === 0) {
        console.log("BIZCORE AI Research Validator");
        console.log("");
        console.log("Verwendung:");
        console.log("npm run validate -- <business|research|opportunity> <datei.json>");
        process.exitCode = 1;
        return;
    }

    if (args.length !== 2) {
        console.error("Fehler: Bitte Datentyp und Dateipfad angeben.");
        process.exitCode = 1;
        return;
    }

    const [type, filePath] = args;

    try {
        const result = validateFile(type, filePath);

        if (result.valid) {
            console.log("VALID: Datensatz ist korrekt.");
            console.log(`Typ: ${type}`);
            return;
        }

        console.error("INVALID: Datensatz enthält Fehler.");

        for (const error of result.errors) {
            console.error(`- ${error.field}: ${error.message}`);
        }

        process.exitCode = 1;
    } catch (error) {
        console.error("VALIDATOR ERROR:", error.message);
        process.exitCode = 1;
    }
}

if (
    process.argv[1] &&
    import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href
) {
    main();
}

export { validate, validateFile };
