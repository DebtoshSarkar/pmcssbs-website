/**
 * Sample product catalog for the online shop (Gaushala & organic products).
 */
export const PRODUCTS = [
	{
		id: 'vermicompost',
		icon: 'sprout',
		title: { bn: 'ভার্মি কম্পোস্ট', en: 'Vermicompost', hi: 'केंचुआ खाद' },
		description: {
			bn: 'জৈব সার — প্যাকেটের ওজন ও দাম নিশ্চিত করে অর্ডার করুন।',
			en: 'Organic manure — confirm packet weight and price before ordering.',
			hi: 'जैविक खाद — ऑर्डर से पहले पैकेट वजन और मूल्य की पुष्टि करें।'
		},
		priceLabel: 'দাম জানতে যোগাযোগ করুন',
		priceLabelEn: 'Contact for price',
		priceLabelHi: 'मूल्य के लिए संपर्क करें'
	},
	{
		id: 'liquid-manure',
		icon: 'droplet',
		title: { bn: 'তরল জৈব সার', en: 'Liquid Organic Manure', hi: 'तरल जैविक खाद' },
		description: {
			bn: 'বাগান ও কৃষিকাজের জন্য জৈব উপকরণ।',
			en: 'Organic input for gardens and farming.',
			hi: 'बगीचे और खेती के लिए जैविक इनपुट।'
		},
		priceLabel: 'দাম জানতে যোগাযোগ করুন',
		priceLabelEn: 'Contact for price',
		priceLabelHi: 'मूल्य के लिए संपर्क करें'
	},
	{
		id: 'dung-products',
		icon: 'cow',
		title: { bn: 'গোবরের তৈরি সামগ্রী', en: 'Dung-Based Products', hi: 'गोबर से बने उत्पाद' },
		description: {
			bn: 'গোবরের উপযোগী সামগ্রী ও হস্তশিল্প।',
			en: 'Dung-based goods and handicrafts.',
			hi: 'गोबर आधारित उत्पाद और हस्तशिल्प।'
		},
		priceLabel: 'দাম জানতে যোগাযোগ করুন',
		priceLabelEn: 'Contact for price',
		priceLabelHi: 'मूल्य के लिए संपर्क करें'
	},
	{
		id: 'herbal-saplings',
		icon: 'sprout',
		title: { bn: 'ভেষজ চারা', en: 'Herbal Saplings', hi: 'हर्बल पौधे' },
		description: {
			bn: 'বাড়ির বাগান ও ভেষজ বাগানের জন্য চারা।',
			en: 'Saplings for home gardens and herbal gardens.',
			hi: 'घर के बगीचे और हर्बल बगीचे के लिए पौधे।'
		},
		priceLabel: 'দাম জানতে যোগাযোগ করুন',
		priceLabelEn: 'Contact for price',
		priceLabelHi: 'मूल्य के लिए संपर्क करें'
	},
	{
		id: 'natural-cleaner',
		icon: 'soap',
		title: { bn: 'প্রাকৃতিক পরিষ্কারক সামগ্রী', en: 'Natural Cleaning Products', hi: 'प्राकृतिक सफाई उत्पाद' },
		description: {
			bn: 'উপলব্ধ পণ্যের বিবরণ ও ব্যবহারবিধি জেনে নিন।',
			en: 'Know the description and usage of available products.',
			hi: 'उपलब्ध उत्पादों का विवरण और उपयोग जानें।'
		},
		priceLabel: 'দাম জানতে যোগাযোগ করুন',
		priceLabelEn: 'Contact for price',
		priceLabelHi: 'मूल्य के लिए संपर्क करें'
	},
	{
		id: 'gaushala-products',
		icon: 'milk',
		title: { bn: 'গোশালার পণ্য', en: 'Gaushala Products', hi: 'गौशाला उत्पाद' },
		description: {
			bn: 'দুধ ও অন্যান্য পণ্যের দৈনিক প্রাপ্যতা নিশ্চিত করে অর্ডার করুন।',
			en: 'Confirm daily availability of milk and other products before ordering.',
			hi: 'ऑर्डर से पहले दूध और अन्य उत्पादों की दैनिक उपलब्धता की पुष्टि करें।'
		},
		priceLabel: 'দাম জানতে যোগাযোগ করুন',
		priceLabelEn: 'Contact for price',
		priceLabelHi: 'मूल्य के लिए संपर्क करें'
	}
];

export function getProduct(id, locale = 'bn') {
	const p = PRODUCTS.find((p) => p.id === id);
	if (!p) return null;
	return {
		...p,
		title: p.title[locale] || p.title.bn,
		description: p.description[locale] || p.description.bn,
		priceLabel: p[`priceLabel${locale === 'bn' ? '' : locale.charAt(0).toUpperCase() + locale.slice(1)}`] || p.priceLabel
	};
}