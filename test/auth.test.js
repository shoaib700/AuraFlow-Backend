import {test} from 'node:test';
import assert from 'node:assert/strict';
import {equal,requireAdmin} from '../middleware/auth.js';
test('missing credentials never match',()=>{assert.equal(equal(undefined,undefined),false);assert.equal(equal('',''),false);});
test('valid credentials match',()=>{assert.equal(equal('abc','abc'),true);assert.equal(equal('abc','abd'),false);});
test('missing token fails closed',()=>{delete process.env.ADMIN_LOGIN_TOKEN;let status;requireAdmin({get:()=>undefined},{status:n=>{status=n;return {json:()=>{}};}},()=>assert.fail());assert.equal(status,401);});
test('valid bearer token passes',()=>{process.env.ADMIN_LOGIN_TOKEN='x'.repeat(32);let passed=false;requireAdmin({get:()=> 'Bearer '+'x'.repeat(32)},{status:()=>assert.fail()},()=>{passed=true;});assert.equal(passed,true);});
