import test from "node:test";
import assert from "node:assert/strict";
import { validate } from "../../core/research/validate.js";

test("Business: gültiger Geschäftskontext wird akzeptiert", () => {
    const data = {
        business_name: "Example Business",
        mission: "Digital business development",
        main_goal: "Grow revenue",
        target_audience: "Small businesses",
        business_areas: ["ecommerce", "agency"],
        current_priorities: ["Market research"],
        constraints: ["Limited budget"],
        available_resources: ["Computer"],
        last_updated: "2026-12-09"
    };

    assert.equal(validate("business", data).valid, true);
});

test("Business: fehlendes Pflichtfeld wird abgelehnt", () => {
    const data = {
        business_name: "Example Business"
    };

    const result = validate("business", data);

    assert.equal(result.valid, false);
    assert.ok(result.errors.length > 0);
});

test("Research: gültiger Recherchebericht wird akzeptiert", () => {
    const data = {
        research_id: "RES-001",
        question: "What are current market trends?",
        module: "ecommerce",
        research_date: "2026-12-09",
        findings: [
            {
                claim: "Example finding",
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

    assert.equal(validate("research", data).valid, true);
});

test("Research: fehlende Quellenangaben werden abgelehnt", () => {
    const data = {
        research_id: "RES-002",
        question: "Market research",
        module: "ecommerce",
        research_date: "2026-12-09",
        findings: [
            {
                claim: "Unverified finding",
                claim_type: "fact",
                confidence: "high"
            }
        ],
        limitations: [],
        recommendations: []
    };

    assert.equal(validate("research", data).valid, false);
});

test("Opportunity: gültige Geschäftschance wird akzeptiert", () => {
    const data = {
        id: "OPP-001",
        title: "New market opportunity",
        module: "agency",
        description: "An example opportunity",
        evidence: ["Market demand identified"],
        assumptions: ["Demand will continue"],
        impact_score: 8,
        effort_score: 4,
        confidence_score: 7,
        risks: ["Competition"],
        recommended_next_step: "Validate market demand",
        status: "identified"
    };

    assert.equal(validate("opportunity", data).valid, true);
});

test("Opportunity: Bewertungswert über 10 wird abgelehnt", () => {
    const data = {
        id: "OPP-002",
        title: "Invalid opportunity",
        module: "agency",
        description: "Test",
        evidence: [],
        assumptions: [],
        impact_score: 15,
        effort_score: 4,
        confidence_score: 7,
        risks: [],
        recommended_next_step: "Review",
        status: "identified"
    };

    assert.equal(validate("opportunity", data).valid, false);
});

test("Unbekannter Datentyp wird zurückgewiesen", () => {
    assert.throws(
        () => validate("unknown", {}),
        /Unbekannter Datentyp/
    );
});
