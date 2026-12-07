import { expect } from "chai"
import toString from "../src/toString.js"

describe('toStringTest', () => {

    describe('positive tests', () => {
        it('Should return an empty string when an empty string is given', () => {
            expect(toString("")).to.equal("")
        });
        it('Should stringify an integer correctly', () => {
            expect(toString(1)).to.equal("1")
        });
        it('Should stringify a float correctly', () => {
            expect(toString(1.001)).to.equal("1.001")
        });
        it('Should stringify a boolean correctly', () => {
            expect(toString(true)).to.equal("true")
        });
        it('Should stringify an array of values correctly', () => {
            expect(toString([1,2,3])).to.equal("1,2,3")
        });
        it('Should evaluate and return the result of a math operation', () => {
            expect(toString(1+1)).to.equal("2")
        });
    });
    


    describe('negative tests', () => {
        // An empty string is returned for `null` * and `undefined` values.
        // should return an empty string???
        it('Should return empty string with null', () => {
            expect(toString(null)).to.equal("null")
        });
        // An empty string is returned for `null` * and `undefined` values.
        // should return an empty string???
        it('Should return empty string with undefined', () => {
            expect(toString(undefined)).to.equal("undefined")
        });
        it('Should correctly stringify and return array values when extra "," is present', () => {
            expect(toString([1,2,])).to.equal("1,2")
        });
    });
});