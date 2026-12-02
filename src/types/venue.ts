import type { ImageMetadata } from 'astro';

export interface VenueContact {
	phone?: string;
	whatsapp?: string;
	email?: string;
	address?: string;
	mapEmbedUrl?: string;
}

export interface VenueHall {
	id: string;
	name: string;
	description: string;
	capacity?: { min?: number; max?: number };
	features: string[];
	image?: ImageMetadata;
}

export interface VenuePackage {
	id: string;
	name: string;
	description: string;
	price?: number;
	priceLabel?: string;
	inclusions: string[];
}

export interface GalleryItem {
	id: string;
	src: ImageMetadata;
	alt: string;
	caption: string;
	category?: string;
	illustrative: boolean;
	sourceCredit: string;
	license: string;
	sourceUrl?: string;
}

export interface VenueFacility {
	id: string;
	name: string;
	description: string;
}

export interface VenueConfig {
	identity: {
		name: string;
		shortName: string;
		displayName: string;
		locationName: string;
		demo: true;
		independentDemoNotice: string;
	};
	branding: {
		logo?: string;
		primaryColor: string;
		accentColor: string;
	};
	description: string;
	proposalDescription: string;
	contact: VenueContact;
	halls: VenueHall[];
	facilities: VenueFacility[];
	gallery: GalleryItem[];
	packages: VenuePackage[];
	socialLinks: { platform: string; url: string }[];
}

