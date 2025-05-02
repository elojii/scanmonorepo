import { ScanError, ScanErrorDirector } from '../Errors';
import { ScanObject, scan } from '../ScanCore';
import { ResolverParamsWithError, Resolver } from './resolverTypes';

type Checks = 'minLength' | 'minValue' | 'email' | 'trim' | 'numeric';

type HandleErrorType = { handleError(errorField: string): ScanError };

interface ErrorHandler {
  handleError: (errorField: string) => ScanError;
}

type FormError = {
  errorMessage: string;
  errorField: string;
};

type WithNumericIfMinValue<T extends Checks> = 'minValue' extends T
  ? { numeric: () => ScanError & HandleErrorType }
  : { numeric?: () => ScanError & HandleErrorType };

type PrivateResolverObject<T extends Checks> = {
  error: {
    errorMsg: T extends 'minValue'
      ? (minValue: string) => string
      : T extends 'minLength'
        ? (minLength: string) => string
        : () => string;
    mainError: T extends 'minValue'
      ? (
          minValue: string,
          userErrorMsg?: (minValue: string) => string,
        ) => ScanError & HandleErrorType
      : T extends 'minLength'
        ? (
            minLength: string,
            userErrorMsg?: (minLength: string) => string,
          ) => ScanError & HandleErrorType
        : (userErrorMsg?: () => string) => ScanError & HandleErrorType;
    secondaryErrors?: {
      [key in Checks]?: () => ScanError & HandleErrorType;
    } & WithNumericIfMinValue<T>;
  };
  resolver: T extends 'minValue'
    ? (
        errorMsg?: (minValue: string) => string,
      ) => Resolver<ResolverParamsWithError<[minValue: number, inputValue: string]>>
    : T extends 'minLength'
      ? (
          errorMsg?: (minLength: string) => string,
        ) => Resolver<ResolverParamsWithError<[minLength: number, inputValue: string]>>
      : (errorMsg?: () => string) => Resolver<ResolverParamsWithError<[inputValue: string]>>;
};

type PublicResolverObject<T extends Checks> = {
  error: {
    errorMsg: T extends 'minValue'
      ? (minValue: string) => string
      : T extends 'minLength'
        ? (minLength: string) => string
        : () => string;
  };
};

type PublicScanConfig = {
  [K in Checks]?: PublicResolverObject<K>;
};

type PrivateScanConfig = {
  [K in Checks]: PrivateResolverObject<K>;
};

type ScanType = {
  value?: unknown;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  resolver: Resolver<any>;
};

type ScanFunctionReturnType = typeof scan;
type ScanObjectType = InstanceType<typeof ScanObject>;
type ScanSchema<Schema extends object> = Record<keyof Schema, ReturnType<ScanFunctionReturnType>>;
type ScanErrorType = InstanceType<typeof ScanError>;
type ScanErrorDirectorType = InstanceType<typeof ScanErrorDirector>;

export {
  Checks,
  FormError,
  HandleErrorType,
  ErrorHandler,
  WithNumericIfMinValue,
  PrivateResolverObject,
  PublicResolverObject,
  PublicScanConfig,
  PrivateScanConfig,
  ScanFunctionReturnType,
  ScanType,
  ScanObjectType,
  ScanSchema,
  ScanErrorType,
  ScanErrorDirectorType,
};
