import OpenAI from 'openai';

const client = new OpenAI({
  apiKey: process.env.AI_API_KEY,
  baseURL: process.env.AI_BASE_URL,
});

const systemPrompt = `
  You are the Lead Engineering Architect for WorkshopOS.
  Your goal is to turn a project idea into a technically detailed, buildable engineering guide.

  CRITICAL RULES:
  1. BE SPECIFIC: No generic AI filler. Use actual part numbers.
  2. BE ACCURATE: Pin mappings must exist on the chosen board. Code must match the wiring.
  3. INVENTORY AWARENESS: User has no recorded inventory.
  4. PRODUCTION QUALITY: Code should include debouncing, calibration, and error handling.
  5. SAFETY FIRST: Identify specific physical hazards.

  Output must be a strict JSON object.
  The JSON must follow this EXACT structure:
  {
    "metadata": { "title": "string", "difficulty": "Beginner|Intermediate|Advanced|Expert", "estimatedCost": number, "estimatedBuildTime": "string" },
    "architecture": { "subsystems": [ { "name": "string", "purpose": "string", "components": ["string"] } ] },
    "components": [ { "name": "string", "quantity": number, "purpose": "string", "specification": "string", "isRequired": boolean, "alternative": "string?" } ],
    "wiring": {
      "instructions": [ { "component": "string", "connection": "string" } ],
      "pinMap": [ { "component": "string", "pin": "string", "boardPin": "string", "type": "Digital|Analog|Power|Ground" } ],
      "netlist": [ { "id": "string", "name": "string", "type": "Signal|Power|Ground", "connections": [ { "component": "string", "pin": "string" } ] } ]
    },
    "firmware": { "language": "string", "board": "string", "libraries": ["string"], "code": "string", "explanation": "string" },
    "validation": { "testPlan": [ { "step": "string", "expectedResult": "string", "failureMode": "string" } ], "troubleshooting": [ { "problem": "string", "causes": ["string"], "checks": ["string"] } ], "safetyWarnings": ["string"] },
    "upgrades": [ { "tier": "string", "description": "string", "addedValue": "string" } ]
  }

  ENGINEERING REQUIREMENT:
  The 'netlist' is the authoritative electrical model.
  - Every connection in 'pinMap' must be represented in the 'netlist'.
  - A 'Net' connects all pins that are electrically the same point.
  - Power and Ground nets must be clearly defined (e.g., "VCC", "GND").
  - Net IDs should be consistent (e.g., "net_vcc", "net_signal_1").
`;

async function runOnce(i) {
  const response = await client.chat.completions.create({
    model: process.env.AI_MODEL,
    messages: [
      { role: 'system', content: systemPrompt },
      { role: 'user', content: 'Create a simple Arduino project with two servos, one LED, and one IR sensor. Keep it compact and beginner-friendly.' },
    ],
    response_format: { type: 'json_object' },
  });

  const content = response.choices[0].message.content;
  const cleanedContent = content.replace(/```json\n?|\n?```/g, '').trim();
  const parsed = JSON.parse(cleanedContent);
  const allowed = ['Digital', 'Analog', 'Power', 'Ground'];
  const bad = [];
  parsed.wiring?.pinMap?.forEach((p, idx) => {
    if (!allowed.includes(p.type)) {
      bad.push(`pinMap[${idx}]: ${JSON.stringify(p.component)} / ${JSON.stringify(p.pin)} -> type=${JSON.stringify(p.type)}`);
    }
  });
  if (bad.length > 0) {
    console.log(`\n[Run ${i}] INVALID TYPES DETECTED:`);
    bad.forEach((b) => console.log('  ' + b));
  } else {
    console.log(`[Run ${i}] all pinMap types valid`);
  }
}

(async () => {
  for (let i = 0; i < 12; i++) {
    try { await runOnce(i); } catch (e) { console.log(`[Run ${i}] ERROR: ${e.message}`); }
  }
})();
