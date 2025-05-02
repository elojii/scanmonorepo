// import { errors, FormError } from "@repo/shared";
// import { FormError } from "../types/types";

// interface ErrorBuilder {
//   setErrorMessage(errorMessage: string): void;
//   setErrorField(errorField: string): void;
// }

// class ScanErrorBuilder implements ErrorBuilder {
//   constructor(private error: errors.ScanError) {}

//   setErrorMessage(errorMessage: string) {
//     this.error.setErrorMessage(errorMessage);
//   }
//   setErrorField(errorField: string) {
//     this.error.setErrorField(errorField);
//   }
// }

// class ScanErrorDirector {
//   private scanErrorBuilder: ErrorBuilder | undefined;

//   setBuilder(scanError: errors.ScanError) {
//     this.scanErrorBuilder = new ScanErrorBuilder(scanError);

//     return this;
//   }

//   structuredError({ errorMessage, errorField }: FormError) {
//     this.scanErrorBuilder?.setErrorMessage(errorMessage);
//     this.scanErrorBuilder?.setErrorField(errorField);
//   }
// }
// export type { ScanErrorDirector };
// export const scanErrorDirector = new ScanErrorDirector();
