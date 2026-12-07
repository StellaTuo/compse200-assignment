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
        it('should split a string with different separators', () => {
            expect(words('fred,barney%pebbles')).to.deep.equal(['fred', 'barney', 'pebbles'])
        })
        it('should split a string with multiple consecutive separators', () => {
            expect(words('fred,,,barney%%%pebbles')).to.deep.equal(['fred', 'barney', 'pebbles'])
        }) 
        it('should return an array with single word', () => {
            expect(words('fred')).to.deep.equal(['fred'])
        })
        it('should split a string with numbers', () => {
            expect(words('111 222 333')).to.deep.equal(['111', '222', '333'])
        })
    });
    


    describe('negative tests', () => {
        it('should return an empty array when no input is provided', () => {
            expect(words()).to.deep.equal([])
        })
        it('should return an empty array when the input is undefined', () => {
            expect(words(undefined)).to.deep.equal([])
        })
        it('should return an empty array when the string includes only separators', () => {
            expect(words('#,%!')).to.deep.equal([])
        })

    });
});