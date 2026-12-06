class MinStack {
    stack: Array<number>;
    min: Array<number> = [];

    constructor() {
        this.stack = [];
    }

    /**
     * @param {number} val
     * @return {void}
     */
    push(val: number): void {

        
if (this.min.length === 0 || val <= this.min[this.min.length - 1]) {
    this.min.push(val);
}
        this.stack.push(val);
    }

    /**
     * @return {void}
     */
    pop(): void {
        const removed = this.stack.pop();

        if(this.min[this.min.length - 1] === removed){
           
            this.min.pop();
        }

    }

    /**
     * @return {number}
     */
    top(): number {
        return this.stack[this.stack.length - 1]
    }

    /**
     * @return {number}
     */
    getMin(): number {
        return this.min[this.min.length - 1];
    }
}
