/**
 * A LIST'S SECOND THEME is drawn as ONE subordinate row (its own logo beside its own name), and
 * is drawn when EITHER half exists. The page used to cross the two pairings over (two logos in one
 * row, two names in the `<h1>`) and required BOTH halves for the logo while the `<h1>` required
 * only the name.
 */

import { describe, it, expect } from "vitest";
import { render } from "@testing-library/svelte";
import EntityDetail from "#lib/components/EntityDetail.svelte";
import AssociationCard from "#lib/components/AssociationCard.svelte";
import type { CanariAssociationDetail } from "#lib/types";

const LOGO2 = "11111111-2222-3333-4444-555555555555";

function list(overrides: Partial<CanariAssociationDetail> = {}): CanariAssociationDetail {
	return {
		id: "a1",
		slug: "mines-tagnard",
		name: "Mines'tagnard",
		description: null,
		bioMarkdown: null,
		logoUrl: null,
		logoMediaId: null,
		color: "#123456",
		type: "list",
		promo: 2027,
		parentAssociationId: null,
		name2: null,
		logoMediaId2: null,
		archived: false,
		isBDE: false,
		contactEmail: null,
		memberCount: 0,
		members: [],
		...overrides,
	};
}

function detail(entity: CanariAssociationDetail) {
	return render(EntityDetail, { props: { entity, backHref: "/", backLabel: "back" } });
}

describe("EntityDetail second theme", () => {
	it("keeps the h1 to the main name and pairs the second logo with the second name", () => {
		const { container } = detail(list({ name2: "Mines'diana Jones", logoMediaId2: LOGO2 }));

		expect(container.querySelector("h1")?.textContent?.trim()).toBe("Mines'tagnard");
		const img = container.querySelector(`img[src$="${LOGO2}"]`);
		expect(img).not.toBeNull();
		const row = img?.closest("div.flex-none")?.parentElement;
		expect(row?.textContent).toContain("Mines'diana Jones");
	});

	it("draws the second theme from its name alone, with initials for the logo", () => {
		const { container } = detail(list({ name2: "Mines'diana Jones" }));

		expect(container.textContent).toContain("Mines'diana Jones");
		expect(container.querySelector("img")).toBeNull();
	});

	it("draws the second logo even when the second name is not filled in", () => {
		const { container } = detail(list({ logoMediaId2: LOGO2 }));

		expect(container.querySelector(`img[src$="${LOGO2}"]`)).not.toBeNull();
	});

	it("draws no second theme for an association or a list without one", () => {
		const plain = detail(list());
		expect(plain.container.querySelectorAll("img")).toHaveLength(0);
		const asso = detail(list({ type: "association", name2: "ignored", logoMediaId2: LOGO2 }));
		expect(asso.container.textContent).not.toContain("ignored");
		expect(asso.container.querySelector(`img[src$="${LOGO2}"]`)).toBeNull();
	});
});

describe("AssociationCard second theme", () => {
	it("shows the second theme small on a list's card", () => {
		const { container } = render(AssociationCard, {
			props: { association: list({ name2: "Mines'diana Jones", logoMediaId2: LOGO2 }) },
		});

		expect(container.textContent).toContain("Mines'diana Jones");
		expect(container.querySelector(`img[src$="${LOGO2}"]`)).not.toBeNull();
	});
});
