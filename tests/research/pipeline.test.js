import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs/promises";
import os from "node:os";
import path from "node:path";

import { ResearchStore } from "../../core/research/store.js";
import { ResearchPipeline } from "../../core/research/pipeline.js";

function createRecord(id = "RES-PIPE-001") {
    return {
        research_id: id,
        question: "Testfrage für die Research-Pipeline",
        module: "ecommerce",
        research_date: "2026-12-09",
        findings: [
            {
                claim: "Dies ist eine ausdrücklich gekennzeichnete Testannahme.",
                claim_type: "assumption",
                source_title: "Interner Test",
                publisher: "BIZCORE AI",
                url: "https://example.com",
                access_date: "2026-12-09",
                confidence: "low"
            }
        ],
        limitations: ["Keine echte Recherche durchgeführt."],
        recommendations: ["Test erfolgreich ausführen."]
    };
}

async function createPipeline(t) {
    const directory = await fs.mkdtemp(
        path.join(os.tmpdir(), "bizcore-pipeline-")
    );

    t.after(async () => {
        await fs.rm(directory, { recursive: true, force: true });
    });

    const store = new ResearchStore(directory);
    return new ResearchPipeline(store);
}

test("Research Pipeline: gültigen Datensatz einreichen und abrufen", async (t) => {
    const pipeline = await createPipeline(t);
    const record = createRecord();

    await pipeline.submit(record);

    const stored = await pipeline.get(record.research_id);

    assert.deepEqual(stored, record);
});

test("Research Pipeline: ungültige Daten werden abgelehnt", async (t) => {
    const pipeline = await createPipeline(t);
    const record = createRecord();

    delete record.question;

    await assert.rejects(
        () => pipeline.submit(record),
        /Validierung fehlgeschlagen/
    );

    const records = await pipeline.list();
    assert.equal(records.length, 0);
});

test("Research Pipeline: vorhandene Research-ID wird nicht überschrieben", async (t) => {
    const pipeline = await createPipeline(t);
    const record = createRecord();

    await pipeline.submit(record);

    await assert.rejects(
        () => pipeline.submit(record),
        /existiert bereits/
    );

    const stored = await pipeline.get(record.research_id);
    assert.deepEqual(stored, record);
});

test("Research Pipeline: Provider-Ergebnis wird validiert und gespeichert", async (t) => {
    const pipeline = await createPipeline(t);
    const record = createRecord("RES-PROVIDER-001");

    const provider = {
        async research(request) {
            assert.equal(request.question, "Testfrage vom Provider");
            return record;
        }
    };

    await pipeline.run(provider, {
        question: "Testfrage vom Provider",
        module: "ecommerce"
    });

    const stored = await pipeline.get(record.research_id);
    assert.deepEqual(stored, record);
});

test("Research Pipeline: ungültiger Provider wird abgelehnt", async (t) => {
    const pipeline = await createPipeline(t);

    await assert.rejects(
        () => pipeline.run({}, { question: "Test" }),
        /research\(\) fehlt/
    );
});
