import {describe,it,expect} from 'vitest';
import {evidenceSummary} from '../../functions/workspace/operations/fleet/[[view]]';
describe('fleet evidence attention',()=>{
 it('distinguishes stale, missing and future observations without promoting held work',()=>{
  const now=Date.parse('2026-11-05T00:00:00Z');
  const result=evidenceSummary([
   {name:'old',held:false,verified:'2026-10-01T00:00:00Z'},
   {name:'held',held:true,verified:'2026-11-04T00:00:00Z'},
   {name:'missing',held:false},
   {name:'future',held:false,verified:'2027-01-01T00:00:00Z'}
  ],now);
  expect(result).toEqual({total:4,held:1,stale:1,unknown:2,current:1});
 });
 it('handles empty inventory without invented progress',()=>{
  expect(evidenceSummary([])).toEqual({total:0,held:0,stale:0,unknown:0,current:0});
 });
});
