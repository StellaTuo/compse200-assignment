import { expect } from "chai"
import capitalize from "../src/capitalize.js"

describe('capitalizeTest', () => {

    describe('positive tests', () => {
        it('Should return an empty string when an empty string is given', () => {
            expect(capitalize("")).to.equal("")
        });

        it('Should capitalize the first character in a string', () => {
            expect(capitalize("moon")).to.equal("Moon")
        });
        it('Should lowercase rest of the characters in a string', () => {
            expect(capitalize("CAPITAL")).to.equal("Capital")
        });
    });


    describe('negative tests', () => {
        it('Should return "Undefined" if no parametr is given', () => {
            expect(capitalize()).to.equal("Undefined")
        });
        // do we need these?
        it('Should stringify integer type', () => {
            expect(capitalize(1)).to.equal("1")
        });
        // do we need these?
        it('Should stringify float type to integer', () => {
            expect(capitalize(1.00)).to.equal("1")
        });
    });
});