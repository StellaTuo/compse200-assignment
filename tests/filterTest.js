import { expect } from "chai"
import filter from "../src/filter.js"

const exampleItems = [
    { item: "milk", category: "milk", price: 1 },
    { item: "banana", category: "fruit", price: 0.5 },
    { item: "apple", category: "fruit", price: 0.4 },
    { item: "orange juice", category: "juice", price: 1.5 },
    { item: "strawberries", category: "berry", price: 3 }
]

describe('filterTest', () => {
    describe('Phase 1: positive tests', () => {
        it('should filter shop items based on item name', () => {
            
            const expectedItems = [
                { item: "milk", category: "milk", price: 1 },
            ]

            expect(filter(exampleItems, ({item}) => item.includes("milk"))).to.deep.equal(expectedItems)
        });
        it('should filter shop items based on price', () => {
            
            const expectedItems = [
                { item: "milk", category: "milk", price: 1 },
                { item: "orange juice", category: "juice", price: 1.5 },
                { item: "strawberries", category: "berry", price: 3 },
            ]

            expect(filter(exampleItems, ({price}) => price >= 1)).to.deep.equal(expectedItems)
        });
        it('should filter shoop items based on category', () => {
            
            const expectedItems = [
                { item: "banana", category: "fruit", price: 0.5 },
                { item: "apple", category: "fruit", price: 0.4 },
            ]

            expect(filter(exampleItems, ({category}) => category.includes("fruit"))).to.deep.equal(expectedItems)
        });
        it('should correctly filter items based on multiple filters (OR operation)', () => {
            
            const expectedItems = [
                { item: "milk", category: "milk", price: 1 },
                { item: "strawberries", category: "berry", price: 3 }
            ]
            
            expect(filter(exampleItems, ({item, price}) => item.includes("milk") || price >= 2)).to.deep.equal(expectedItems)
        });
        it('should correctly filter items based on multiple filters (AND operation)', () => {
            
            const expectedItems = [
                { item: "apple", category: "fruit", price: 0.4 },
            ]
            
            expect(filter(exampleItems, ({category, price}) => category.includes("fruit") && price < 0.5)).to.deep.equal(expectedItems)
        });
        
        it('should correctly filter item with a substring', () => {
            
        const expectedItems = [
            { item: "orange juice", category: "juice", price: 1.5 },
        ]

        expect(filter(exampleItems, ({item}) => item.includes("orange"))).to.deep.equal(expectedItems)
        });

        it('should return an empty array when no filter matches', () => {
            
            const expectedItems = [[]]

            expect(filter(exampleItems, ({item}) => item.includes("cheese"))).to.deep.equal(expectedItems)
        });
    });

    describe('Phase 2: AI generated tests', () => {
        // these were not originally described in the test plan so this closes the gap
        it('should return all items when no filter condition excludes them', () => {
            expect(filter(exampleItems, () => true)).to.deep.equal(exampleItems)
        });

        it('should return a new array without mutating the original items array', () => {
            const snapshot = exampleItems.map((entry) => ({ ...entry }))
            const result = filter(exampleItems, ({ price }) => price >= 1)

            expect(result).to.not.equal(exampleItems)
            expect(exampleItems).to.deep.equal(snapshot)
    });
    });
});