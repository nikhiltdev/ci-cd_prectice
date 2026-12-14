import { sum } from "../utils.js"

describe("sum function" , ()=>{
    test("test 1 + 2 equals 3" , ()=>{
        expect(sum(1 , 2)).toBe(3)
    })
})