import { Capability, ContactInfoItem, HeroPillar, ProcessStep } from '../models/landing.interface';
import { InquiryType } from '../models/contact-request.interface';

/** Static landing content (structure + icon mapping). Copy lives in core/i18n. */

export const HERO_PILLARS: readonly HeroPillar[] = [
  { icon: 'hero-scope', labelKey: 'hero.pillars.scope' },
  { icon: 'hero-analytics', labelKey: 'hero.pillars.analytics' },
  { icon: 'hero-audit', labelKey: 'hero.pillars.audit' },
];

const capability = (id: string, icon: Capability['icon']): Capability => ({
  id,
  icon,
  titleKey: `capabilities.${id}.title`,
  descriptionKey: `capabilities.${id}.description`,
  tagKeys: [`capabilities.${id}.tag1`, `capabilities.${id}.tag2`],
});

export const CAPABILITIES: readonly Capability[] = [
  capability('data', 'cap-data'),
  capability('scope', 'cap-scope'),
  capability('document', 'cap-document'),
  capability('analytics', 'cap-analytics'),
  capability('reduction', 'cap-reduction'),
  capability('reporting', 'cap-reporting'),
];

export const PROCESS_STEPS: readonly ProcessStep[] = [
  'organize',
  'collect',
  'review',
  'calculate',
  'analyze',
  'report',
].map((id) => ({ id, titleKey: `process.${id}.title`, descriptionKey: `process.${id}.description` }));

/** PLACEHOLDER contact details copied from Figma — replace with the real ones. */
export const CONTACT_INFO: readonly ContactInfoItem[] = [
  { icon: 'contact-email', labelKey: 'contact.emailLabel', value: '[contact@planora-platform.example]', translatable: false },
  { icon: 'contact-phone', labelKey: 'contact.phoneLabel', value: '[+20 (0) 000 000 000]', translatable: false },
  { icon: 'contact-office', labelKey: 'contact.officeLabel', value: 'contact.officeValue', translatable: true },
];

export const INQUIRY_TYPES: readonly InquiryType[] = ['demo', 'general', 'partnership', 'support', 'consultant'];
