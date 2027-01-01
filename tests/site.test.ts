import { test, expect } from "vitest";
import {
  getSubmitFormUrl,
  getWeKnoraWidgetUrl,
  escapeXml,
} from "../src/lib/site";
test.each([undefined, "", "   ", "javascript:alert(1)"])(
  "safe defaults for %j",
  (value) => {
    expect(getSubmitFormUrl(value)).toEqual({
      url: "https://github.com/mTrista/evernear/issues/new/choose",
      isFallbackGithub: true,
    });
    expect(getWeKnoraWidgetUrl(value)).toBeNull();
  },
);
test("accepts configured links", () => {
  const url = "https://feishu.example/form";
  expect(getSubmitFormUrl(url)).toEqual({ url, isFallbackGithub: false });
  expect(getWeKnoraWidgetUrl(url)).toBe(url);
});
test("escapes XML", () =>
  expect(escapeXml('AI & <地球> "热"')).toBe(
    "AI &amp; &lt;地球&gt; &quot;热&quot;",
  ));
