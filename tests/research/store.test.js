import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs/promises";
import os from "node:os";
import path from "node:path";

import { ResearchStore } from "../../core/research/store.js";

function createRecord(id = "RES-001") {
    return {
        research_id: id,
        question: "What are current market trends?",
        module: "ecommerce",
        research_date: "2026-12-09",
        findings: [
            {
                claim: "Example research finding",
                claim_type: "fact",
                source_title: "Example Source",
                publisher: "Example Publisher",
                url: "https://example.com/research",
                publication_date: "2026-12-01",
                access_date: "2026-12-09",
                confidence: "high"
            }
        ],
        limitations: [],
        recommendations: ["Conduct further research"]
    };
}

async function createTestStore(t) {
    const directory = await fs.mkdtemp(
        path.join(os.tmpdir(), "bizcore-research-")
    );

    t.after(async () => {
        await fs.rm(directory, { recursive: true, force: true });
    });

    return new ResearchStore(directory);
}

test("Research Store: Datensatz speichern und abrufen", async t => {
    const store = await createTestStore(t);
    const record = createRecord();

    await store.save(record);

    const loaded = await store.get("RES-001");

    assert.deepEqual(loaded, record);
});

test("Research Store: vorhandene ID darf nicht überschrieben werden", async t => {
    const store = await createTestStore(t);

    await store.save(createRecord());

    await assert.rejects(
        () => store.save(createRecord()),
        /existiert bereits/
    );
});

test("Research Store: alle Datensätze auflisten", async t => {
    const store = await createTestStore(t);

    await store.save(createRecord("RES-001"));
    await store.save(createRecord("RES-002"));

    const records = await store.list();

    assert.equal(records.length, 2);
    assert.deepEqual(
        records.map(record => record.research_id),
        ["RES-001", "RES-002"]
    );
});

test("Research Store: ungültige Datensätze werden nicht gespeichert", async t => {
    const store = await createTestStore(t);

    await assert.rejects(
        () => store.save({
            research_id: "RES-003",
            question: ""
        }),
        /Ungültiger Research-Datensatz/
    );

    assert.deepEqual(await store.list(), []);
});

test("Research Store: unsichere IDs werden abgelehnt", async t => {
    const store = await createTestStore(t);

    await assert.rejects(
        () => store.save(createRecord("../outside")),
        /Ungültige Research-ID/
    );
});

test("Research Store: unbekannte ID liefert null", async t => {
    const store = await createTestStore(t);

    assert.equal(await store.get("RES-999"), null);
});
