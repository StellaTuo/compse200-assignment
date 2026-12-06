import { expect } from "chai"
import add from "../src/add.js"

describe('addTest', () => {

    describe('positive tests', () => {
        it('It should add two positive integers together', () => {
            expect(add(1,2)).to.equal(3)
        });
        it('It should add floats and ints together', () => {
            expect(add(1.01,2)).to.equal(3.01)
        });
        it('It should concatonate two strings together', () => {
            expect(add("hello","world")).to.equal("helloworld")
        });
        it('It should concatonate a string and a number together', () => {
            expect(add("test",2)).to.equal("test2")
        });
        it('It should add booleans and integers together, where true = 1', () => {
            expect(add(true,2)).to.equal(3)
        });
        it('It should add booleans and integers together, where false = 0', () => {
            expect(add(false,2)).to.equal(2)
        });
    });

    describe('negative tests (based on standard behavior of Math.add, default value = 0)', () => {
        it('should return default value when both parameters are undefined', () => {
            expect(add(undefined, undefined)).to.equal(0)
        });
        it('should return the second parameter value when the first parameter is undefined', () => {
            expect(add(undefined, 1)).to.equal(1)
        });
        it('should return the first parameter value when the second parameter are undefined', () => {
            expect(add(2, undefined)).to.equal(2)
        });
    });
});