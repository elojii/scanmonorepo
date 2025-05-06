// import { Resolver } from "../types/resolversTypes";
// import scan_config from "./scanconfig";
// import { ScanError } from "./ScanErrors";
import { ScanObjectType, ScanErrorType, utils } from "@repo/shared";

// import { PrivateScanConfig, PublicScanConfig } from "../types/types";
// import { formattedErrors, mergePrivateAndUserConfigs } from "./ScanUtils";

// type ScanType = {
//   value?: unknown;
//   // eslint-disable-next-line @typescript-eslint/no-explicit-any
//   resolver: Resolver<any>;
// };

// class ScanObject {
//   private _scanConfig: PrivateScanConfig;
//   constructor(
//     public _scanStore: ScanStore,
//     private config?: Partial<PublicScanConfig>,
//   ) {
//     this._scanConfig = mergePrivateAndUserConfigs(scan_config, this.config);
//   }

//   minValue(minValue: number, errorMsg?: (minValue: string) => string) {
//     this._scanStore.addScan({
//       value: minValue,
//       resolver: this._scanConfig.minValue.resolver(errorMsg),
//     });

//     return this;
//   }

//   minLength(minLength: number, errorMsg?: (minLength: string) => string) {
//     this._scanStore.addScan({
//       value: minLength,
//       resolver: this._scanConfig.minLength.resolver(errorMsg),
//     });

//     return this;
//   }

//   numeric(errorMsg?: () => string) {
//     this._scanStore.addScan({
//       resolver: this._scanConfig.numeric.resolver(errorMsg),
//     });

//     return this;
//   }

//   email(errorMsg?: () => string) {
//     this._scanStore.addScan({
//       resolver: this._scanConfig.email.resolver(errorMsg),
//     });

//     return this;
//   }

//   trim(errorMsg?: () => string) {
//     this._scanStore.addScan({
//       resolver: this._scanConfig.trim.resolver(errorMsg),
//     });
//   }
// }

// class ScanStore {
//   public readonly scans: ScanType[] = [];

//   addScan(check: ScanType) {
//     this.scans.push(check);
//   }
// }

// export const scan = (config?: Partial<PublicScanConfig>) => new ScanObject(new ScanStore(), config);

export function ScanResolver<InputValues extends Record<string, string>>(
  schema: Record<keyof InputValues, ScanObjectType>,
): (inputValues: InputValues) => Record<keyof InputValues, string[]> {
  return (inputValues: InputValues) => {
    if (Object.keys(inputValues).length === 0) return {} as Record<keyof InputValues, string[]>;

    const errors: ScanErrorType[] = [];
    for (const field in schema) {
      for (const scan of schema[field]._scanStore.scans) {
        const result = scan.resolver.handle.apply(scan.resolver, [
          field,
          ...utils.normalizeArgs(scan.value, inputValues[field as keyof InputValues]),
        ]);

        if (result) errors.push(result);
      }
    }

    return utils.formattedErrors<keyof InputValues>(errors);
  };
}

// function normalizeArgs<T>(...args: unknown[]): T[] {
//   return args.filter(Boolean) as T[];
// }
