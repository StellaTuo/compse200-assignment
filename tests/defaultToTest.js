import { expect } from "chai"
import defaultTo from "../src/defaultTo.js"

describe('defaultToTest', () => {

    describe('positive tests', () => {
        it('should return the value when it is other than NaN, null or undefined', () => {
            expect(defaultTo(1, 10)).to.equal(1)
            expect(defaultTo("1", 10)).to.equal("1")
            expect(defaultTo(true, 10)).to.equal(true)
            expect(defaultTo(false, 10)).to.equal(false)
            expect(defaultTo([1,2], 10)).to.deep.equal([1,2])
        });
        it('should return an empty string when the value is an empty string', () => {
            expect(defaultTo("", 10)).to.equal("")
        });
        it('should return the defaultValue when the value is NaN', () => {
            expect(defaultTo(NaN, 10)).to.equal(10)
        });
        it('should return the defaultValue when the value is null', () => {
            expect(defaultTo(null, 10)).to.equal(10)
        });
        it('should return the defaultValue when the value is undefined', () => {
            expect(defaultTo(undefined, 10)).to.equal(10)
        });
        it('should return undefined when both value and defaultValue are undefined', () => {
            expect(defaultTo(undefined, undefined)).to.equal(undefined)
        });

    });

    describe('negative tests', () => {
        it('should return the value when the defaultValue is not provided', () => {
            expect(defaultTo(1)).to.equal(1)
        });
        it('should return undefined when the defaultValue is not provided and the value is null', () => {
            expect(defaultTo(null)).to.equal(undefined)
        });
        it('should return undefined when the defaultValue is not provided and the value is undefined', () => {
            expect(defaultTo(undefined)).to.equal(undefined)
        });
        it('should return undefined when the defaultValue is not provided and the value is NaN', () => {
            expect(defaultTo(NaN)).to.equal(undefined)
        });
        it('should return undefined when neither the value nor the defaultValue is provided', () => {
            expect(defaultTo()).to.equal(undefined)
        });
    });
});