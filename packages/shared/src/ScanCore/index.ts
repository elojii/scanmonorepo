import { PrivateScanConfig, PublicScanConfig, ScanType } from '../Types';
import { mergePrivateAndUserConfigs } from '../Utils';
import scan_config from '../scan.config';

export class ScanObject {
  #scanConfig: PrivateScanConfig;
  constructor(
    public _scanStore: ScanStore,
    public config?: Partial<PublicScanConfig>,
  ) {
    this.#scanConfig = mergePrivateAndUserConfigs(scan_config, this.config);
  }

  minValue(minValue: number, errorMsg?: (minValue: string) => string) {
    this._scanStore.addScan({
      value: minValue,
      resolver: this.#scanConfig.minValue.resolver(errorMsg),
    });

    return this;
  }

  minLength(minLength: number, errorMsg?: (minLength: string) => string) {
    this._scanStore.addScan({
      value: minLength,
      resolver: this.#scanConfig.minLength.resolver(errorMsg),
    });

    return this;
  }

  numeric(errorMsg?: () => string) {
    this._scanStore.addScan({
      resolver: this.#scanConfig.numeric.resolver(errorMsg),
    });

    return this;
  }

  email(errorMsg?: () => string) {
    this._scanStore.addScan({
      resolver: this.#scanConfig.email.resolver(errorMsg),
    });

    return this;
  }

  trim(errorMsg?: () => string) {
    this._scanStore.addScan({
      resolver: this.#scanConfig.trim.resolver(errorMsg),
    });
  }
}

export class ScanStore {
  public readonly scans: ScanType[] = [];

  addScan(check: ScanType) {
    this.scans.push(check);
  }
}

export const scan = (config?: Partial<PublicScanConfig>) => new ScanObject(new ScanStore(), config);
