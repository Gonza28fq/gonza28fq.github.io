// Traza REAL de un retiro revisado por el guardián de Dos Llaves en preprod (22/12/2026).
// Exportada de GET /guardian/reviews/e7746253-88a5-4b2b-97f6-f7a8545dba6d y recortada. Datos públicos de testnet.
export const REAL_TRACE = {
 "reviewId": "e7746253-88a5-4b2b-97f6-f7a8545dba6d",
 "txHash": "d09166860675e6807139a12198e66a568fb387e4cd2c4dc92e177f0bb687fb2d",
 "reason": "Pago mensual al proveedor de insumos",
 "ada": 25,
 "vault": "26931d708c6e2f9c8288fa27d5a684e68da86ff0302421aa5a72c19f06efc0f0#0",
 "at": "2026-12-22T23:33:54.400Z",
 "integrity": true,
 "chainCalls": 7,
 "model": "claude-opus-5-5",
 "approve": true,
 "risk": "low",
 "rationale": "Approved: this 25 ADA monthly payment to a supplier is a normal everyday expense, well within your limits. The address is new to you, but it's an active wallet, not an empty one, and nobody else seems to be directing the payment.",
 "signals": [
  "New destination you haven't used before",
  "Same request was turned down once before and sent again (only one retry)",
  "You haven't written a note about your normal spending to compare against"
 ],
 "tokens": {
  "in": 1115,
  "out": 380,
  "cache": 1715
 },
 "turns": 2,
 "toolCalls": 3,
 "durationMs": 5892,
 "promptVersion": "risk-reviewer/2",
 "events": [
  {
   "step": "received",
   "outcome": "info",
   "t": 0,
   "prev": "00000000",
   "hash": "3b009690"
  },
  {
   "step": "decode",
   "outcome": "pass",
   "t": 314,
   "prev": "3b009690",
   "hash": "7fe97c94"
  },
  {
   "step": "network",
   "outcome": "pass",
   "t": 333,
   "prev": "7fe97c94",
   "hash": "7e063461"
  },
  {
   "step": "single_vault_input",
   "outcome": "pass",
   "t": 342,
   "prev": "7e063461",
   "hash": "ad24ae35"
  },
  {
   "step": "vault_datum",
   "outcome": "pass",
   "t": 354,
   "prev": "ad24ae35",
   "hash": "bb3ff1ee"
  },
  {
   "step": "settings_reference",
   "outcome": "pass",
   "t": 378,
   "prev": "bb3ff1ee",
   "hash": "0f8293e5"
  },
  {
   "step": "not_paused",
   "outcome": "pass",
   "t": 387,
   "prev": "0f8293e5",
   "hash": "b769d405"
  },
  {
   "step": "owner_signed",
   "outcome": "pass",
   "t": 397,
   "prev": "b769d405",
   "hash": "8fc97d06"
  },
  {
   "step": "required_signers",
   "outcome": "pass",
   "t": 405,
   "prev": "8fc97d06",
   "hash": "c6586e37"
  },
  {
   "step": "no_side_effects",
   "outcome": "pass",
   "t": 414,
   "prev": "c6586e37",
   "hash": "b5b0c47e"
  },
  {
   "step": "inputs",
   "outcome": "pass",
   "t": 423,
   "prev": "b5b0c47e",
   "hash": "d21a6fbb"
  },
  {
   "step": "outputs",
   "outcome": "pass",
   "t": 432,
   "prev": "d21a6fbb",
   "hash": "bbe0ce02"
  },
  {
   "step": "fee",
   "outcome": "pass",
   "t": 441,
   "prev": "bbe0ce02",
   "hash": "3c4af0f4"
  },
  {
   "step": "policy",
   "outcome": "info",
   "t": 455,
   "prev": "3c4af0f4",
   "hash": "675bd8cc"
  },
  {
   "step": "not_frozen",
   "outcome": "pass",
   "t": 462,
   "prev": "675bd8cc",
   "hash": "13bc92f2"
  },
  {
   "step": "daily_limit",
   "outcome": "pass",
   "t": 474,
   "prev": "13bc92f2",
   "hash": "745dbd3c"
  },
  {
   "step": "destination",
   "outcome": "pass",
   "t": 487,
   "prev": "745dbd3c",
   "hash": "549d3f2a"
  },
  {
   "step": "ai_context",
   "outcome": "info",
   "t": 556,
   "prev": "549d3f2a",
   "hash": "796f2e3a"
  },
  {
   "step": "ai_turn",
   "outcome": "info",
   "t": 3215,
   "prev": "796f2e3a",
   "hash": "a3d179a3"
  },
  {
   "step": "ai_tool_call · owner_history",
   "outcome": "info",
   "t": 3231,
   "prev": "a3d179a3",
   "hash": "b56b0a49"
  },
  {
   "step": "ai_tool_result",
   "outcome": "info",
   "t": 3249,
   "prev": "b56b0a49",
   "hash": "10a4f22c"
  },
  {
   "step": "ai_tool_call · destination_profile",
   "outcome": "info",
   "t": 3267,
   "prev": "10a4f22c",
   "hash": "1e22bd9d"
  },
  {
   "step": "ai_tool_result",
   "outcome": "info",
   "t": 3355,
   "prev": "1e22bd9d",
   "hash": "551cd99a"
  },
  {
   "step": "ai_tool_call · owner_policy",
   "outcome": "info",
   "t": 3371,
   "prev": "551cd99a",
   "hash": "5f23064d"
  },
  {
   "step": "ai_tool_result",
   "outcome": "info",
   "t": 3390,
   "prev": "5f23064d",
   "hash": "5d02c9dc"
  },
  {
   "step": "ai_turn",
   "outcome": "info",
   "t": 6410,
   "prev": "5d02c9dc",
   "hash": "24dab2eb"
  },
  {
   "step": "ai_review",
   "outcome": "pass",
   "t": 6438,
   "prev": "24dab2eb",
   "hash": "34e00f9c"
  },
  {
   "step": "decision",
   "outcome": "pass",
   "t": 6452,
   "prev": "34e00f9c",
   "hash": "222f4dc9"
  },
  {
   "step": "submit",
   "outcome": "pass",
   "t": 6627,
   "prev": "222f4dc9",
   "hash": "476db39e"
  }
 ],
 "agent": [
  {
   "kind": "turn",
   "turn": 1,
   "stop": "tool_use",
   "in": 277,
   "out": 141,
   "cache": 0
  },
  {
   "kind": "call",
   "name": "owner_history",
   "input": {
    "limit": 10
   }
  },
  {
   "kind": "result",
   "name": "owner_history",
   "output": {
    "count": 1,
    "last": "rejected"
   }
  },
  {
   "kind": "call",
   "name": "destination_profile",
   "input": {}
  },
  {
   "kind": "result",
   "name": "destination_profile",
   "output": {
    "allowlisted": false,
    "onChain": {
     "ada": 7916.351,
     "utxos": 1
    },
    "previousSubmittedByThisOwner": 0
   }
  },
  {
   "kind": "call",
   "name": "owner_policy",
   "input": {}
  },
  {
   "kind": "result",
   "name": "owner_policy",
   "output": {
    "ownerNote": "",
    "dailyLimitAda": 1000,
    "usedLast24hAda": 0,
    "trustedDestinations": 0,
    "newDestinationMaxAda": 100
   }
  },
  {
   "kind": "turn",
   "turn": 2,
   "stop": "end_turn",
   "in": 838,
   "out": 239,
   "cache": 1715
  }
 ]
};
