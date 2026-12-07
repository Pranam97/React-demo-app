// Run from the project folder: node examples/arrayMethods.js
// These examples keep the original arrays and objects unchanged.

const numbers = [1, 2, 3, 4, 5]
console.log('Original numbers:', numbers)

// 1. map(): transform each element into a new value.
// It returns a new array with the same number of elements.
const doubledNumbers = numbers.map((number) => number * 2)
console.log('\n1. map — double each number:', doubledNumbers)
// Result: [2, 4, 6, 8, 10]

// A callback with braces needs an explicit return.
const squaredNumbers = numbers.map((number) => {
  return number * number
})
console.log('map — square each number:', squaredNumbers)
// Result: [1, 4, 9, 16, 25]

// 2. map() also receives the element's index, starting at 0.
const numberedNames = ['Anu', 'Ravi', 'Maya'].map((name, index) => {
  return `${index + 1}. ${name.toUpperCase()}`
})
console.log('\n2. map — numbered uppercase names:', numberedNames)
// Result: ['1. ANU', '2. RAVI', '3. MAYA']

// 3. filter(): keep only elements that pass the condition.
const evenNumbers = numbers.filter((number) => number % 2 === 0)
console.log('\n3. filter — keep even numbers:', evenNumbers)
// Result: [2, 4]

// 4. reduce(): combine the elements into one result.
// total starts at 0, then becomes 1, 3, 6, 10, and finally 15.
const sum = numbers.reduce((total, number) => total + number, 0)
console.log('\n4. reduce — sum of all numbers:', sum)
// Result: 15

// 5. find(): return the first matching element, or undefined if none matches.
const firstNumberAboveThree = numbers.find((number) => number > 3)
console.log('\n5. find — first number above 3:', firstNumberAboveThree)
// Result: 4

// 6. sort() changes the array it is called on, so copy with [...] first.
// The numeric comparator orders values from largest to smallest.
const descendingNumbers = [...numbers].sort((a, b) => b - a)
console.log('\n6. sort — descending copy:', descendingNumbers)
// Result: [5, 4, 3, 2, 1]

// 7. slice(): copy a portion of an array; the end index is excluded.
const middleNumbers = numbers.slice(1, 4)
console.log('\n7. slice — elements at indexes 1, 2, and 3:', middleNumbers)
// Result: [2, 3, 4]

const products = [
  { id: 1, name: 'Shirt', price: 100, inStock: true },
  { id: 2, name: 'Shoes', price: 200, inStock: false },
  { id: 3, name: 'Bag', price: 300, inStock: true },
]
console.log('\nOriginal products:')
console.table(products)

// 8. map() can turn an array of objects into an array of strings.
const productNames = products.map((product) => product.name)
console.log('\n8. map — extract product names:', productNames)
// Result: ['Shirt', 'Shoes', 'Bag']

// Copy each object before changing its price; keep the original product intact.
// Parentheses around ({ ... }) let the arrow function return an object directly.
const discountedProducts = products.map((product) => ({
  ...product,
  price: product.price * 0.9,
}))
console.log('map — new product objects with a 10% discount:')
console.table(discountedProducts)
// New prices: 90, 180, 270. Original prices: 100, 200, 300.

// 9. Chain methods: filter first, then transform the remaining products.
const availableProductLabels = products
  .filter((product) => product.inStock)
  .map((product) => `${product.name}: ${product.price}`)
console.log('\n9. filter + map — available product labels:', availableProductLabels)
// Result: ['Shirt: 100', 'Bag: 300']

// 10. flatMap(): transform each element, then flatten one array level.
const numberGroups = [[1, 2], [3, 4]]
const doubledGroups = numberGroups.flatMap((group) => {
  return group.map((number) => number * 2)
})
console.log('\n10. flatMap — input groups:', numberGroups)
console.log('flatMap — flattened, doubled numbers:', doubledGroups)
// Result: [2, 4, 6, 8]

console.log('\nOriginal numbers after all examples:', numbers)
console.log('Original products after all examples:')
console.table(products)
