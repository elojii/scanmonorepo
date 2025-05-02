// import { ScanError } from "../ScanValidation/ScanErrors";

// interface Resolver<TArgs extends unknown[]> {
//   handle: (...args: TArgs) => ScanError | undefined;
// }

// type Form<T extends unknown[]> = [errorField: string, ...T];

// type MinLengthResolverInterface = Resolver<Form<[minLength: number, inputValue: string]>>;

// type MinValueResolverInterface = Resolver<Form<[minValue: number, inputValue: string]>>;

// type NumericResolverInterface = Resolver<Form<[inputValue: string]>>;

// type StringResolverInterface = Resolver<Form<[string: string]>>;

// type EmailResolverInterface = Resolver<Form<[email: string]>>;

// type TrimResolverInterface = Resolver<Form<[text: string]>>;

// export {
//   type Resolver,
//   type MinLengthResolverInterface,
//   type MinValueResolverInterface,
//   type NumericResolverInterface,
//   type StringResolverInterface,
//   type EmailResolverInterface,
//   type TrimResolverInterface,
//   type Form,
// };
