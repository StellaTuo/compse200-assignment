import { expect } from "chai"
import every from "../src/every.js"

describe('everyTest', () => {

    describe('positive tests', () => {
        it('Should return true if no arguments were given', () => {
            expect(every()).to.be.true
        });
        it('Should return true for any given predicate that is satisfied', () => {
            expect(every([4,8,12,20], (x) => x % 2 === 0)).to.be.true
            expect(every([true, 1, 'yes'], Boolean)).to.be.true
        });
        it('Should return false for any given predicate that is not satisfied', () => {
            expect(every([4,8,13], (x) => x % 2 === 0)).to.be.false
            expect(every([true, false, 'yes'], Boolean)).to.be.false
        });
        it('Should return true for empty or nullish arrays', () => {
            const predicate = (x) => x > 0
            expect(every([], predicate)).to.be.true
            expect(every(null, predicate)).to.be.true
            expect(every(undefined, predicate)).to.be.true
        });
        it('should stop iterating as soon as predicate returns falsy', () => {
            const seen = []
            const result = every([10, 0, 30, 40], (value) => {
                seen.push(value)
                return value > 0
            })

            expect(result).to.be.false
            expect(seen).to.deep.equal([10, 0])
        });
    });
    


    describe('negative tests', () => {
        it('Should throw TypeError if no predicate was provided', () => {
            expect(() => every([false, false])).to.throw(TypeError)
        });
        it('Should throw TypeError when predicate is undefined on a non-empty array', () => {
            expect(() => every([1, 2], undefined)).to.throw(TypeError)
        });

        it('Should throw TypeError when predicate is not a function and array has matching/truthy items', () => {
            expect(() => every([1], null)).to.throw(TypeError)
        });
    });
});