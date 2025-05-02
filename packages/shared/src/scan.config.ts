import { PrivateScanConfig } from "./Types";
import { EmailError, MinError, NumericError, TrimError } from "./Errors";
import { EmailResolver, MinLengthResolver, MinValueResolver, NumericResolver, TrimResolver } from "./Resolvers";

const config: PrivateScanConfig = {
    minLength: {
      error: {
        errorMsg: function (minLength: string) {
          return `Minimum length should be ${minLength}!`;
        },
        mainError: function (minLength: string, userErrorMsg?: (minLength: string) => string) {
          return new MinError(this.errorMsg, minLength, userErrorMsg);
        },
      },
      resolver(errorMsg?: (minLength: string) => string) {
        return new MinLengthResolver(this.error, errorMsg);
      },
    },
    minValue: {
      error: {
        errorMsg: function (minValue: string) {
          return `Number should be larger than ${minValue}!`;
        },
        mainError: function (minValue: string, userErrorMsg?: (minValue: string) => string) {
          return new MinError(this.errorMsg, minValue, userErrorMsg);
        },
        secondaryErrors: {
          numeric: () => {
            return new NumericError(config.numeric.error.errorMsg);
          },
        },
      },
      resolver(errorMsg?: (minLength: string) => string) {
        return new MinValueResolver(this.error, errorMsg);
      },
    },
    email: {
      error: {
        errorMsg: function () {
          return `This email type is not correct!`;
        },
        mainError: function (userErrorMsg?: () => string) {
          return new EmailError(this.errorMsg, userErrorMsg);
        },
      },
      resolver(errorMsg?: () => string) {
        return new EmailResolver(this.error, errorMsg);
      },
    },
    trim: {
      error: {
        errorMsg: function () {
          return "Too much white spaces!";
        },
        mainError: function (userErrorMsg?: () => string) {
          return new TrimError(this.errorMsg, userErrorMsg);
        },
      },
      resolver(errorMsg?: () => string) {
        return new TrimResolver(this.error, errorMsg);
      },
    },
    numeric: {
      error: {
        errorMsg: function () {
          return "Only numbers (0–9) are allowed!";
        },
        mainError: function (userErrorMsg?: () => string) {
          return new NumericError(this.errorMsg, userErrorMsg);
        },
      },
      resolver(errorMsg?: () => string) {
        return new NumericResolver(this.error, errorMsg);
      },
    },
  };
  
  export default config;