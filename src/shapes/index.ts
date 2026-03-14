import type { Shape } from '../types/Shape';

export class Circle implements Shape {
  private radius: number;
  constructor(radius: number) {
    this.radius = radius;
  }
  calculateArea(): number {
    return Math.PI * this.radius * this.radius;
  }
  getDescription(): string {
    return `წრე (რადიუსი: ${this.radius})`;
  }
}

export class Rectangle implements Shape {
  private width: number;
  private height: number;
  constructor(width: number, height: number) {
    this.width = width;
    this.height = height;
  }
  calculateArea(): number {
    return this.width * this.height;
  }
  getDescription(): string {
    return `მართკუთხედი (სიგანე: ${this.width}, სიმაღლე: ${this.height})`;
  }
}

export class Triangle implements Shape {
  private base: number;
  private height: number;
  constructor(base: number, height: number) {
    this.base = base;
    this.height = height;
  }
  calculateArea(): number {
    return (this.base * this.height) / 2;
  }
  getDescription(): string {
    return `სამკუთხედი (ფუძე: ${this.base}, სიმაღლე: ${this.height})`;
  }
}

export type ShapeType = 'circle' | 'rectangle' | 'triangle';

interface Field {
  key: string;
  label: string;
  default: number;
}

export const shapeConfigs: Record<ShapeType, {
  label: string;
  fields: Field[];
  create: (values: Record<string, number>) => Shape;
}> = {
  circle: {
    label: 'წრე',
    fields: [{ key: 'radius', label: 'რადიუსი', default: 5 }],
    create: (v) => new Circle(v.radius),
  },
  rectangle: {
    label: 'მართკუთხედი',
    fields: [
      { key: 'width', label: 'სიგანე', default: 4 },
      { key: 'height', label: 'სიმაღლე', default: 6 },
    ],
    create: (v) => new Rectangle(v.width, v.height),
  },
  triangle: {
    label: 'სამკუთხედი',
    fields: [
      { key: 'base', label: 'ფუძე', default: 5 },
      { key: 'height', label: 'სიმაღლე', default: 4 },
    ],
    create: (v) => new Triangle(v.base, v.height),
  },
};

// DIP-ისთვის — აბსტრაქცია
export interface IAreaCalculator {
  calculateTotal(shapes: Shape[]): number;
}

export class AreaCalculator implements IAreaCalculator {
  calculateTotal(shapes: Shape[]): number {
    return shapes.reduce((sum, shape) => sum + shape.calculateArea(), 0);
  }
}