import { describe, expect, it } from "vitest";
import { ALUMNI_CONTACT_EMAIL, alumniServices } from "#lib/alumni";
import fr from "../messages/fr.json";
import en from "../messages/en.json";

describe("alumni services", () => {
	it("lists the five services with the access rule the page states", () => {
		const access = Object.fromEntries(alumniServices.map((s) => [s.id, s.access]));
		expect(access).toEqual({
			canari: "all",
			migallery: "members",
			sky: "all",
			cercle: "members",
			portail: "all",
		});
	});

	it("only external services open a new tab, and only over https", () => {
		for (const s of alumniServices) {
			expect(s.external).toBe(s.url.startsWith("https://"));
		}
	});

	it("carries the contact address", () => {
		expect(ALUMNI_CONTACT_EMAIL).toBe("bureau@rootz-emse.fr");
	});

	it("never mentions alcohol, drinks, prices or a membership window (loi Evin, owner rule)", () => {
		const banned =
			/alcool|alcohol|boisson|drink|bi[eè]re|beer|prix|price|5 ans|5 years|five years/i;
		for (const dict of [fr, en] as Record<string, string>[]) {
			for (const [k, v] of Object.entries(dict)) {
				if (k.startsWith("alumni_")) expect(v, k).not.toMatch(banned);
			}
		}
	});

	it("has the same alumni message keys in both languages", () => {
		const keys = (d: object) =>
			Object.keys(d)
				.filter((k) => k.startsWith("alumni_"))
				.sort();
		expect(keys(en)).toEqual(keys(fr));
	});
});
