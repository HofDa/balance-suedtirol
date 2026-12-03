import assert from "node:assert/strict";
import test from "node:test";
import { availableRooms } from "../src/features/house-tour/config/rooms";
import { everydayUnits } from "../src/features/house-tour/config/game-copy";
import { optionIcons } from "../src/features/house-tour/config/option-icons";
import { presetsOnly } from "../src/features/house-tour/model/calculator";
import { SOUTH_TYROL_HOUSEHOLD_KWH_PER_PERSON, alternativeValues, bestCaseSaving, bestSaving, optionValues, presetFor, totalValues } from "../src/features/house-tour/model/calculator";
import { POINTS, co2Contributions, discovery, levers, whatIfScores, whatIfTotals } from "../src/features/house-tour/model/game";
import { answerRange, electricityShare, heatingBillUnit, landmark, yearInPictures } from "../src/features/house-tour/model/everyday";
import { initialTourState, restoreTourState, tourReducer } from "../src/features/house-tour/model/reducer";
import type { TourState } from "../src/features/house-tour/model/types";

const allQuestions = availableRooms.flatMap((room) => room.questions);
const question = (id: string) => allQuestions.find((item) => item.id === id)!;

test("eine Alltagsgröße gibt es genau dort, wo der Rechner einen Wert liefert", () => {
  for (const item of allQuestions) {
    const values = item.options.map((option) => optionValues(item.id, option.id, {}, {}));
    const measurable = values.some((value) => value.co2Kg > 0 || value.waterL > 0);
    assert.equal(measurable, Boolean(everydayUnits[item.id]), item.id);
  }
});

test("Punkte gibt es fürs Entdecken, nie für eine sparsamere Antwort", () => {
  const thrifty = discovery({ answers: { "bath-shower": "bath-eco" }, cardsRead: {} });
  const lavish = discovery({ answers: { "bath-shower": "bath-long" }, cardsRead: {} });
  assert.equal(thrifty.points, lavish.points);

  const explored = discovery({
    answers: { "bath-shower": "bath-long", "garden-structures": "none" },
    cardsRead: { "bath-shower": true }
  });
  assert.equal(explored.points, 2 * POINTS.found + POINTS.card);
});

test("eine Karte zählt einmal", () => {
  let state = tourReducer(initialTourState, { type: "SELECT_ANSWER", questionId: "bath-shower", optionId: "bath-long" });
  state = tourReducer(state, { type: "READ_CARD", questionId: "bath-shower" });
  state = tourReducer(state, { type: "READ_CARD", questionId: "bath-shower" });
  assert.equal(discovery(state).cardsRead, 1);
});

test("Was-wäre-wenn ändert nie die echten Antworten oder die echte Bilanz", () => {
  const answers: Record<string, string> = { "bath-shower": "bath-long", "mobility-km": "car-combustion" };
  let state: TourState = { ...initialTourState, answers };
  const before = totalValues(state.answers, state.adjustments);
  state = tourReducer(state, { type: "SET_WHAT_IF", questionId: "mobility-km", optionId: "car-electric" });
  assert.deepEqual(state.answers, answers);
  assert.deepEqual(totalValues(state.answers, state.adjustments), before);
  const hypothetical = whatIfTotals(state.answers, state.adjustments, state.whatIf);
  assert.ok(hypothetical.co2Kg < before.co2Kg);
  // Was-wäre-wenn für unbeantwortete Fragen gibt es nicht.
  state = tourReducer(state, { type: "SET_WHAT_IF", questionId: "kitchen-diet", optionId: "diet-plant" });
  assert.equal(state.whatIf["kitchen-diet"], undefined);
  state = tourReducer(state, { type: "CLEAR_WHAT_IF" });
  assert.deepEqual(state.whatIf, {});
});

test("ein Hebel empfiehlt nie etwas, das der Artenvielfalt schadet", () => {
  const answers = { "garden-ground": "lawn" };
  const found = levers(answers, {}, totalValues(answers, {}));
  assert.equal(found[0]?.best.id, "natural-bed");
  assert.ok(found[0]!.biodiversityGain > 0);
  for (const item of allQuestions) for (const option of item.options) {
    const single = { [item.id]: option.id };
    for (const lever of levers(single, {}, totalValues(single, {}))) {
      assert.ok((lever.best.impact.biodiversity ?? 0) >= (lever.current.impact.biodiversity ?? 0), lever.questionId);
      assert.ok(!lever.best.regionalAverage, lever.questionId);
    }
  }
});

test("reine Biodiversitäts-Antworten und Schottergärten erscheinen als Hebel im Was-wäre-wenn", () => {
  const answers = {
    "garden-ground": "gravel",
    "garden-plants": "few",
    "garden-structures": "none"
  };
  const found = levers(answers, {}, totalValues(answers, {}));
  assert.deepEqual(
    found.map((lever) => [lever.questionId, lever.best.id]).sort(),
    [
      ["garden-ground", "natural-bed"],
      ["garden-plants", "native"],
      ["garden-structures", "diverse"]
    ]
  );
  for (const lever of found) assert.ok(lever.biodiversityGain >= 13, lever.questionId);
  const scoresNow = whatIfScores(answers, {}, {});
  const scoresWithLevers = whatIfScores(answers, {}, {
    "garden-ground": "natural-bed",
    "garden-plants": "native",
    "garden-structures": "diverse"
  });
  assert.ok(scoresWithLevers.biodiversity > scoresNow.biodiversity);
});

test("auch der Satz unter der Antwort empfiehlt nie Schotter oder „Weiß ich nicht“", () => {
  const savingFor = (questionId: string, optionId: string) => {
    const answers = { [questionId]: optionId };
    const item = question(questionId);
    const current = item.options.find((option) => option.id === optionId)!;
    const results = item.options.map((option) => ({ option, values: alternativeValues(questionId, option.id, answers, {}) }));
    return bestSaving(current, optionValues(questionId, optionId, answers, {}), results);
  };
  assert.equal(savingFor("garden-ground", "lawn").option?.id, "natural-bed");
  // Das Beet ist schon die beste Wahl für die Natur: Schotter spart zwar Wasser, ist aber keine Empfehlung.
  assert.equal(savingFor("garden-ground", "natural-bed").option, undefined);
  assert.equal(bestCaseSaving("garden-ground", { "garden-ground": "natural-bed" }, {}).waterL, 0);
  for (const item of allQuestions) for (const option of item.options) {
    const best = savingFor(item.id, option.id).option;
    if (!best) continue;
    assert.ok((best.impact.biodiversity ?? 0) >= (option.impact.biodiversity ?? 0), `${item.id}/${option.id}`);
    assert.ok(!best.regionalAverage, `${item.id}/${option.id}`);
  }
});

test("die getippte Zahl wählt die Option mit der nächsten Vorgabe", () => {
  const diet = question("kitchen-diet");
  assert.deepEqual(
    [0, 1, 3, 4, 8, 9, 12, 21].map((count) => presetFor(diet, count).id),
    ["diet-plant", "diet-plant", "diet-plant", "diet-mixed", "diet-mixed", "diet-meat", "diet-meat", "diet-meat"]
  );
});

test("eine eingegebene Zahl wird nie zu „Weiß ich nicht“", () => {
  const electricity = question("living-tv-streaming");
  assert.equal(presetFor(electricity, 950).id, "electricity-medium");
  assert.equal(presetFor(electricity, 3000).id, "electricity-high");
});

test("Mittel und „Weiß ich nicht“ beim Strom stehen auf dem gemessenen Südtiroler Durchschnitt", () => {
  const { adjust } = question("living-tv-streaming");
  const measured = Math.round(SOUTH_TYROL_HOUSEHOLD_KWH_PER_PERSON / adjust!.step) * adjust!.step;
  assert.equal(adjust!.defaults["electricity-medium"], measured);
  assert.equal(adjust!.defaults["electricity-average"], measured);
});

test("bei reinen Mengenvorgaben bleibt der Hebel, auch wenn die eigene Zahl eingetragen ist", () => {
  const answers = { "kitchen-diet": "diet-meat" };
  const adjustments = { "kitchen-diet": 14 };
  const lever = levers(answers, adjustments, totalValues(answers, adjustments)).find((item) => item.questionId === "kitchen-diet");
  assert.equal(lever?.best.id, "diet-plant");
  // 14 eigene gegen 1 vorgegebene Fleischmahlzeit pro Woche.
  const expected = optionValues("kitchen-diet", "diet-meat", answers, adjustments).co2Kg -
    optionValues("kitchen-diet", "diet-plant", answers, {}).co2Kg;
  assert.ok(Math.abs(lever!.saving.co2Kg - expected) < 1e-9);
  assert.ok(Math.abs(bestCaseSaving("kitchen-diet", answers, adjustments).co2Kg - expected) < 1e-9);
  const tried = whatIfTotals(answers, adjustments, { "kitchen-diet": "diet-plant" });
  assert.ok(Math.abs(totalValues(answers, adjustments).co2Kg - tried.co2Kg - expected) < 1e-9);
});

test("bei Fragen mit eigenem Faktor bleibt die eigene Menge im Vergleich stehen", () => {
  const answers = { "bath-shower": "bath-long" };
  const adjustments = { "bath-shower": 4 };
  const lever = levers(answers, adjustments, totalValues(answers, adjustments)).find((item) => item.questionId === "bath-shower");
  const expected = optionValues("bath-shower", "bath-long", answers, adjustments).waterL -
    optionValues("bath-shower", "bath-eco", answers, adjustments).waterL;
  assert.ok(Math.abs(lever!.saving.waterL - expected) < 1e-9);
});

test("höchstens drei Vorhaben, nur aus beantworteten Fragen", () => {
  let state: TourState = { ...initialTourState };
  state.answers = { "bath-shower": "bath-long", "bath-toilet": "flush-full", "kitchen-diet": "diet-meat", "mobility-km": "car-combustion" };
  for (const id of ["bath-shower", "bath-toilet", "kitchen-diet", "mobility-km", "garden-ground"]) {
    state = tourReducer(state, { type: "TOGGLE_GOAL", questionId: id });
  }
  assert.deepEqual(state.goals, ["bath-shower", "bath-toilet", "kitchen-diet"]);
  state = tourReducer(state, { type: "TOGGLE_GOAL", questionId: "bath-toilet" });
  assert.deepEqual(state.goals, ["bath-shower", "kitchen-diet"]);
});

test("gespeicherte Spielstände werden bereinigt", () => {
  const restored = restoreTourState({
    answers: { "bath-shower": "bath-eco" },
    // Tipps aus der früheren Schätzrunde fallen beim Laden still weg.
    guesses: { "bath-shower": { kind: "estimate", guess: 10, actual: 12 } },
    cardsRead: { "bath-shower": true, invented: true, "bath-toilet": "yes" },
    whatIf: { "bath-shower": "bath-long", "bath-toilet": "flush-saving" },
    goals: ["bath-shower", "bath-toilet", 7]
  });
  assert.ok(!("guesses" in restored));
  assert.deepEqual(restored.cardsRead, { "bath-shower": true });
  assert.deepEqual(restored.whatIf, { "bath-shower": "bath-long" });
  assert.deepEqual(restored.goals, ["bath-shower"]);
});

test("Alltagsgrößen betreffen existierende Fragen", () => {
  for (const id of Object.keys(everydayUnits)) assert.ok(question(id), id);
});

test("Vergleiche unter den Reglern nehmen den größten, der hineinpasst", () => {
  assert.equal(landmark("distance", 20), null);
  assert.deepEqual(landmark("distance", 45), { key: "meran", times: 1.5 });
  assert.deepEqual(landmark("distance", 12000), { key: "rome", times: 8.6 });
  assert.deepEqual(landmark("distance", 40000), { key: "earth", times: 1 });
  assert.deepEqual(landmark("area", 80), { key: "parking", times: 6.4 });
  assert.deepEqual(landmark("area", 400), { key: "tennis", times: 1.5 });
});

test("Heizung erscheint in der Einheit der Rechnung, Strom gegen den Südtiroler Schnitt", () => {
  // 1.000 Smc Gas sind 10.700 kWh bei 10,7 kWh je Smc (ARERA).
  assert.equal(Math.round(heatingBillUnit("heat-gas")!.kwhPerUnit * 1000), 10700);
  // Rund 10 kWh je Liter Heizöl (ISPRA, 0,84 kg/l).
  assert.equal(Math.round(heatingBillUnit("heat-oil")!.kwhPerUnit), 10);
  assert.equal(heatingBillUnit("heat-pump"), null);
  // 510,7 GWh ÷ 539.679 Personen ≈ 946 kWh.
  assert.equal(electricityShare(946), 1);
  assert.equal(electricityShare(1500), 1.6);
  assert.equal(electricityShare(0), null);
});

test("die CO₂-Rangliste ist absteigend, summiert sich zu 100 % und lässt Nullposten weg", () => {
  const answers = { "kitchen-diet": "diet-meat", "bath-shower": "bath-long", "living-plants": "some-plants", "mobility-km": "car-none" };
  const rows = co2Contributions(answers, {});
  assert.deepEqual(rows.map((row) => row.questionId), ["kitchen-diet", "bath-shower"]);
  assert.ok(Math.abs(rows.reduce((sum, row) => sum + row.share, 0) - 1) < 1e-9);
  assert.ok(Math.abs(rows.reduce((sum, row) => sum + row.co2Kg, 0) - totalValues(answers, {}).co2Kg) < 1e-9);
});

test("das Jahr in Bildern behauptet nichts für leere Werte", () => {
  assert.deepEqual(yearInPictures({ co2Kg: 0, waterL: 0, energyKwh: 0 }), { water: null, co2: null, car: null });
  const year = yearInPictures({ co2Kg: 4200, waterL: 27000, energyKwh: 0 });
  assert.equal(year.water, "180 volle Badewannen");
  assert.equal(year.co2, "4,2 Tonnen CO₂");
  assert.equal(year.car, "14-mal mit dem Auto nach Rom und zurück");
});

test("jede Antwort im Schritt „Art“ hat ein Symbol, und keins ist übrig", () => {
  const withKind = allQuestions.filter((item) => !(item.adjust && presetsOnly(item)));
  assert.deepEqual(Object.keys(optionIcons).sort(), withKind.map((item) => item.id).sort());
  for (const item of withKind) {
    assert.deepEqual(Object.keys(optionIcons[item.id]).sort(), item.options.map((option) => option.id).sort(), item.id);
    // „Weiß ich nicht“ sieht überall gleich aus.
    for (const option of item.options) {
      if (option.regionalAverage) assert.equal(optionIcons[item.id][option.id], "circle-help", option.id);
    }
  }
});

test("die Spannweite misst in der Größe des Satzes und fehlt, wo es keine gibt", () => {
  const shower = question("bath-shower").options.map((option) => optionValues("bath-shower", option.id, {}, {}));
  const long = optionValues("bath-shower", "bath-long", {}, {});
  const eco = optionValues("bath-shower", "bath-eco", {}, {});
  assert.equal(answerRange("bath-shower", long, shower)?.position, 1);
  assert.equal(answerRange("bath-shower", eco, shower)?.position, 0);

  const diet = question("kitchen-diet").options.map((option) => optionValues("kitchen-diet", option.id, {}, {}));
  const mixed = answerRange("kitchen-diet", optionValues("kitchen-diet", "diet-mixed", {}, {}), diet)!;
  assert.ok(mixed.position > 0 && mixed.position < 1);

  const plants = question("garden-plants").options.map((option) => optionValues("garden-plants", option.id, {}, {}));
  assert.equal(answerRange("garden-plants", plants[0], plants), null);
});

test("die Personenzahl teilt die Rechnung, und eine eingetragene Rechnung bleibt beim Ändern stehen", () => {
  let state = tourReducer(initialTourState, { type: "SELECT_ANSWER", questionId: "bedroom-heating", optionId: "heat-gas" });
  state = tourReducer(state, { type: "SET_ADJUSTMENT", questionId: "bedroom-heating", quantity: 9000 });
  state = tourReducer(state, { type: "SET_HOUSEHOLD_SIZE", size: 3 });
  // 9.000 kWh für eine Person waren die Rechnung; zu dritt sind es 3.000 pro Kopf.
  assert.equal(state.adjustments["bedroom-heating"], 3000);
  assert.equal(state.householdSize, 3);
  // Mengen ohne Haushaltsbezug bleiben unberührt.
  state = tourReducer(state, { type: "SET_ADJUSTMENT", questionId: "bath-shower", quantity: 4 });
  state = tourReducer(state, { type: "SET_HOUSEHOLD_SIZE", size: 1 });
  assert.equal(state.adjustments["bath-shower"], 4);
  assert.equal(state.adjustments["bedroom-heating"], 9000);
  // Beim Strom folgt die Antwort der geteilten Zahl.
  state = tourReducer(state, { type: "SELECT_ANSWER", questionId: "living-tv-streaming", optionId: "electricity-high" });
  state = tourReducer(state, { type: "SET_ADJUSTMENT", questionId: "living-tv-streaming", quantity: 2500 });
  state = tourReducer(state, { type: "SET_HOUSEHOLD_SIZE", size: 3 });
  assert.equal(state.answers["living-tv-streaming"], presetFor(question("living-tv-streaming"), 2500 / 3).id);
  assert.equal(restoreTourState({ householdSize: 99 }).householdSize, 12);
  assert.equal(restoreTourState({}).householdSize, 1);
});
