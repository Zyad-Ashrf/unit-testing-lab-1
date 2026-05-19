const { sum, positive } = require("../index");

describe("Math functions tests", () => {
  it("should return sum of array", () => {
    expect(sum([1, 2, 3])).toBe(6);
  });

  it("should return only positive numbers", () => {
    expect(positive([-1, 2, -3, 4])).toEqual([2, 4]);
  });
});
