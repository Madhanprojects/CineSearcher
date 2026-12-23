import * as yup from "yup";

export const CHECKOUT_FORM_VALIDATION_SCHEMA = yup.object().shape({
  year: yup
    .number()
    .transform((value, originalValue) =>
      String(originalValue).trim() === "" ? null : value
    )
    .nullable()
    .typeError("Enter a valid number")
    .integer("Enter a Valid Integer")
    .min(1880, "Entered year should be greater than 1880")
    .max(2026, "Entered year should be less than 2026"),
});
export const Default_search_para = "batman";
export const INITIAL_PAGE = 1;
