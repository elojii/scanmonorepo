import { PrivateResolverObject } from "../Types";
import {
  EmailResolverInterface,
  MinLengthResolverInterface,
  MinValueResolverInterface,
  NumericResolverInterface,
  TrimResolverInterface,
} from "../Types/resolverTypes";
import { isNumeric, isTrimmed, isValidEmail } from "../Utils";

export class MinLengthResolver implements MinLengthResolverInterface {
  constructor(
    private error: PrivateResolverObject<"minLength">["error"],
    private userErrorMsg?: (minLength: string) => string
  ) {}

  handle(errorField: string, minLength: number, inputValue: string) {
    if (!inputValue || minLength > inputValue.toString().length) {
      return this.error
        .mainError(minLength.toString(), this.userErrorMsg)
        .handleError(errorField);
    }
  }
}
export class MinValueResolver implements MinValueResolverInterface {
  constructor(
    private error: PrivateResolverObject<"minValue">["error"],
    private userErrorMsg?: (minLength: string) => string
  ) {}

  handle(errorField: string, minValue: number, inputValue: string) {
    if (!isNumeric(inputValue)) {
      return this.error.secondaryErrors?.numeric().handleError(errorField); // TODO: in here this object should exist
    }

    if (
      !inputValue ||
      isNaN(Number(inputValue)) ||
      minValue >= Number(inputValue)
    ) {
      return this.error
        .mainError(minValue.toString(), this.userErrorMsg)
        .handleError(errorField);
    }
  }
}
export class NumericResolver implements NumericResolverInterface {
  constructor(
    private error: PrivateResolverObject<"numeric">["error"],
    private userErrorMsg?: () => string
  ) {}

  handle(errorField: string, inputValue: string) {
    if (!isNumeric(inputValue)) {
      return this.error.mainError(this.userErrorMsg).handleError(errorField);
    }
  }
}
export class EmailResolver implements EmailResolverInterface {
  constructor(
    private error: PrivateResolverObject<"email">["error"],
    private userErrorMsg?: () => string
  ) {}

  handle(errorField: string, text: string) {
    if (!isValidEmail(text))
      return this.error.mainError(this.userErrorMsg).handleError(errorField);
  }
}
export class TrimResolver implements TrimResolverInterface {
  constructor(
    private error: PrivateResolverObject<"email">["error"],
    private userErrorMsg?: () => string
  ) {}

  handle(errorField: string, text: string) {
    if (!isTrimmed(text))
      return this.error.mainError(this.userErrorMsg).handleError(errorField);
  }
}
