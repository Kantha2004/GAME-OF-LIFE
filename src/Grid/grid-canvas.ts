import GridCell from "./grid-cell";

class GridCanvas {

    public width: number;
    public height: number;

    // Private variables
    private readonly cellSize: number = 15;
    private readonly padding: number = 2;
    private readonly ctx: CanvasRenderingContext2D;
    private readonly gridCells: GridCell[][] = [];
    private readonly canvas: HTMLCanvasElement;
    private cellsToRerender: GridCell[];

    constructor(canvas : HTMLCanvasElement) {
        this.canvas = canvas;
        this.cellsToRerender = [];

        // Get the original logical dimensions
        const rect = canvas.getBoundingClientRect();
        this.width = rect.width;
        this.height = rect.height;

        // Set the actual canvas size in memory (scaled up for high-DPI)
        this.canvas.width = this.width;
        this.canvas.height = this.height;

        // Scale the canvas back down using CSS
        this.canvas.style.width = this.width + 'px';
        this.canvas.style.height = this.height + 'px';

        const ctx = this.canvas.getContext('2d');
        if (ctx instanceof CanvasRenderingContext2D) {
            this.ctx = ctx
        } else {
             throw new Error('Canvas not supported');
        }
    }

    public drawGrid() {
        this.ctx.imageSmoothingEnabled = false;
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

        this.ctx.lineWidth = 1;
        this.ctx.strokeStyle = 'rgba(255, 255, 255, 0.3)';
        this.ctx.fillStyle = 'rgba(255, 255, 255, 0.3)';

        for (let x = 0; x <= this.width; x += (this.cellSize + this.padding)) {
            const xCells: GridCell[] = [];
            for (let y = 0; y <= this.height; y += (this.cellSize + this.padding)) {
                const cell = new GridCell(this.ctx, x, y, this.cellSize, this.padding);
                cell.draw();
                xCells.push(cell);
            }
            this.gridCells.push(xCells);
        }
    };

    public getCell(xIndex:number, yIndex: number) {
        if (xIndex < 0 || yIndex < 0 || xIndex >= this.gridCells.length) {
            return null
        }
        const xCells = this.gridCells[xIndex];
        if (yIndex >= xCells.length) {
            return null
        }
        return xCells[yIndex];
    };

    public assignNeighbors () {
        for (let x = 0; x < this.gridCells.length; x++) {
            const xCells: GridCell[] = this.gridCells[x];
            for (let y = 0; y < xCells.length; y++) {
                const topLeft = this.getCell(x-1, y-1);
                const top = this.getCell(x, y-1);
                const topRight = this.getCell(x+1, y-1);
                const left = this.getCell(x-1, y);
                const right = this.getCell(x+1, y);
                const bottomLeft = this.getCell(x-1, y+1);
                const bottom = this.getCell(x, y+1);
                const bottomRight = this.getCell(x+1, y+1);
                xCells[y].neighbors = {
                    topLeft,
                    top,
                    topRight,
                    left,
                    right,
                    bottomLeft,
                    bottom,
                    bottomRight,
                }
            }
        }
    };

    public updateGrid() {
        for (const x of this.gridCells) {            
            for (const y of x) { 
                const previousState = Boolean(y.isAlive);
                const nextState = y.getNextState()
                if (previousState === nextState) continue;
                this.cellsToRerender.push(y)
             }
        }

        for (const cellToRender of this.cellsToRerender) {
            cellToRender.isAlive = !cellToRender.isAlive;
            cellToRender.draw()
        }
        
        this.cellsToRerender = [];
    }

    public getCellAtMousePosition(mouseX: number, mouseY: number): GridCell | null {
        const cellSize = this.cellSize + this.padding; // width/height of each cell in px

        // calculate indices
        const row = Math.floor(mouseX / cellSize);
        const col = Math.floor(mouseY / cellSize);

        // check bounds
        if (
            row < 0 || row >= this.gridCells.length ||
            col < 0 || col >= this.gridCells[0].length
        ) {
            return null; // outside grid
        }

        // return the actual cell object
        return this.gridCells[row][col];
    }


    public highlightCellAtMouse(mouseX: number, mouseY: number) {
        const cell = this.getCellAtMousePosition(mouseX, mouseY);
        if(!cell) return;
        cell.isAlive = !cell.isAlive
        cell.draw()
    }

}

export default GridCanvas;
