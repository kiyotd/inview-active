import { InviewActive } from "../src/index";

// jest は testEnvironment: node で動くので、window が無い環境での import を確かめられる
test("window が無い環境でも import できる", () => {
  expect(typeof window).toBe("undefined");
  expect(typeof InviewActive).toBe("function");
});

test("selectors だけのオプションが型チェックを通る", () => {
  const options: ConstructorParameters<typeof InviewActive>[0] = { selectors: [".a"] };
  expect(options.selectors).toEqual([".a"]);
});

test("selectors が配列でなければ、オプション名の入ったエラーになる", () => {
  for (const options of [undefined, {}, { selectors: ".box" }]) {
    expect(() => new InviewActive(options as never)).toThrow("selectors is required");
  }
});
