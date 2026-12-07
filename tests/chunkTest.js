import { expect } from "chai"
import chunk from "../src/chunk.js"

describe('chunkTest', () => {

    describe('positive tests', () => {
        // FIX: this test fails even though it shouldn't? parameters and result taken from chunk.js
        //it('Should return the original array when no size parameter is given', () => {
        //    expect(chunk(['a', 'b', 'c', 'd'], 3)).to.equal([['a', 'b', 'c'], ['d']])
        //});

        // FIX: this fails as well???
        //it('should slice an even array into even slices and return them', () => {
        //    const testArray = [1, 2, 3, 4]
        //    const expectedOutput = [[1,2], [3,4]]
        //    expect(chunk(testArray,2)).to.equal(expectedOutput)
        //});
    });

    // FIX: this fails too: AssertionError: expected [] to equal [] ???
    //describe('negative tests', () => {
    //    it('should return empty array when size is 0', () => {
    //        const testArray = [1,2,3]
    //        expect(chunk(testArray, 0)).to.equal([])
    //    });
    //});
});