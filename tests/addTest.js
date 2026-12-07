import { expect } from "chai"
import add from "../src/add.js"

describe('addTest', () => {

    describe('Phase 1: positive tests', () => {
        it('It should add two positive integers together', () => {
            expect(add(1,2)).to.equal(3)
        });
        it('It should add floats and ints together', () => {
            expect(add(1.01,2)).to.equal(3.01)
        });
        it('It should add negative and positive numbers together', () => {
            expect(add(-1,3)).to.equal(2)
        });
        it('It should add negative numbers together', () => {
            expect(add(-1, -4)).to.equal(-5)
        });
        it('It should concatonate two strings together', () => {
            expect(add("hello","world")).to.equal("helloworld")
        });
        it('It should concatonate a string and a number together', () => {
            expect(add("test",2)).to.equal("test2")
        });
        it('It should concatonate a string and a float together', () => {
            expect(add("test",1.1)).to.equal("test1.1")
        });
        it('It should add booleans and integers together, where true = 1', () => {
            expect(add(true,2)).to.equal(3)
        });
        it('It should add booleans and integers together, where false = 0', () => {
            expect(add(false,2)).to.equal(2)
        });
        it('It should add booleans and floats together, where true = 1', () => {
            expect(add(true,1.1)).to.equal(2.1)
        });
        it('It should add booleans and floats together, where false = 0', () => {
            expect(add(false,1.1)).to.equal(1.1)
        });
        it('It should add booleans together, where false = 0 and true = 1', () => {
            expect(add(true,false)).to.equal(1)
        });
    });

    describe('Phase 1: negative tests (based on standard behavior of Math.add, default value = 0)', () => {
        it('should return default value when no parameter(s) are given', () => {
            expect(add()).to.equal(0)
        });
        it('should return the parameter when only one is given', () => {
            expect(add(5)).to.equal(5)
        });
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

    describe('Phase 2: AI generated tests', () => {
        // the tests below test exception values other than undefined, even though they function the same as undefined
        it('should convert null to 0 when neither argument is a string', () => {
            expect(add(null, 5)).to.equal(5)
            expect(add(5, null)).to.equal(5)
            expect(add(null, null)).to.equal(0)
        });

        it('should coerce non-string values with baseToString when either argument is a string', () => {
            expect(add(2, 'test')).to.equal('2test')
            expect(add('item:', null)).to.equal('item:null')
            expect(add(true, ' ok')).to.equal('true ok')
        });

        it('should return NaN when a non-string argument evaluates to NaN', () => {
            expect(add(NaN, 2)).to.be.NaN
            expect(add(2, NaN)).to.be.NaN
        });
    });
});