import { CONTACT_EMAIL, CONTACT_WHATSAPP, HELP_URL } from '../../config/app';

/**
 * Settings the admin can change for every user without a new app version.
 * Only public values belong here: anyone can read this table. Never add API secrets.
 */
export type RemoteConfig = {
  /** Master switch for every ad in the app. */
  adsEnabled: boolean;
  helpUrl: string;
  contactEmail: string;
  contactWhatsapp: string;
};
export type ConfigKey = keyof RemoteConfig;

/** What the app uses when the server has no value or cannot be reached. */
export const DEFAULT_CONFIG: RemoteConfig = {
  adsEnabled: true,
  helpUrl: HELP_URL,
  contactEmail: CONTACT_EMAIL,
  contactWhatsapp: CONTACT_WHATSAPP,
};

type Field = {
  key: ConfigKey;
  label: string;
  hint: string;
  group: 'Ads' | 'Support';
};

/** Drives the admin screen: add a field here, to the type and to the defaults, and it becomes editable. */
export const CONFIG_FIELDS: readonly Field[] = [
  {
    key: 'adsEnabled',
    label: 'Show ads',
    hint: 'Off removes every ad for all users.',
    group: 'Ads',
  },
  {
    key: 'helpUrl',
    label: 'Help website',
    hint: 'Empty hides the Help row.',
    group: 'Support',
  },
  {
    key: 'contactEmail',
    label: 'Contact email',
    hint: 'Inbox used by Contact us.',
    group: 'Support',
  },
  {
    key: 'contactWhatsapp',
    label: 'WhatsApp number',
    hint: 'Digits only, with country code.',
    group: 'Support',
  },
];

export type ConfigRow = { key: string; value: unknown };

/**
 * Turns server rows into a full config. Unknown keys and values of the wrong type are
 * ignored one by one, so a bad row can never break the app.
 */
export function mergeConfig(
  base: RemoteConfig,
  rows: readonly ConfigRow[],
): RemoteConfig {
  const next: Record<string, unknown> = { ...base };
  for (const row of rows) {
    // A value is accepted only when its type matches the default's type (boolean or string).
    if (
      Object.hasOwn(DEFAULT_CONFIG, row.key) &&
      typeof row.value === typeof DEFAULT_CONFIG[row.key as ConfigKey]
    ) {
      next[row.key] = row.value;
    }
  }
  return next as RemoteConfig;
}

/** Rows to save: only the keys whose value changed. */
export function changedRows(
  before: RemoteConfig,
  after: RemoteConfig,
): ConfigRow[] {
  return CONFIG_FIELDS.filter(f => before[f.key] !== after[f.key]).map(f => ({
    key: f.key,
    value:
      typeof after[f.key] === 'string'
        ? (after[f.key] as string).trim()
        : after[f.key],
  }));
}
