// type FormError = {
//   errorMessage: string;
//   errorField: string;
// };

type ScanErrorObjectType<Schema extends object> = Record<keyof Schema, string[]>;

type InputAttributes = {
  required?: boolean;
  checked?: boolean;
  disabled?: boolean;
  value?: string;
  type?: string;
  step?: string;
  placeholder?: string;
  pattern?: string;
  readOnly?: boolean;
  autoComplete?: "on" | "off";
};

// type Checks = "minLength" | "minValue" | "email" | "trim" | "numeric";

// type HandleErrorType = { handleError(errorField: string): ScanError };

// type WithNumericIfMinValue<T extends Checks> = "minValue" extends T
//   ? { numeric: () => ScanError & HandleErrorType }
//   : { numeric?: () => ScanError & HandleErrorType };

// type PrivateResolverObject<T extends Checks> = {
//   error: {
//     errorMsg: T extends "minValue"
//       ? (minValue: string) => string
//       : T extends "minLength"
//         ? (minLength: string) => string
//         : () => string;
//     mainError: T extends "minValue"
//       ? (minValue: string, userErrorMsg?: (minValue: string) => string) => ScanError & HandleErrorType
//       : T extends "minLength"
//         ? (minLength: string, userErrorMsg?: (minLength: string) => string) => ScanError & HandleErrorType
//         : (userErrorMsg?: () => string) => ScanError & HandleErrorType;
//     secondaryErrors?: {
//       [key in Checks]?: () => ScanError & HandleErrorType;
//     } & WithNumericIfMinValue<T>;
//   };
//   resolver: T extends "minValue"
//     ? (errorMsg?: (minValue: string) => string) => Resolver<Form<[minValue: number, inputValue: string]>>
//     : T extends "minLength"
//       ? (errorMsg?: (minLength: string) => string) => Resolver<Form<[minLength: number, inputValue: string]>>
//       : (errorMsg?: () => string) => Resolver<Form<[inputValue: string]>>;
// };

// type PublicResolverObject<T extends Checks> = {
//   error: {
//     errorMsg: T extends "minValue"
//       ? (minValue: string) => string
//       : T extends "minLength"
//         ? (minLength: string) => string
//         : () => string;
//   };
// };

// type PrivateScanConfig = {
//   [K in Checks]: PrivateResolverObject<K>;
// };

// type PublicScanConfig = {
//   [K in Checks]?: PublicResolverObject<K>;
// };

// type ScanSchema<Schema extends object> = Record<keyof Schema, ReturnType<typeof scan>>;

export { InputAttributes, ScanErrorObjectType };
