import test from 'node:test'
import assert from 'node:assert/strict'
import {measure} from './visibility.mjs'
test('match the exact resource and distinguish partial results',()=>{
 const data={resources:[{resource:'https://example.org/ab'},{resource:'https://example.org/a'}],partialResults:true}
 assert.equal(measure('https://example.org/a',data).position,2)
 assert.equal(measure('https://example.org/',data).position,null)
 assert.equal(measure('https://example.org/',data).partial,true)
 assert.throws(()=>measure('x',{}))
})
