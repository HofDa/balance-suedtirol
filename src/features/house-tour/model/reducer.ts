import type { TourAction, TourState } from "./types";
import { availableRooms } from "../config/rooms";
import { presetFor, presetsOnly } from "./calculator";
import { MAX_GOALS } from "./game";

export const MAX_HOUSEHOLD_SIZE = 12;
const clampHousehold = (size: unknown) =>
  typeof size === "number" && Number.isFinite(size) ? Math.min(MAX_HOUSEHOLD_SIZE, Math.max(1, Math.round(size))) : 1;

const recordOrEmpty = <T>(value: unknown): Record<string, T> =>
  value && typeof value === "object" && !Array.isArray(value)
    ? value as Record<string, T>
    : {};

const questions = new Map(
  availableRooms.flatMap((room) => room.questions.map((question) => [question.id, question] as const))
);

const clampAdjustment = (questionId: string, quantity: number) => {
  const adjust = questions.get(questionId)?.adjust;
  if (!adjust || !Number.isFinite(quantity)) return undefined;
  return Math.min(adjust.max, Math.max(adjust.min, quantity));
};

function sanitizeAnswers(value: unknown) {
  const source = recordOrEmpty<unknown>(value);
  return Object.fromEntries(
    Object.entries(source).filter(([questionId, optionId]) =>
      typeof optionId === "string" && questions.get(questionId)?.options.some((option) => option.id === optionId)
    )
  ) as Record<string, string>;
}

function sanitizeAdjustments(value: unknown) {
  const source = recordOrEmpty<unknown>(value);
  const clean: Record<string, number> = {};
  for (const [questionId, quantity] of Object.entries(source)) {
    if (typeof quantity !== "number") continue;
    const clamped = clampAdjustment(questionId, quantity);
    if (clamped !== undefined) clean[questionId] = clamped;
  }
  return clean;
}

function sanitizeSkipped(value: unknown, answers: Record<string, string>) {
  const source = recordOrEmpty<unknown>(value);
  return Object.fromEntries(
    Object.entries(source).filter(([questionId, skipped]) =>
      skipped === true && questions.has(questionId) && !answers[questionId]
    )
  ) as Record<string, boolean>;
}

function sanitizeCards(value: unknown) {
  const source = recordOrEmpty<unknown>(value);
  return Object.fromEntries(
    Object.entries(source).filter(([questionId, read]) => read === true && questions.has(questionId))
  ) as Record<string, true>;
}

function sanitizeWhatIf(value: unknown, answers: Record<string, string>) {
  const source = recordOrEmpty<unknown>(value);
  return Object.fromEntries(
    Object.entries(source).filter(([questionId, optionId]) =>
      Boolean(answers[questionId]) &&
      typeof optionId === "string" &&
      questions.get(questionId)?.options.some((option) => option.id === optionId)
    )
  ) as Record<string, string>;
}

function sanitizeGoals(value: unknown, answers: Record<string, string>) {
  if (!Array.isArray(value)) return [];
  return [...new Set(value.filter((id): id is string => typeof id === "string" && Boolean(answers[id])))].slice(0, MAX_GOALS);
}

export const initialTourState: TourState = {
  view: "house",
  activeRoom: null,
  activeQuestionIndex: 0,
  objectOpen: false,
  answers: {},
  skippedQuestions: {},
  adjustments: {},
  cardsRead: {},
  whatIf: {},
  goals: [],
  householdSize: 1
};

export function tourReducer(state: TourState, action: TourAction): TourState {
  switch (action.type) {
    case "OPEN_HOUSE":
      return { ...state, view: "house", activeRoom: null, objectOpen: false };
    case "OPEN_ROOM":
      return {
        ...state,
        view: "room",
        activeRoom: action.roomId,
        activeQuestionIndex: action.questionIndex ?? 0,
        // Der Gegenstand ist in der Szene schon hervorgehoben; ein eigener
        // Entdecken-Schritt davor kostete je Objekt einen Tipp ohne Inhalt.
        objectOpen: action.open ?? false
      };
    case "OPEN_OBJECT":
      return { ...state, activeQuestionIndex: action.questionIndex, objectOpen: true };
    case "SELECT_ANSWER": {
      const skippedQuestions = { ...state.skippedQuestions };
      delete skippedQuestions[action.questionId];
      // Die Option setzt die Menge, der Regler verfeinert sie. Bliebe ein alter
      // Reglerwert stehen, hieße „überwiegend pflanzlich“ weiter zwölf
      // Fleischmahlzeiten pro Woche.
      const adjustments = { ...state.adjustments };
      delete adjustments[action.questionId];
      // Ein Was-wäre-wenn bezog sich auf die alte Antwort.
      const whatIf = { ...state.whatIf };
      delete whatIf[action.questionId];
      return {
        ...state,
        answers: { ...state.answers, [action.questionId]: action.optionId },
        skippedQuestions,
        adjustments,
        whatIf
      };
    }
    case "SET_ADJUSTMENT": {
      const quantity = clampAdjustment(action.questionId, action.quantity);
      if (quantity === undefined) return state;
      return {
        ...state,
        adjustments: { ...state.adjustments, [action.questionId]: quantity }
      };
    }
    case "SET_HOUSEHOLD_SIZE": {
      // Eine eingetragene Rechnung gilt für den Haushalt und bleibt stehen;
      // ändert sich die Personenzahl, ändert sich der Anteil pro Person.
      const size = clampHousehold(action.size);
      const adjustments = { ...state.adjustments };
      const answers = { ...state.answers };
      for (const [questionId, quantity] of Object.entries(state.adjustments)) {
        const question = questions.get(questionId);
        if (!question?.adjust?.perHousehold) continue;
        const scaled = clampAdjustment(questionId, (quantity * state.householdSize) / size);
        if (scaled === undefined) continue;
        adjustments[questionId] = scaled;
        // Bei reinen Mengenfragen folgt die Antwort der Zahl.
        if (presetsOnly(question) && answers[questionId]) answers[questionId] = presetFor(question, scaled).id;
      }
      return { ...state, householdSize: size, adjustments, answers };
    }
    case "CLEAR_ADJUSTMENT": {
      const adjustments = { ...state.adjustments };
      delete adjustments[action.questionId];
      return { ...state, adjustments };
    }
    case "SKIP_QUESTION": {
      const answers = { ...state.answers };
      delete answers[action.questionId];
      return {
        ...state,
        answers,
        skippedQuestions: { ...state.skippedQuestions, [action.questionId]: true },
        objectOpen: false
      };
    }
    case "SET_QUESTION":
      // Der Weiter-Weg öffnet das nächste Objekt direkt. Der Entdecken-Zustand
      // (`open: false`) bleibt dem Raumeintritt vorbehalten, sonst verlangt
      // jedes Objekt einen zusätzlichen Klick in die Szene.
      return {
        ...state,
        activeQuestionIndex: action.index,
        objectOpen: action.open ?? false
      };
    case "READ_CARD":
      if (state.cardsRead[action.questionId] || !questions.has(action.questionId)) return state;
      return { ...state, cardsRead: { ...state.cardsRead, [action.questionId]: true } };
    case "SET_WHAT_IF": {
      const whatIf = { ...state.whatIf };
      if (action.optionId && state.answers[action.questionId]) whatIf[action.questionId] = action.optionId;
      else delete whatIf[action.questionId];
      return { ...state, whatIf };
    }
    case "CLEAR_WHAT_IF":
      return Object.keys(state.whatIf).length === 0 ? state : { ...state, whatIf: {} };
    case "TOGGLE_GOAL": {
      if (state.goals.includes(action.questionId)) {
        return { ...state, goals: state.goals.filter((id) => id !== action.questionId) };
      }
      if (state.goals.length >= MAX_GOALS || !state.answers[action.questionId]) return state;
      return { ...state, goals: [...state.goals, action.questionId] };
    }
    case "SHOW_RESULTS":
      return { ...state, view: "results", activeRoom: null, objectOpen: false };
    case "RESTORE": return restoreTourState(action.state);
    case "RESET": return initialTourState;
  }
}

/** Restore only rooms and questions that exist in the current tour. */
export function restoreTourState(input: unknown): TourState {
  const source = recordOrEmpty<unknown>(input);
  const room = availableRooms.find((candidate) => candidate.id === source.activeRoom);
  const requestedView = source.view;
  const view = requestedView === "results" ? "results" : requestedView === "room" && room ? "room" : "house";
  const questionIndex = source.activeQuestionIndex;
  const answers = sanitizeAnswers(source.answers);
  return {
    view,
    activeRoom: view === "room" && room ? room.id : null,
    activeQuestionIndex: room && typeof questionIndex === "number" && Number.isFinite(questionIndex)
      ? Math.min(room.questions.length - 1, Math.max(0, Math.floor(questionIndex)))
      : 0,
    objectOpen: view === "room",
    answers,
    skippedQuestions: sanitizeSkipped(source.skippedQuestions, answers),
    adjustments: sanitizeAdjustments(source.adjustments),
    cardsRead: sanitizeCards(source.cardsRead),
    whatIf: sanitizeWhatIf(source.whatIf, answers),
    goals: sanitizeGoals(source.goals, answers),
    householdSize: clampHousehold(source.householdSize)
  };
}
