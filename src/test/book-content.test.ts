import { describe, expect, it } from "vitest";
import { authorBio, faqs, mission, siteConfig, themes } from "@/data/book";

describe("The Seed Club book content", () => {
  it("preserves all 12 official part titles and day ranges", () => {
    expect(themes.map(({ title, days }) => ({ title, days }))).toEqual([
      { title: "Fresh Starts", days: "Days 1–31" },
      { title: "Kindness & Love", days: "Days 32–59" },
      { title: "Courage", days: "Days 60–90" },
      { title: "Curiosity & Growth", days: "Days 91–120" },
      { title: "Nature & Wonder", days: "Days 121–151" },
      { title: "Calm & Rest", days: "Days 152–181" },
      { title: "Joy & Adventure", days: "Days 182–212" },
      { title: "Friendship & Belonging", days: "Days 213–243" },
      { title: "Focus & Effort", days: "Days 244–273" },
      { title: "Big Feelings", days: "Days 274–304" },
      { title: "Gratitude & Family", days: "Days 305–334" },
      { title: "Reflection & Giving", days: "Days 335–365" },
    ]);
  });

  it("uses the supplied mission statement verbatim", () => {
    expect(mission).toBe("Help our little humans grow up more whole, and therefore help the world be more loving and kind.");
  });

  it("preserves Summer Evans's supplied credentials and family information", () => {
    expect(authorBio[0]).toContain("American Council of Hypnotist Examiners");
    expect(authorBio[0]).toContain("mom of two boys");
  });

  it("describes the book as spiritual rather than religious", () => {
    const religionFaq = faqs.find((faq) => faq.question === "Is the book religious?");
    expect(religionFaq?.answer).toContain("spiritual rather than religious");
    expect(religionFaq?.answer).toContain("without telling children what to believe");
  });

  it("states that the book is not a substitute for professional care", () => {
    const healthFaq = faqs.find((faq) => faq.question === "Is this book a substitute for professional mental health care?");
    expect(healthFaq?.answer).toContain("No.");
    expect(healthFaq?.answer).toContain("not a substitute for professional care");
  });

  it("does not invent unavailable purchase, contact, or social destinations", () => {
    expect(siteConfig.purchaseUrl).toBeNull();
    expect(siteConfig.contactEmail).toBeNull();
    expect(siteConfig.socialLinks).toEqual([]);
  });
});
