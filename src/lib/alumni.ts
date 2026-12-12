/**
 * The services presented to alumni on `/alumni`, in display order. The page is linked from the
 * Mines Saint-Etienne Alumni association's own site, so it carries no account and no personal data.
 */
export interface AlumniService {
	/** Stable id used to resolve the localized description and button label in the view. */
	id: "canari" | "migallery" | "sky" | "cercle" | "portail";
	name: string;
	url: string;
	/** Static asset path of the logo. */
	icon: string;
	/** Card accent colour. */
	accent: string;
	/** "all": open to every alumnus. "members": Mines Saint-Etienne Alumni members of the current year. "icm": ICM alumni only. */
	access: "all" | "members" | "icm";
	/** True when the link leaves this site (opened in a new tab). */
	external: boolean;
}

/** The community wiki (MinoWiki), reserved to the current-year members. */
export const ALUMNI_WIKI_URL = "https://mino.emse.fr";

/** MiTV's contact for old photos. */
export const ALUMNI_PHOTOS_EMAIL = "bureau@mitv.fr";

/**
 * Splits a localized sentence around one placeholder token so the view can put a link between the
 * halves while the sentence stays ONE translatable message. The message is rendered with the token
 * as the parameter value, then cut on it.
 */
export function splitAround(text: string, token: string): [string, string] {
	const i = text.indexOf(token);
	if (i < 0) return [text, ""];
	return [text.slice(0, i), text.slice(i + token.length)];
}

/** Private-use character standing in for the link in {@link splitAround}; never shown. */
export const LINK_TOKEN = "\uE000";

/** Contact for any sign-in problem. */
export const ALUMNI_CONTACT_EMAIL = "bureau@rootz-emse.fr";

export const alumniServices: AlumniService[] = [
	{
		id: "canari",
		name: "Canari",
		url: "https://canari.emse.fr",
		icon: "/links/canari.png",
		accent: "#1b263b",
		access: "all",
		external: true,
	},
	{
		id: "migallery",
		name: "MiGallery",
		url: "https://gallery.mitv.fr",
		icon: "/links/migallery.png",
		accent: "#415a77",
		access: "members",
		external: true,
	},
	{
		id: "sky",
		name: "Sky",
		url: "https://sky.emse.fr",
		icon: "/links/sky.png",
		accent: "#778da9",
		access: "icm",
		external: true,
	},
	{
		id: "cercle",
		name: "Le Cercle",
		url: "https://cercle.emse.fr",
		icon: "/links/cercle.png",
		accent: "#e09f3e",
		access: "members",
		external: true,
	},
	{
		id: "portail",
		name: "Portail Étudiant ICM",
		url: "/associations",
		icon: "/logo.png",
		accent: "#1b263b",
		access: "all",
		external: false,
	},
];
