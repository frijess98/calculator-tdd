import { describe, test, expect } from "vitest";
import {
  add,
  subtract,
  multiply,
  divide,
  percentage,
} from "../src/calculator.js";

describe("add", () => {
  test("zwei positive Zahlen", () => expect(add(2, 3)).toBe(5));
  test("negatives Ergebnis", () => expect(add(-5, 3)).toBe(-2));
  test("mit Null", () => expect(add(0, 7)).toBe(7));
  test("Kommazahlen", () => expect(add(0.1, 0.2)).toBeCloseTo(0.3));
});

describe("subtract", () => {
  test("normaler Fall", () => expect(subtract(10, 4)).toBe(6));
  test("ergibt negative Zahl", () => expect(subtract(3, 10)).toBe(-7));
  test("von Null subtrahieren", () => expect(subtract(0, 5)).toBe(-5));
});

describe("multiply", () => {
  test("zwei positive Zahlen", () => expect(multiply(3, 4)).toBe(12));
  test("mit Null", () => expect(multiply(9, 0)).toBe(0));
  test("zwei negative Zahlen", () => expect(multiply(-3, -4)).toBe(12));
  test("positiv mal negativ", () => expect(multiply(3, -4)).toBe(-12));
});

describe("divide", () => {
  test("normaler Fall", () => expect(divide(10, 2)).toBe(5));
  test("Kommaergebnis", () => expect(divide(1, 3)).toBeCloseTo(0.333));
  test("Division by zero wirft Error", () => {
    expect(() => divide(5, 0)).toThrow("Division by zero");
  });
  test("Null dividiert durch Zahl", () => expect(divide(0, 5)).toBe(0));
});

describe("percentage", () => {
  test("50 von 200 = 25%", () => expect(percentage(50, 200)).toBe(25));
  test("Division by zero wirft Error", () => {
    expect(() => percentage(10, 0)).toThrow("Division by zero");
  });
});
