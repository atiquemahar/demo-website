import type { VenueConfig } from '../types/venue';
import banquetHall from '../assets/images/illustrative-banquet-hall.jpeg';
import banquetDecor from '../assets/images/illustrative-banquet-decor.jpeg';

/** Only verified business identity is included; all other business details remain unconfigured. */
export const venue: VenueConfig = {
	identity: {
		name: 'The Royal Palace Sukkur',
		shortName: 'The Royal Palace Sukkur',
		displayName: 'The Royal Palace',
		locationName: 'Sukkur',
		demo: true,
		independentDemoNotice:
			'Independent website design concept. Not commissioned, approved, or operated by The Royal Palace Sukkur.'
	},
	branding: {
		primaryColor: '#24211D',
		accentColor: '#A8844A'
	},
	description:
		'An independent website design concept prepared for presentation to The Royal Palace Sukkur management.',
	proposalDescription:
		'This independent design concept explores a refined digital experience for The Royal Palace Sukkur. Venue information and photography should be confirmed by management before publication.',
	contact: {},
	halls: [],
	facilities: [],
	gallery: [
		{
			id: 'illustrative-banquet-hall',
			src: banquetHall,
			alt: 'Illustrative stock photograph of a banquet hall with chandeliers; not a photograph of The Royal Palace Sukkur.',
			category: 'Illustrative venue imagery',
			sourceCredit: 'Masood Aslami via Pexels',
			license: 'Pexels License',
			sourceUrl: 'https://www.pexels.com/photo/elegant-wedding-banquet-hall-with-chandeliers-29624022/'
		},
		{
			id: 'illustrative-banquet-decor',
			src: banquetDecor,
			alt: 'Illustrative stock photograph of banquet hall décor; not a photograph of The Royal Palace Sukkur.',
			category: 'Illustrative venue imagery',
			sourceCredit: 'Matheus Bertelli via Pexels',
			license: 'Pexels License',
			sourceUrl: 'https://www.pexels.com/photo/decor-of-banquet-hall-17315431/'
		}
	],
	packages: [],
	socialLinks: []
};
