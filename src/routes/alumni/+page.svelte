<script lang="ts">
	import { m } from "#lib/paraglide/messages";
	import { page } from "$app/state";
	import Seo from "#lib/components/Seo.svelte";
	import { breadcrumbNode } from "#lib/seo";
	import { SITE_NAME } from "#lib/site";
	import {
		ALUMNI_CONTACT_EMAIL,
		ALUMNI_PHOTOS_EMAIL,
		ALUMNI_WIKI_URL,
		LINK_TOKEN,
		alumniServices,
		splitAround,
	} from "#lib/alumni";

	// Stable service id -> localized description and button label (Paraglide, no inline literals).
	const copy = {
		canari: { desc: m.alumni_canari_desc, cta: m.alumni_cta_canari },
		migallery: { desc: m.alumni_migallery_desc, cta: m.alumni_cta_migallery },
		sky: { desc: m.alumni_sky_desc, cta: m.alumni_cta_sky },
		cercle: { desc: m.alumni_cercle_desc, cta: m.alumni_cta_cercle },
		portail: { desc: m.alumni_portail_desc, cta: m.alumni_cta_portail },
	};
	const badges = {
		all: m.alumni_open_to_all,
		members: m.alumni_members_only,
		icm: m.alumni_icm_only,
	};
	const photosParts = splitAround(m.alumni_migallery_desc({ email: LINK_TOKEN }), LINK_TOKEN);
	const wikiParts = splitAround(m.alumni_access_members({ wiki: LINK_TOKEN }), LINK_TOKEN);
	const contactParts = splitAround(m.alumni_contact({ email: LINK_TOKEN }), LINK_TOKEN);
	const steps = [m.alumni_step_1, m.alumni_step_2, m.alumni_step_3];
</script>

<Seo
	meta={{
		section: m.alumni_title(),
		description: m.alumni_meta_description(),
		jsonLd: [
			breadcrumbNode(page.url.origin, [
				{ name: SITE_NAME, path: "/" },
				{ name: m.nav_alumni(), path: "/alumni" },
			]),
		],
	}}
/>

<div class="max-w-6xl mx-auto px-6 py-10 md:py-16 w-full box-border">
	<header class="text-center mb-10">
		<h1 class="text-3xl md:text-4xl font-heading text-mines-navy dark:text-mines-platinum mb-3">
			{m.alumni_title()}
		</h1>
		<p class="max-w-2xl mx-auto m-0 text-mines-navy/70 dark:text-mines-platinum/70 text-lg">
			{m.alumni_subtitle()}
		</p>
	</header>

	<section class="mb-12" aria-labelledby="alumni-services">
		<h2 id="alumni-services" class="sr-only">{m.alumni_services_heading()}</h2>
		<div class="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
			{#each alumniServices as service (service.id)}
				{@const text = copy[service.id]}
				<article
					class="relative flex flex-col gap-4 p-5 pl-6 bg-white/40 dark:bg-glass-100 backdrop-blur-md border border-white/60 dark:border-white/10 rounded-xl shadow-lg overflow-hidden"
					style="--accent:{service.accent}"
				>
					<div class="absolute left-0 top-0 bottom-0 w-1 bg-(--accent)"></div>
					<div class="flex items-center gap-4">
						<div
							class="relative flex-none w-14 h-14 rounded-2xl overflow-hidden shadow-xs bg-white/60"
						>
							<img
								src={service.icon}
								alt=""
								loading="lazy"
								class="absolute inset-0 w-full h-full object-contain p-1"
							/>
						</div>
						<h3 class="m-0 text-lg font-semibold text-mines-navy dark:text-mines-platinum">
							{service.name}
						</h3>
					</div>
					<p class="m-0 text-sm text-mines-navy/70 dark:text-mines-platinum/70 leading-snug flex-1">
						{#if service.id === "migallery"}
							{photosParts[0]}<a href="mailto:{ALUMNI_PHOTOS_EMAIL}" class="underline">
								{ALUMNI_PHOTOS_EMAIL}
							</a>{photosParts[1]}
						{:else}
							{text.desc()}
						{/if}
					</p>
					<span
						class="self-start text-xs font-semibold px-2 py-1 rounded-md {service.access ===
						'members'
							? 'bg-mines-navy/10 text-mines-navy dark:bg-white/10 dark:text-mines-platinum'
							: 'bg-mines-gold/20 text-mines-navy dark:text-mines-platinum'}"
					>
						{badges[service.access]()}
					</span>
					<a
						class="btn-primary w-full"
						href={service.url}
						target={service.external ? "_blank" : undefined}
						rel={service.external ? "noopener noreferrer" : undefined}
					>
						{text.cta()}{#if service.external}<span class="sr-only">
								{m.alumni_new_tab()}
							</span>{/if}
					</a>
				</article>
			{/each}
		</div>
	</section>

	<div class="grid gap-6 md:grid-cols-2">
		<section class="glass-card p-6" aria-labelledby="alumni-access">
			<h2
				id="alumni-access"
				class="m-0 mb-3 text-xl font-heading text-mines-navy dark:text-mines-platinum"
			>
				{m.alumni_access_title()}
			</h2>
			<ul
				class="m-0 pl-5 list-disc flex flex-col gap-2 text-mines-navy/80 dark:text-mines-platinum/80"
			>
				<li>{m.alumni_access_open()}</li>
				<li>
					{wikiParts[0]}<a
						href={ALUMNI_WIKI_URL}
						target="_blank"
						rel="noopener noreferrer"
						class="underline"
					>
						{m.alumni_wiki_label()}<span class="sr-only"> {m.alumni_new_tab()}</span>
					</a>{wikiParts[1]}
				</li>
			</ul>
		</section>

		<section class="glass-card p-6" aria-labelledby="alumni-steps">
			<h2
				id="alumni-steps"
				class="m-0 mb-3 text-xl font-heading text-mines-navy dark:text-mines-platinum"
			>
				{m.alumni_steps_title()}
			</h2>
			<ol
				class="m-0 pl-5 list-decimal flex flex-col gap-2 text-mines-navy/80 dark:text-mines-platinum/80"
			>
				{#each steps as step, i (i)}
					<li>{step()}</li>
				{/each}
			</ol>
			<p class="mt-4 mb-0 text-sm text-mines-navy/70 dark:text-mines-platinum/70">
				{contactParts[0]}<a href="mailto:{ALUMNI_CONTACT_EMAIL}" class="underline">
					{ALUMNI_CONTACT_EMAIL}
				</a>{contactParts[1]}
			</p>
		</section>
	</div>
</div>
