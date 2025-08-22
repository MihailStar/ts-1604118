interface Queue<T> {
  enqueue(item: T): void;
  dequeue(): T | undefined;
  peek(): T | undefined | null;
  isEmpty(): boolean;
  length(): number;
}

class ArrayQueue<T> implements Queue<T> {
  private readonly queue: T[] = [];

  public enqueue(item: T): void {
    this.queue.push(item);
  }

  public dequeue(): T | undefined {
    return this.queue.shift();
  }

  public peek(): T | undefined | null {
    if (this.isEmpty()) {
      return null;
    }

    return this.queue[0];
  }

  public isEmpty(): boolean {
    return this.length() === 0;
  }

  public length(): number {
    return this.queue.length;
  }
}

class Stack<T> {
  private readonly stack: T[];
  private readonly limit: number;

  public constructor(limit: number = Number.MAX_VALUE) {
    this.stack = [];
    this.limit = limit;
  }

  /** @throws {Error} */
  public push(value: T): void {
    if (this.length() >= this.limit) {
      throw new Error();
    }

    this.stack.push(value);
  }

  /** @throws {Error} */
  public pop(): T | undefined {
    if (this.isEmpty()) {
      throw new Error();
    }

    return this.stack.pop();
  }

  public top(): T | undefined | null {
    if (this.isEmpty()) {
      return null;
    }

    return this.stack[this.length() - 1];
  }

  public isEmpty(): boolean {
    return this.length() === 0;
  }

  public length(): number {
    return this.stack.length;
  }
}

const arrTest1 = new ArrayQueue<number>();
arrTest1.enqueue(5);
arrTest1.enqueue(10);
console.log(arrTest1.peek());
console.log(arrTest1.dequeue());
console.log(arrTest1.length());

const arrTest2 = new ArrayQueue<string>();
arrTest2.enqueue('5');
arrTest2.enqueue('10');
console.log(arrTest2.peek());
console.log(arrTest2.dequeue());
console.log(arrTest2.length());

const stackTest1 = new Stack<number>(10);
stackTest1.push(20);
stackTest1.push(50);
console.log(stackTest1.top());
console.log(stackTest1.pop());
console.log(stackTest1.length());

const stackTest2 = new Stack<string>(10);
stackTest2.push('20');
stackTest2.push('50');
console.log(stackTest2.top());
console.log(stackTest2.pop());
console.log(stackTest2.length());
