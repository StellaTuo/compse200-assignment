import { expect } from "chai"
import ceil from "../src/ceil.js"

describe('ceilTest', () => {

    describe('positive tests', () => {
        it('should round up to the smallest integer greater than or equal to a given number without giving a precision', () => {
            expect(ceil(4.006)).to.equal(5)
        });
        it('should round up to the smallest integer greater than or equal to a given number when given a precision', () => {
            expect(ceil(6.004, 2)).to.equal(6.01)
        })
        it('should round up to the smallest integer greater than or equal to a given number when given a negative precision', () => {
            expect(ceil(6040, -2)).to.equal(6100)
        })
        it('should return the same number when the precision is already correct', () => {
            expect(ceil(4.01, 3)).to.equal(4.01)
        })
        it('should return the same number when the precision is already correct with negative precision', () => {
            expect(ceil(400, -2)).to.equal(400)
        })
        it('should return zero when the given number is zero', () => {
            expect(ceil(0)).to.equal(0)
        })
        it('should round up to the smallest integer greater than or equal to a given number when the precision is 0', () => {
            expect(ceil(4.006, 0)).to.equal(5)
        })
        it('should round up to the smallest integer greater than or equal to a given number when the precision is null', () => {
            expect(ceil(4.006, null)).to.equal(5)
        })
        it('should round up to the smallest integer greater than or equal to a given number when the precision is undefined', () => {
            expect(ceil(4.006, undefined)).to.equal(5)
        })
        it('should return the same number when the given number is an integer', () => {
            expect(ceil(7)).to.equal(7)
        })
        it('should round up to the smallest integer greater than or equal to a given number when the given number is negative', () => {
            expect(ceil(-4.006)).to.equal(-4)
        })
        it('should round up to the smallest integer greater than or equal to a given number when the given number is negative and precision is given', () => {
            expect(ceil(-6.004, 2)).to.equal(-6)
        })
        it('should round up to the smallest integer greater than or equal to a given number when the given number is negative and negative precision is given', () => {
            expect(ceil(-6040, -2)).to.equal(-6000)
        })
        it('should round up to the smallest integer greater than or equal to a given number when the given number is given as a string', () => {
            expect(ceil("4.006")).to.equal(5)
        })
        it('should round up to the smallest integer greater than or equal to a given number when the precision is a string', () => {
            expect(ceil(6.004, "2")).to.equal(6.01)
        })
    });

    describe('negative tests (based on standard behavior of Math.ceil)', () => {
        it('should return NaN for non-integer precision', () => {
            expect(ceil(5.002, 2.5)).to.be.NaN
        })
        it('should return NaN for non-numerical input', () => {
          expect(ceil("string", 2)).to.be.NaN
        })
        it('should return NaN for null input', () => {
          expect(ceil(null, 2)).to.be.NaN
        })
        it('should return NaN for missing input', () => {
          expect(ceil()).to.be.NaN
        })
    });
});