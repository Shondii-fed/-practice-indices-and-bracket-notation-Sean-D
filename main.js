const libraryIndex = [
    [
        "Pride and Prejudice by Jane Austen", 
        "The Hobbit by J.R.R. Tolkien", 
        "1984 by George Orwell"
    ],
    [
        "To Kill a Mockingbird by Harper Lee", 
        "Jane Eyre by Charlotte Brontë", 
        "Little Women by Louisa May Alcott"
    ],
    [
        "The Shawshank Redemption",
        "The Godfather",
        "The Dark Knight"
    ]
];

console.log(`${libraryIndex[0][0]} available.`);
console.log(`${libraryIndex[0][1]} available.`);
console.log(`${libraryIndex[0][2]} available.`);
console.log(`${libraryIndex[1][0]} available.`);
console.log(`${libraryIndex[1][1]} available.`);
console.log(`${libraryIndex[1][2]} available.`);
console.log(`${libraryIndex[2][0]} available.`);
console.log(`${libraryIndex[2][1]} available.`);
console.log(`${libraryIndex[2][2]} available.`);

let row = 0;
let item = 0;
console.log(`${libraryIndex[row][item]} in stock.`);

row = 0;
item = 1;
console.log(`${libraryIndex[row][item]} in stock.`);

row = 0;
item = 2;
console.log(`${libraryIndex[row][item]} in stock.`);

row = 1;
item = 0;
console.log(`${libraryIndex[row][item]} in stock.`);

row = 1;
item = 1;
console.log(`${libraryIndex[row][item]} in stock.`);

row = 1;
item = 2;
console.log(`${libraryIndex[row][item]} in stock.`);

row = 2;
item = 0;
console.log(`${libraryIndex[row][item]} in stock.`);

row = 2;
item = 1;
console.log(`${libraryIndex[row][item]} in stock.`);

row = 2;
item = 2;
console.log(`${libraryIndex[row][item]} in stock.`);

for (let i = 0; i < libraryIndex[1].length; i++) {
    console.log(`${libraryIndex[1][i]} can be checked out.`);
};

