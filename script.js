const gridContainer = document.querySelector('.gridContainer');
const gridSizeBtn = document.querySelector("#gridSize");
const clearGridBtn = document.querySelector("#clearGrid");
const gridSizeValue = document.querySelector("#gridSizeValue");
const colorPicker = document.querySelector("#colorPicker");
const changeRgb = document.querySelector("#changeRgb");

let currentMode = 'color'; // Default mode is color
let currentColor = colorPicker.value; // Default color from the color picker

function getRandomColor() {
    const r = Math.floor(Math.random() * 256);
    const g = Math.floor(Math.random() * 256);
    const b = Math.floor(Math.random() * 256);
    return `rgb(${r}, ${g}, ${b})`;
}

//Initial setup for the grid size

let gridSize = 16;

gridSizeBtn.value = gridSize;
createGrid(gridSize);

let boardSize = 800; // Default size of the grid board in pixels

gridContainer.style.width = `${boardSize}px`;
gridContainer.style.height = `${boardSize}px`;

// Function to convert hex color to RGB format
function hexToRgb(hex) {
    hex = hex.replace('#', '');

    const r = parseInt(hex.substring(0, 2), 16);
    const g = parseInt(hex.substring(2, 4), 16);
    const b = parseInt(hex.substring(4, 6), 16);

    return { r, g, b };
}

// Track mouse state to allow drawing while dragging
let isMouseDown = false;

document.addEventListener('mousedown', () => {
    isMouseDown = true;
});

document.addEventListener('mouseup', () => {
    isMouseDown = false;
});

// Clear the grid by setting all boxes' opacity to 0 and background color to transparent

clearGridBtn.addEventListener('click', () => {
    const boxes = document.querySelectorAll('.box');
    
    boxes.forEach(box => {
        box.dataset.opacity = 0;
        box.style.backgroundColor = `rgba(0, 0, 0, 0)`;
    });
});

//Creating squares within the grid
function createGrid(size) {
    gridContainer.innerHTML = '';

    
    const boxSize = 100 / size;
    
    for(let i = 0; i < size * size; i++) {
        const box = document.createElement('div');
        box.setAttribute('class', 'box');
        box.style.width = `${boxSize}%`;
        box.style.height = `${boxSize}%`;
        
        box.dataset.opacity = 0;

        gridContainer.appendChild(box);

        box.addEventListener('mousedown', () => {
            increaseOpacity(box);
        });

        box.addEventListener('mouseenter', () => {
            if (isMouseDown) {
                increaseOpacity(box);
            }
        });
    }
}

// Defines how many squares are added.

gridSizeBtn.addEventListener('input', () => {
    gridSize = gridSizeBtn.value;
    
    gridSizeValue.textContent = `${gridSize} x ${gridSize}`;
    
    if (isNaN(gridSize) || gridSize < 2 || gridSize > 100) {
        alert("Invalid input. Please enter a number between 2 and 100.");
        return;
    }
    
    createGrid(gridSize)
})

//Function to increase the opacity and colors in grids
function increaseOpacity(box) {
    let opacity = parseFloat(box.dataset.opacity) || 0;
    
    if (opacity < 1) {
        opacity += 0.3;
        box.dataset.opacity = opacity;

        const color = hexToRgb(colorPicker.value);
        
        if (currentMode === 'color') {
            box.style.backgroundColor = `rgba(${color.r}, ${color.g}, ${color.b}, ${opacity})`;
        } else if (currentMode === 'rgb') {
            const randomColor = getRandomColor();

            const values = randomColor.match(/\d+/g);
            box.style.backgroundColor = `rgba(${values[0]}, ${values[1]}, ${values[2]}, ${opacity})`;
        }
    }
}
//Defines the button to switch between color mode and RGB mode

changeRgb.addEventListener('click', () => {
    if (currentMode === 'color') {
        currentMode = 'rgb';
        changeRgb.textContent = 'Switch to Color Mode';
    } else {
        currentMode = 'color';
        changeRgb.textContent = 'Switch to RGB Mode';
    }
});

