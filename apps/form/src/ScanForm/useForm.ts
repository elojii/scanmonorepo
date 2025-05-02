import { useCallback, useEffect, useRef, useState } from "react";

import { Context } from "./FormStrategy";
import { defaultInputAttributes } from "../constants";
import { InputAttributes, ScanErrorObjectType } from "../types/types";

type Args<Schema extends object> = {
  defaultSchema?: Partial<Schema>;
  resolver: <T extends Schema>(values: T) => ScanErrorObjectType<Schema>;
  onError?: (errors?: ScanErrorObjectType<Schema>) => void;
  onSuccess?: (data?: Schema) => void;
};

export const useForm = <Schema extends object>({ defaultSchema, resolver, onError, onSuccess }: Args<Schema>) => {
  const [errors, setErrors] = useState<ScanErrorObjectType<Schema>>();
  const [isLoading, setIsLoading] = useState<boolean>(false);

  const state = useRef<Partial<Record<keyof Schema, HTMLInputElement>>>({});

  const handleSetFormErrors = useCallback((errors: ScanErrorObjectType<Schema>) => {
    setErrors(errors);
  }, []);
  const handleSetFormLoading = useCallback((loading: boolean) => {
    setIsLoading(loading);
  }, []);

  const register = (name: keyof Schema, options: InputAttributes = defaultInputAttributes) => {
    return {
      id: name,
      name,
      ...(defaultSchema &&
        defaultSchema[name] && {
          defaultValue: defaultSchema[name],
        }),
      ...(options && options),
      ref: (node: HTMLInputElement): void => {
        state.current[name] = node;
      },
    };
  };

  function handleSubmit(submit: (data: Schema) => void | Promise<void>) {
    return new Context().adaptedSubmit<Schema>({
      handleSetFormErrors,
      handleSetFormLoading,
      submit,
      resolver,
      onError,
      onSuccess,
    });
  }

  const useManipulate = (name: keyof Schema) => {
    const [currentState, setCurrentState] = useState({
      value: defaultSchema?.[name] ?? "",
    });

    useEffect(() => {
      const input = state.current[name];
      if (!input) return;

      const setCurrentInputValue = () => {
        setCurrentState((prev) => ({ ...prev, value: input.value }));
      };

      input.addEventListener("input", setCurrentInputValue);

      return () => {
        input.removeEventListener("input", setCurrentInputValue);
      };
    }, [name]);

    const toFocus = () => {
      state.current[name]?.focus();
    };

    const toBlur = () => {
      state.current[name]?.blur();
    };

    return { ...currentState, toFocus, toBlur };
  };

  return { register, handleSubmit, errors, isLoading, useManipulate };
};
