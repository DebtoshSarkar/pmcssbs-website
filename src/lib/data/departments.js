/**
 * Department data for the 7 management departments of the organization.
 */
export const DEPARTMENTS = [
	{
		id: 'school',
		emoji: '🎓',
		icon: 'graduation-cap',
		title: { bn: 'স্কুল', en: 'School', hi: 'स्कूल' },
		text: {
			bn: 'ভর্তি, শিক্ষার্থী, শিক্ষক, উপস্থিতি, ফি, পরীক্ষা ও ফলাফল।',
			en: 'Admission, students, teachers, attendance, fees, exams and results.',
			hi: 'प्रवेश, छात्र, शिक्षक, उपस्थिति, शुल्क, परीक्षा और परिणाम।'
		}
	},
	{
		id: 'community',
		emoji: '🤝',
		icon: 'handshake',
		title: { bn: 'समितির সেবামূলক কাজ', en: 'Community Service', hi: 'सामुदायिक सेवा' },
		text: {
			bn: 'সেবাগ্রহীতা, স্বেচ্ছাসেবক, বই বিতরণ, অনুদান ও প্রকল্পের অগ্রগতি।',
			en: 'Service recipients, volunteers, book distribution, donations and project progress.',
			hi: 'सेवा प्राप्तकर्ता, स्वयंसेवक, पुस्तक वितरण, दान और परियोजना प्रगति।'
		}
	},
	{
		id: 'gosala',
		emoji: '🐄',
		icon: 'cow',
		title: { bn: 'গোশালা', en: 'Gaushala', hi: 'गौशाला' },
		text: {
			bn: 'গরুর পরিচর্যা, খাদ্য, স্বাস্থ্য নথি, দুধ ও উৎপাদনের হিসাব।',
			en: 'Cow care, feed, health records, milk and production accounts.',
			hi: 'गाय की देखभाल, चारा, स्वास्थ्य रिकॉर्ड, दूध और उत्पादन खाते।'
		}
	},
	{
		id: 'agriculture',
		emoji: '🌿',
		icon: 'leaf',
		title: { bn: 'কৃষি ও ভেষজ বাগান', en: 'Agriculture & Herbal Garden', hi: 'कृषि और हर्बल बगीचा' },
		text: {
			bn: 'চারা, ফসল, বাগানের পরিচর্যা, জৈব সার ও উৎপাদন।',
			en: 'Saplings, crops, garden care, organic manure and production.',
			hi: 'पौधे, फसल, बगीचा देखभाल, जैविक खाद और उत्पादन।'
		}
	},
	{
		id: 'shop',
		emoji: '🛍️',
		icon: 'shopping-bag',
		title: { bn: 'দোকান ও পণ্য বিক্রি', en: 'Shop & Product Sales', hi: 'दुकान और उत्पाद बिक्री' },
		text: {
			bn: 'MANGAL HERBAL ও অন্যান্য পণ্যের স্টক, অর্ডার ও বিক্রি।',
			en: 'MANGAL HERBAL and other product stock, orders and sales.',
			hi: 'MANGAL HERBAL और अन्य उत्पाद स्टॉक, ऑर्डर और बिक्री।'
		}
	},
	{
		id: 'health',
		emoji: '🩺',
		icon: 'stethoscope',
		title: { bn: 'স্বাস্থ্য শিবिर', en: 'Health Camp', hi: 'स्वास्थ्य शिविर' },
		text: {
			bn: 'শিবিরের আয়োজন, অংশগ্রহণকারীর রেজিস্ট্রেশন ও কার্যক্রমের রিপোর্ট।',
			en: 'Camp organization, participant registration and activity reports.',
			hi: 'शिविर आयोजन, प्रतिभागी पंजीकरण और गतिविधि रिपोर्ट।'
		}
	},
	{
		id: 'eye',
		emoji: '👁️',
		icon: 'eye',
		title: { bn: 'চক্ষু পরীক্ষা ও রোগী নথিভুক্তকরণ', en: 'Eye Examination & Patient Records', hi: 'नेत्र परीक्षण और रोगी रिकॉर्ड' },
		text: {
			bn: 'রোগীর আবেদন, টোকেন, চোখ পরীক্ষার অবস্থা, রেফারাল ও ফলো-আপ।',
			en: 'Patient applications, tokens, eye exam status, referrals and follow-up.',
			hi: 'रोगी आवेदन, टोकन, नेत्र परीक्षण स्थिति, रेफरल और फॉलो-अप।'
		}
	}
];

export function getDepartment(id, locale = 'bn') {
	const dept = DEPARTMENTS.find((d) => d.id === id);
	if (!dept) return null;
	return {
		...dept,
		title: dept.title[locale] || dept.title.bn,
		text: dept.text[locale] || dept.text.bn
	};
}