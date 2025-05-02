import { ErrorHandler, FormError } from "../Types";

export interface ErrorBuilder {
  setErrorMessage(errorMessage: string): void;
  setErrorField(errorField: string): void;
}

export class ScanErrorBuilder implements ErrorBuilder {
  constructor(private error: ScanError) {}

  setErrorMessage(errorMessage: string) {
    this.error.setErrorMessage(errorMessage);
  }
  setErrorField(errorField: string) {
    this.error.setErrorField(errorField);
  }
}

export class ScanErrorDirector {
  private scanErrorBuilder: ErrorBuilder | undefined;

  setBuilder(scanError: ScanError) {
    this.scanErrorBuilder = new ScanErrorBuilder(scanError);

    return this;
  }

  structuredError({ errorMessage, errorField }: FormError) {
    this.scanErrorBuilder?.setErrorMessage(errorMessage);
    this.scanErrorBuilder?.setErrorField(errorField);
  }
}

export const scanErrorDirector = new ScanErrorDirector()

export class ScanError {
  public _errorMessage: string =
    "default error message (change me with setErrorMessage)";
  public _errorField: string =
    "default error field (change me with setErrorField)";

  public setErrorMessage(errorMessage: string) {
    this._errorMessage = errorMessage;
  }

  public setErrorField(errorField: string) {
    this._errorField = errorField;
  }
}

export class MinError extends ScanError implements ErrorHandler {
  private msg: (minLength: string) => string;
  constructor(
    private errorMsg: (minLength: string) => string,
    private minLength: string,
    private userErrorMsg?: (minLength: string) => string
  ) {
    super();
    this.msg = this.userErrorMsg || this.errorMsg;
  }

  handleError(errorField: string): ScanError {
    scanErrorDirector.setBuilder(this).structuredError({
      errorField,
      errorMessage: this.msg(this.minLength),
    });

    return this;
  }
}

export class EmailError extends ScanError implements ErrorHandler {
  private msg: () => string;
  constructor(
    private errorMsg: () => string,
    private userErrorMsg?: () => string
  ) {
    super();
    this.msg = this.userErrorMsg || this.errorMsg;
  }

  handleError(errorField: string): ScanError {
    scanErrorDirector.setBuilder(this).structuredError({
      errorField,
      errorMessage: this.msg(),
    });

    return this;
  }
}

export class GenericError extends ScanError implements ErrorHandler {
  private msg: () => string;
  constructor(
    private errorMsg: () => string,
    private userErrorMsg?: () => string
  ) {
    super();
    this.msg = this.userErrorMsg || this.errorMsg;
  }

  handleError(errorField: string): ScanError {
    scanErrorDirector.setBuilder(this).structuredError({
      errorField,
      errorMessage: this.msg(),
    });

    return this;
  }
}

export class NumericError extends ScanError implements ErrorHandler {
  private msg: () => string;
  constructor(
    private errorMsg: () => string,
    private userErrorMsg?: () => string
  ) {
    super();
    this.msg = this.userErrorMsg || this.errorMsg;
  }

  public setErrorMessage(errorMessage: string): void {
    this._errorMessage = errorMessage;
  }

  handleError(errorField: string): ScanError {
    scanErrorDirector.setBuilder(this).structuredError({
      errorField,
      errorMessage: this.msg(),
    });

    return this;
  }
}

export class TrimError extends ScanError implements ErrorHandler {
  private msg: () => string;
  constructor(
    private errorMsg: () => string,
    private userErrorMsg?: () => string
  ) {
    super();
    this.msg = this.userErrorMsg || this.errorMsg;
  }

  handleError(errorField: string): ScanError {
    scanErrorDirector.setBuilder(this).structuredError({
      errorField,
      errorMessage: this.msg(),
    });

    return this;
  }
}
