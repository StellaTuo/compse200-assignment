import { expect } from "chai"
import words from "../src/words.js"

describe('wordsTest', () => {

    describe('positive tests', () => {
        it('Should return an empty array when an empty string is given as a parameter', () => {
            expect(words("")).to.deep.equal([])
        });
        it('Returned array length should equal to length of the string in words', () => {
            const testWord = "day is november third this month"
            expect(words(testWord)).to.have.lengthOf(6)
        });
        it('Should match tokens using a custom pattern when provided', () => {
            expect(words('ash, charcoal, cheese', /[^, ]+/g)).to.deep.equal(['ash', 'charcoal', 'cheese'])
            expect(words('axe sword hoe', 'axe')).to.deep.equal(['axe'])
        });
        it('Should return an empty array when no words match', () => {
            expect(words('...')).to.deep.equal([])
            expect(words('coffee shop', /xyz/g)).to.deep.equal([])
        });
        it('Should split standard ASCII words and omit punctuation by default', () => {
            expect(words('ben & jerry')).to.deep.equal(['ben', 'jerry'])
        });
        it('Should recognize unicode characters and not omit them', () => {
            expect(words('äiti, father')).to.deep.equal(['äiti', 'father'])
        });
        it('should split camelCase and alphanumeric boundaries into separate tokens', () => {
            expect(words('camelCase2Test')).to.deep.equal(['camel', 'Case', '2', 'Test'])
        });
    });
    


    describe('negative tests', () => {
        it('Should throw a typeError when called with undefined string', () => {
            expect(() => words()).to.throw(TypeError)
        });
    });
});