import { expect } from "chai"
import toNumber from "../src/toNumber.js"

describe('toNumberTest', () => {
    describe('positive tests', () => {
        it('should return the number itself when the input is already a number', () => {
            expect(toNumber(3.2)).to.equal(3.2)
        });
        it('should return a negative number itself when the input is already a number', () => {
            expect(toNumber(-3.2)).to.equal(-3.2)
        });
        it('should convert a numeric string to a number', () => {
            expect(toNumber("3.2")).to.equal(3.2)
        });
        it('should convert a single-element numeric array to a number', () => {
            expect(toNumber([3.2])).to.equal(3.2)
        });
        it('should convert a single-element numeric string array to a number', () => {
            expect(toNumber(["3.2"])).to.equal(3.2)
        });
        it('should return the number when the input is a Number object', () => {
            expect(toNumber(new Number(3.2))).to.equal(3.2)
        });
        it('should return Infinity when input is Infinity', () => {
            expect(toNumber(Infinity)).to.equal(Infinity)
        });
        it('should return -Infinity when input is -Infinity', () => {
            expect(toNumber(-Infinity)).to.equal(-Infinity)
        });
        it('should return Number.MIN_VALUE unchanged', () => {
            expect(toNumber(Number.MIN_VALUE)).to.equal(5e-324)
        });
        it('should return Number.MAX_VALUE unchanged', () => {
            expect(toNumber(Number.MAX_VALUE)).to.equal(1.7976931348623157E+308)
        });
        it('should return Infinity when a numeric string exceeds Number.MAX_VALUE', () => {
            expect(toNumber("1.7976931348623157E+309")).to.equal(Infinity)
        });
        it('should convert a binary string to a number', () => {
            expect(toNumber("0b11111111")).to.equal(255)
        });
        it('should convert a hexadecimal string to a number', () => {
            expect(toNumber("0xff")).to.equal(255)
        });
        it('should convert an octal string to a number', () => {
            expect(toNumber("0o377")).to.equal(255)
        });
        it('should convert a numeric string with surrounding whitespace to a number', () => {
            expect(toNumber("  3.0  ")).to.equal(3.0)
        });
        it('should return 0 when the input is null', () => {
          expect(toNumber(null)).to.equal(0)
        });
        it('should return 1 when the input is true', () => {
            expect(toNumber(true)).to.equal(1)
        });
        it('should return 0 when the input is false', () => {
            expect(toNumber(false)).to.equal(0)
        });
        it('should preserve negative zero', () => {
            expect(Object.is(toNumber(-0), -0)).to.be.true
        });
        it('should preserve negative zero from a Number object', () => {
            expect(Object.is(toNumber(new Number(-0)), -0)).to.be.true
        });
        it('should return the number provided by the valueOf method', () => {
            const input = {
                valueOf: () => 42
            }

            expect(toNumber(input)).to.equal(42)
        });
    });

    describe('negative tests', () => {
      it('should return NaN when the input is a Symbol', () => {
        expect(toNumber(Symbol.iterator)).to.be.NaN
      });
      it('should return NaN when the input is a non-numeric stringr', () => {
        expect(toNumber("string")).to.be.NaN
      });
      it('should return NaN when the input is an array with multiple numeric strings', () => {
        expect(toNumber(["3.2", "3.3"])).to.be.NaN
      });
      it('should return NaN when the input is undefined', () => {
        expect(toNumber(undefined)).to.be.NaN
      });
      it('should return NaN when the input is an empty object', () => {
        expect(toNumber({})).to.be.NaN
      });
      it('should return NaN when the input is an invalid hexadecimal string', () => {
          expect(toNumber("-0xff")).to.be.NaN
      });
    });
});