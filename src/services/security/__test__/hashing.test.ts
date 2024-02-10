import {it, expect, describe} from "vitest";
import {hashString} from "../hashing";


describe("Test Hashing Service",()=>{
    it("test hash",()=>{
        const arg = ""
        const result = hashString(arg);
        expect(result).toBeTypeOf("string");
    })
});

