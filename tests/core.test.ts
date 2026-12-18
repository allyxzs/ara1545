import test from "node:test";import assert from "node:assert/strict";
import {CONFIG,analyze,demo,grafico} from "../src/core.ts";
test("demo score is deterministic",()=>{assert.equal(demo().result.score,39);assert.equal(demo().result.counts.total,6);});
test("all done scores 100 strong",()=>{const r=analyze({age:70,items:[{title:"x",category:"a",status:"done",weight:1}]});assert.equal(r.score,100);assert.equal(r.level,"strong");});
test("validation rejects empty and bad status",()=>{assert.throws(()=>analyze({items:[]}));assert.throws(()=>analyze({age:70,items:[{title:"x",status:"nope"}]}));});
test("priorities put urgent first and disclaimer present",()=>{const r=demo().result;assert.equal(r.priorities[0].status,"urgent");assert.ok(r.notes.includes("disclaimer"));});
test("grafico is deterministic svg with palette",()=>{assert.equal(grafico(),grafico());assert.ok(grafico().includes(CONFIG.palette));});
