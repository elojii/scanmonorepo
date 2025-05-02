// import { PrivateScanConfig } from "../types/types";
// // import { EmailError, MinError, NumericError, TrimError } from "./ScanErrors";
// // import { EmailResolver, MinLengthResolver, MinValueResolver, NumericResolver, TrimResolver } from "./ScanResolvers";
// import { resolvers, errors } from "@repo/shared";

// const config: PrivateScanConfig = {
//   minLength: {
//     error: {
//       errorMsg: function (minLength: string) {
//         return `Minimum length should be ${minLength}!`;
//       },
//       mainError: function (minLength: string, userErrorMsg?: (minLength: string) => string) {
//         return new errors.MinError(this.errorMsg, minLength, userErrorMsg);
//       },
//     },
//     resolver(errorMsg?: (minLength: string) => string) {
//       return new resolvers.MinLengthResolver(this.error, errorMsg);
//     },
//   },
//   minValue: {
//     error: {
//       errorMsg: function (minValue: string) {
//         return `Number should be larger than ${minValue}!`;
//       },
//       mainError: function (minValue: string, userErrorMsg?: (minValue: string) => string) {
//         return new errors.MinError(this.errorMsg, minValue, userErrorMsg);
//       },
//       secondaryErrors: {
//         numeric: () => {
//           return new errors.NumericError(config.numeric.error.errorMsg);
//         },
//       },
//     },
//     resolver(errorMsg?: (minLength: string) => string) {
//       return new resolvers.MinValueResolver(this.error, errorMsg);
//     },
//   },
//   email: {
//     error: {
//       errorMsg: function () {
//         return `This email type is not correct!`;
//       },
//       mainError: function (userErrorMsg?: () => string) {
//         return new errors.EmailError(this.errorMsg, userErrorMsg);
//       },
//     },
//     resolver(errorMsg?: () => string) {
//       return new resolvers.EmailResolver(this.error, errorMsg);
//     },
//   },
//   trim: {
//     error: {
//       errorMsg: function () {
//         return "Too much white spaces!";
//       },
//       mainError: function (userErrorMsg?: () => string) {
//         return new errors.TrimError(this.errorMsg, userErrorMsg);
//       },
//     },
//     resolver(errorMsg?: () => string) {
//       return new resolvers.TrimResolver(this.error, errorMsg);
//     },
//   },
//   numeric: {
//     error: {
//       errorMsg: function () {
//         return "Only numbers (0–9) are allowed!";
//       },
//       mainError: function (userErrorMsg?: () => string) {
//         return new errors.NumericError(this.errorMsg, userErrorMsg);
//       },
//     },
//     resolver(errorMsg?: () => string) {
//       return new resolvers.NumericResolver(this.error, errorMsg);
//     },
//   },
// };

// export default config;
