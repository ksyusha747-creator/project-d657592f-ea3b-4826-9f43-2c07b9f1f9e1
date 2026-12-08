import { describe, expect, it } from "vitest";

import { STUDIO } from "@/lib/studio";

describe("Studio portfolio contacts", () => {
  it("keeps the demonstration address in one shared setting", () => {
    expect(STUDIO.address).toBe("г. Москва, ул. Цветочная, д. 12, студия 4");
  });

  it("uses a matching clickable link for the demonstration phone", () => {
    expect(STUDIO.phoneDisplay).toBe("+7 (999) 000-00-00");
    expect(STUDIO.phoneHref).toBe("tel:+79990000000");
  });

  it("shows the owner-provided opening hours", () => {
    expect(STUDIO.hours).toBe("Ежедневно с 08:00 до 22:00");
  });
});
