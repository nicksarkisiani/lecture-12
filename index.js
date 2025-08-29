const obj = {
    name: "Nick",
    age: 20,
    school: 37,

    getName: function () {
        console.log(obj.name)
        return ""
    },
    
}

// global context
const l = obj.getName

// global this

function getNameGlobal () {
    console.log(this.name)
    return ""
}

console.log(l(), getNameGlobal())

/* Iterable */
// console.log(Object.values(obj))

for(let i of Object.values(obj)) {
    console.log(i)
}
console.log("values")

for(let i in obj) {
    console.log(i)
}
console.log("\n")

for(let i of Object.keys(obj)) {
    const bla = obj[i];
    console.log(i)
}

// console.log(obj.getName())

// const bla = function () {
//     return "123"
// }

// console.log(bla)


const test = Object.entries(obj) // [[], []]

for(let i of test) {
    if(typeof i[1] === "function"){
        console.log(i[1]())
    } 
}

test[0].push("123")
console.log(test)

// Object keys, values, entries



// [], {}, Map, Set


const arr = [1, 2, 3];
const arr1 = arr.filter(() => true);
arr[0] = 10;

console.log(arr, arr1)



const obj1 = {
    name: "Nick"
}

const obj2 = setAdmin(obj1)


function setAdmin (obj) {
    obj = structuredClone(obj)

    // obj = JSON.parse( JSON.stringify(obj) )

    obj.isAdmin = true;

    return obj
}

// const test1 = setAdmin(obj)


// console.log(obj1, obj2, obj1 === obj2)

// console.log(test1)




// Number, string, object, null, undefined

// console.log(typeof null) // Object

console.log(typeof undefined)

// Error Handling

//try catch

// const map = new Map();

// map.set(false, setAdmin)
// // map.set(street1, [street2, street3... ])

// const value = map.get(false)

// console.log(value)

// const street = {
//     name: "",
//     num: ""
// }

// console.log(map)


const array = [1,2,3,3,3,4]

const set = new Set(array)

set.add(10);
set.delete(1)

console.log(array, set)

set.clear()


console.log(set)


