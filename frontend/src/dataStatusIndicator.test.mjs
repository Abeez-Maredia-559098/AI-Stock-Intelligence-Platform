import test from "node:test";
import assert from "node:assert/strict";
import {dataStatusIndicator} from "./dataStatusIndicator.ts";
test("all verified sources current turns green",()=>assert.equal(dataStatusIndicator({allCurrent:true}).color,"#6ee7a0"));
test("incomplete verification stays yellow",()=>assert.equal(dataStatusIndicator({}).color,"#f5c96b"));
test("updating or checking cannot show green",()=>{for(const flag of ["checking","updating"])assert.equal(dataStatusIndicator({allCurrent:true,[flag]:true}).color,"#f5c96b");});
test("errors stay red even with older current data",()=>assert.equal(dataStatusIndicator({allCurrent:true,error:true}).color,"#fb8793"));
