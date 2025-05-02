import { ScanError } from "../Errors";

interface Resolver<TArgs extends unknown[]> {
  handle: (...args: TArgs) => ScanError | undefined;
}

type ResolverParamsWithError<T extends unknown[]> = [errorField: string, ...T];

type MinLengthResolverInterface = Resolver<
  ResolverParamsWithError<[minLength: number, inputValue: string]>
>;
type MinValueResolverInterface = Resolver<
  ResolverParamsWithError<[minValue: number, inputValue: string]>
>;
type NumericResolverInterface = Resolver<ResolverParamsWithError<[inputValue: string]>>;
type EmailResolverInterface = Resolver<ResolverParamsWithError<[email: string]>>;
type TrimResolverInterface = Resolver<ResolverParamsWithError<[text: string]>>;

export {
  Resolver,
  ResolverParamsWithError,
  MinLengthResolverInterface,
  MinValueResolverInterface,
  NumericResolverInterface,
  EmailResolverInterface,
  TrimResolverInterface,
};
