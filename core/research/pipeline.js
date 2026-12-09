import { validate } from "./validate.js";
import { ResearchStore } from "./store.js";

export class ResearchPipeline {
    constructor(store = new ResearchStore()) {
        this.store = store;
    }

    async submit(record) {
        const result = validate("research", record);

        if (!result.valid) {
            const details = result.errors
                .map(error => `${error.field}: ${error.message}`)
                .join("; ");

            throw new Error(
                `Research-Pipeline: Validierung fehlgeschlagen: ${details}`
            );
        }

        return this.store.save(record);
    }

    async run(provider, request) {
        if (!provider || typeof provider.research !== "function") {
            throw new Error(
                "Ungültiger Research-Provider: research() fehlt."
            );
        }

        const record = await provider.research(request);

        return this.submit(record);
    }

    async get(id) {
        return this.store.get(id);
    }

    async list() {
        return this.store.list();
    }
}
