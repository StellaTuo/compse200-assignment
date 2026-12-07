import { expect } from "chai"
import toNumber from "../src/toNumber.js"

describe('toNumberTest', () => {

    describe('positive tests', () => {
        it('Should return 0 when an empty string is given', () => {
            expect(toNumber("")).to.equal(0)
        });
        it('Should correctly return an integer', () => {
            expect(toNumber("1")).to.equal(1)
        });
        it('Should correctly return a float', () => {
            expect(toNumber("1.001")).to.equal(1.001)
        });
        it('Should return 1 with true boolean value', () => {
            expect(toNumber(true)).to.equal(1)
        });
        it('Should return 0 with false boolean value', () => {
            expect(toNumber(false)).to.equal(0)
        });
    });
    


    describe('negative tests', () => {
        it('Should return NaN when no argument is given', () => {
            expect(toNumber()).to.deep.equal(NaN)
        });
        it('Should return 0 when null value is given', () => {
            expect(toNumber(null)).to.equal(0)
        });
        it('Should return NaN when undefined value is given', () => {
            expect(toNumber(undefined)).to.deep.equal(NaN)
        });
        it('Should return NaN when a non-number string is given', () => {
            expect(toNumber("true")).to.deep.equal(NaN)
        });
        it('Should return NaN when a string with numbers and letters is given', () => {
            expect(toNumber("1 day")).to.deep.equal(NaN)
        });
    });
});