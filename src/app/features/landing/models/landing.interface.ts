import { IconName } from '../../../shared/components/svg-icon/svg-icon.component';

/** Capability card. All text fields are translation keys. */
export interface Capability {
  id: string;
  icon: IconName;
  titleKey: string;
  descriptionKey: string;
  tagKeys: readonly string[];
}

/** One stage of the "How PLANORA works" timeline. */
export interface ProcessStep {
  id: string;
  titleKey: string;
  descriptionKey: string;
}

/** Hero highlight pill. */
export interface HeroPillar {
  icon: IconName;
  labelKey: string;
}

/** Contact information row (values are placeholders from Figma until real details are provided). */
export interface ContactInfoItem {
  icon: IconName;
  labelKey: string;
  /** Literal value or a translation key (see `translatable`). */
  value: string;
  translatable: boolean;
}
