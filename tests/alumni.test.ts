import { describe, expect, it } from "vitest";
import {
	ALUMNI_CONTACT_EMAIL,
	ALUMNI_WIKI_URL,
	LINK_TOKEN,
	alumniServices,
	splitAround,
} from "#lib/alumni";
import fr from "../messages/fr.json";
import en from "../messages/en.json";

describe("alumni services", () => {
	it("lists the five services with the access rule the page states", () => {
		const access = Object.fromEntries(alumniServices.map((s) => [s.id, s.access]));
		expect(access).toEqual({
			canari: "all",
			migallery: "members",
			sky: "icm",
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

	it("splits a sentence around the link token, whatever the language puts around it", () => {
		expect(splitAround(`a ${LINK_TOKEN} b`, LINK_TOKEN)).toEqual(["a ", " b"]);
		expect(splitAround("no token", LINK_TOKEN)).toEqual(["no token", ""]);
	});

	it("keeps the link placeholders in the messages that embed a link", () => {
		for (const dict of [fr, en] as Record<string, string>[]) {
			expect(dict.alumni_contact).toContain("{email}");
			expect(dict.alumni_migallery_desc).toContain("{email}");
			expect(dict.alumni_access_members).toContain("{wiki}");
		}
	});

	it("points the wiki link at MinoWiki over https", () => {
		expect(ALUMNI_WIKI_URL).toBe("https://mino.emse.fr");
	});

	it("flags the French button labels as such in English", () => {
		expect(en.alumni_step_2).toContain("(button in French)");
		expect(en.alumni_step_3).toContain("(button in French)");
	});
});
