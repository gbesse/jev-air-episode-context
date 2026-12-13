import test from 'node:test';
import assert from 'node:assert/strict';
import { airEpisodeCase } from '../src/index.mjs';
test('measurement list retains objects and rejects placeholder rows',()=>{
 const base={id:'fixture',text:'synthetic',source:{url:'https://example.org/data',date:'2026-12-13'}};
 for(const value of [null,[],0,'unknown']) assert.throws(()=>airEpisodeCase({...base,measurements:[value]}),/Measurement objects required/);
 assert.deepEqual(airEpisodeCase({...base,measurements:[{station:'A'}]}).measurements,[{station:'A'}]);
});
