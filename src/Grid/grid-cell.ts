class GridCell {

    public x: number;
    public y: number;
    public isAlive: boolean = false;
    public neighbors: {
        topLeft: GridCell | null;
        top: GridCell | null;
        topRight: GridCell | null;
        left: GridCell | null;
        right: GridCell | null;
        bottomLeft: GridCell | null;
        bottom: GridCell | null;
        bottomRight: GridCell | null;
    };

    // Private variables
    private readonly ctx: CanvasRenderingContext2D;
    private readonly cellSize: number = 5;
    private readonly padding: number = 5;

    constructor(ctx: CanvasRenderingContext2D, x: number, y: number, size: number, padding: number) {
        this.x = x;
        this.y = y;
        this.ctx = ctx;
        this.cellSize = size - 0.5;
        this.padding = padding;

        // Initialize neighbors object
        this.neighbors = {
            topLeft: null,
            top: null,
            topRight: null,
            left: null,
            right: null,
            bottomLeft: null,
            bottom: null,
            bottomRight: null
        };
    }

    public getNextState() {
        const noOfAliveNeighbors = this.getAliveNeighborCount();

        if(this.isAlive && (noOfAliveNeighbors < 2 || noOfAliveNeighbors > 3)) {
            return false;
        }

        else if(noOfAliveNeighbors === 3) {
            return true;
        }

        return this.isAlive;
    };

    public draw() {
        this.ctx.clearRect(this.x - 0.5, this.y - 0.5, this.cellSize + this.padding, this.cellSize + this.padding);
        if (this.isAlive) {
            this.ctx.fillRect(this.x, this.y, this.cellSize, this.cellSize);
        } else {
            this.ctx.strokeRect(this.x, this.y, this.cellSize, this.cellSize);
        }
    }

    // Helper methods for working with neighbors
    public setNeighbor(position: keyof typeof this.neighbors, neighborCell: GridCell | null) {
        this.neighbors[position] = neighborCell;
    }

    public getNeighbor(position: keyof typeof this.neighbors): GridCell | null {
        return this.neighbors[position];
    }

    // Get count of alive neighbors for Conway's Game of Life
    public getAliveNeighborCount(): number {
        return Object.values(this.neighbors).filter(neighbor => neighbor?.isAlive).length;
    }

}


export default GridCell;