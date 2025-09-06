import GridCanvas from "./Grid/grid-canvas.ts";


const GENERATION_INTERVAL_MS = 3_00;

const initGameEngine = () => {
    const canvas = document.querySelector('#grid-canvas') as HTMLCanvasElement;
    let isGamePaused = true;

    let previous = 0;

    if (!canvas) {
        console.log('canvas not found')
        return
    }

    const ctx = canvas.getContext('2d');

    if (!ctx) {
        console.log('canvas context not found')
    }

    const gridCanvas = new GridCanvas(canvas);
    gridCanvas.drawGrid()
    gridCanvas.assignNeighbors()

    const gameLoop = (time = 0) => {
        if (isGamePaused) return;

        const delta = time - previous;

        if (delta >= GENERATION_INTERVAL_MS) {
            gridCanvas.updateGrid();
            previous = time; // reset timer
        }

        requestAnimationFrame(gameLoop);
    };

    const handleCanvasClick = (event: MouseEvent) => {
        const mouseX = event.clientX;
        const mouseY = event.clientY;
        gridCanvas.highlightCellAtMouse(mouseX, mouseY);
    };

    
    canvas.addEventListener("click", handleCanvasClick)
    
    const startExamButton = document.querySelector("#start-button") as HTMLButtonElement;

    if(!startExamButton) return;

    const handleStartButtonClick = () => {
        isGamePaused = !isGamePaused;
        gameLoop();
        startExamButton.innerText = isGamePaused ? "Start Game" : "Pause Game";
    }

    startExamButton.addEventListener("click", handleStartButtonClick)

}

document.addEventListener('DOMContentLoaded', initGameEngine);
