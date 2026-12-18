import assert from "node:assert/strict";
import { assignRoom } from "../src/placement.mjs";

// 101-xonada 4 ta o'rindan 3 tasi band (1 ta oxirgi bo'sh o'rin qolgan)
const room101 = { roomNumber: "101", floor: 1, capacity: 4, occupied: 3 };

// T01: Qabul qilinadigan holat (oxirgi bo'sh o'ringa joylashtirish)
const t01 = assignRoom(room101, { id: "APP-101" });
assert.equal(t01.ok, true);
assert.equal(t01.status, 201);
assert.equal(t01.code, "PLACED");
assert.equal(room101.occupied, 4);
console.log(`T01 (Qabul): ${t01.status} ${t01.code} — ${t01.message} [PASS]`);

// T02: Rad etiladigan holat (to'lgan 101-xonaga yana joylashtirishga urinish)
const t02 = assignRoom(room101, { id: "APP-102" });
assert.equal(t02.ok, false);
assert.equal(t02.status, 409);
assert.equal(t02.code, "ROOM_FULL");
assert.equal(room101.occupied, 4);
console.log(`T02 (Rad):   ${t02.status} ${t02.code} — ${t02.message} [PASS]`);

console.log("\nNatija: barcha 2 ta sinov muvaffaqiyatli o'tdi.");
