import { expect } from "chai"
import filter from "../src/filter.js"

const exampleItems = [
    { item: "milk", price: 1 },
    { item: "banana", price: 0.5 },
    { item: "orange juice", price: 1.5 },
    { item: "strawberries", price: 3 }
]

describe('filterTest', () => {
    describe('positive tests', () => {
        it('should correctly filter item from an array of objects based on predicate', () => {
            
            const expectedItems = [
                { item: "milk", price: 1 },
                { item: "orange juice", price: 1.5 },
                { item: "strawberries", price: 3 },
            ]

            expect(filter(exampleItems, ({price}) => price >= 1)).to.deep.equal(expectedItems)
        });

        it('should correctly filter items based on multiple filters', () => {
            
            const expectedItems = [
                { item: "milk", price: 1 },
                { item: "strawberries", price: 3 }
            ]
            
            expect(filter(exampleItems, ({item, price}) => item.includes("milk") || price >= 2)).to.deep.equal(expectedItems)
        });
    });
});