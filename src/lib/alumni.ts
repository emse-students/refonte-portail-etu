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
