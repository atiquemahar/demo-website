import type { VenueConfig } from '../types/venue';
import banquetHall from '../assets/images/illustrative-banquet-hall.jpeg';
import banquetDecor from '../assets/images/illustrative-banquet-decor.jpeg';
import corridor from '../assets/images/royal-palace-corridor.jpg';
import exterior from '../assets/images/royal-palace-exterior.jpg';
import banquetHallInterior from '../assets/images/royal-palace-banquet-hall.jpg';
import floralStage from '../assets/images/royal-palace-floral-stage.jpg';
import whiteStage from '../assets/images/royal-palace-white-stage.jpg';
import floralArches from '../assets/images/royal-palace-floral-arches.jpg';
import aisle from '../assets/images/royal-palace-aisle.jpg';
import stageSetting from '../assets/images/royal-palace-stage-setting.jpg';
import banquetHallWide from '../assets/images/royal-palace-banquet-hall-wide.jpg';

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
			caption: 'An illustrative reception hall with a chandelier-lit ceiling and formal table settings.',
			category: 'Illustrative stock imagery',
			illustrative: true,
			sourceCredit: 'Masood Aslami via Pexels',
			license: 'Pexels License',
			sourceUrl: 'https://www.pexels.com/photo/elegant-wedding-banquet-hall-with-chandeliers-29624022/'
		},
		{
			id: 'illustrative-banquet-decor',
			src: banquetDecor,
			alt: 'Illustrative stock photograph of banquet hall decor; not a photograph of The Royal Palace Sukkur.',
			caption: 'An illustrative reception setting with floral arrangements and ambient lighting.',
			category: 'Illustrative stock imagery',
			illustrative: true,
			sourceCredit: 'Matheus Bertelli via Pexels',
			license: 'Pexels License',
			sourceUrl: 'https://www.pexels.com/photo/decor-of-banquet-hall-17315431/'
		},
		{
			id: 'royal-palace-corridor',
			src: corridor,
			alt: 'Interior corridor at The Royal Palace Sukkur with cream and gold decorative panels.',
			caption: 'A view along an interior corridor.',
			category: 'Interiors',
			illustrative: false,
			sourceCredit: 'The Royal Palace Sukkur',
			license: 'Venue photography shared with permission'
		},
		{
			id: 'royal-palace-exterior',
			src: exterior,
			alt: 'Exterior view of The Royal Palace Sukkur on a clear day.',
			caption: 'The venue exterior and landscaped approach.',
			category: 'Venue exterior',
			illustrative: false,
			sourceCredit: 'The Royal Palace Sukkur',
			license: 'Venue photography shared with permission'
		},
		{
			id: 'royal-palace-banquet-hall',
			src: banquetHallInterior,
			alt: 'A wide banquet hall at The Royal Palace Sukkur with chandeliers and a central aisle.',
			caption: 'A wide view across a banquet hall.',
			category: 'Banquet halls',
			illustrative: false,
			sourceCredit: 'The Royal Palace Sukkur',
			license: 'Venue photography shared with permission'
		},
		{
			id: 'royal-palace-floral-stage',
			src: floralStage,
			alt: 'Wedding stage at The Royal Palace Sukkur arranged with flowers and seating.',
			caption: 'A floral stage arrangement with guest seating.',
			category: 'Wedding stages',
			illustrative: false,
			sourceCredit: 'The Royal Palace Sukkur',
			license: 'Venue photography shared with permission'
		},
		{
			id: 'royal-palace-white-stage',
			src: whiteStage,
			alt: 'White floral wedding stage at The Royal Palace Sukkur with a sofa and two chairs.',
			caption: 'A white floral stage with a central sofa.',
			category: 'Wedding stages',
			illustrative: false,
			sourceCredit: 'The Royal Palace Sukkur',
			license: 'Venue photography shared with permission'
		},
		{
			id: 'royal-palace-floral-arches',
			src: floralArches,
			alt: 'Circular floral arch decorations arranged in front of wedding seating at The Royal Palace Sukkur.',
			caption: 'Circular floral arches arranged across a wedding stage.',
			category: 'Wedding decor',
			illustrative: false,
			sourceCredit: 'The Royal Palace Sukkur',
			license: 'Venue photography shared with permission'
		},
		{
			id: 'royal-palace-aisle',
			src: aisle,
			alt: 'Decorated central aisle inside The Royal Palace Sukkur with floral arrangements and overhead lights.',
			caption: 'An aisle lined with floral arrangements and ambient lights.',
			category: 'Aisle decor',
			illustrative: false,
			sourceCredit: 'The Royal Palace Sukkur',
			license: 'Venue photography shared with permission'
		},
		{
			id: 'royal-palace-stage-setting',
			src: stageSetting,
			alt: 'Wedding stage at The Royal Palace Sukkur with a floral canopy and formal seating.',
			caption: 'A floral canopy framing the stage seating.',
			category: 'Wedding stages',
			illustrative: false,
			sourceCredit: 'The Royal Palace Sukkur',
			license: 'Venue photography shared with permission'
		},
		{
			id: 'royal-palace-banquet-hall-wide',
			src: banquetHallWide,
			alt: 'Long banquet hall at The Royal Palace Sukkur arranged with chandeliers and seating.',
			caption: 'A long view along the decorated banquet hall.',
			category: 'Banquet halls',
			illustrative: false,
			sourceCredit: 'The Royal Palace Sukkur',
			license: 'Venue photography shared with permission'
		}
	],
	packages: [],
	socialLinks: []
};
