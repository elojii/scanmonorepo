import { Checks, PrivateScanConfig, PublicScanConfig, ScanErrorType } from '../Types';

export const isValidEmail = (text: string): boolean =>
  /^[\p{L}\p{N}.!#$%&'*+/=?^_`{|}~-]+@[\p{L}\p{N}-]+(?:\.[\p{L}\p{N}-]{2,})+$/u.test(text);
export const isNumeric = (value: unknown): boolean => {
  return typeof value === 'number' || (typeof value === 'string' && !isNaN(Number(value)));
};
export const isTrimmed = (text: string): boolean => {
  return text === text.trim();
};

export const mergePrivateAndUserConfigs = (
  privateConfig: PrivateScanConfig,
  userConfig?: Partial<PublicScanConfig>,
) => {
  if (!userConfig) return privateConfig;

  const mergedConfig: PrivateScanConfig = { ...privateConfig };

  for (const key in privateConfig) {
    const configField = key as Checks;

    const base = { ...privateConfig[configField] };

    const userField = userConfig[configField]; // if it exists in the private field, doesn't mean it exists in the user config

    if (userField) {
      if (userField.error.errorMsg) base.error.errorMsg = userField.error.errorMsg;

      // @ts-expect-error: key may not exist in mergedConfig but is added dynamically
      mergedConfig[key] = base;
    }
  }

  return mergedConfig;
};

export const formattedErrors = <Keys extends string | number | symbol>(
  errors: ScanErrorType[],
): Record<Keys, string[]> => {
  return errors.reduce<Record<Keys, string[]>>(
    (acc, { _errorField, _errorMessage }) => {
      const field = _errorField as Keys;
      if (!acc[field]) {
        acc[field] = [];
      }
      acc[field].push(_errorMessage);

      return acc;
    },
    {} as Record<Keys, string[]>,
  );
};

export function normalizeArgs<T>(...args: unknown[]): T[] {
  return args.filter(Boolean) as T[];
}
