import dayjs from "dayjs";
import * as Yup from "yup";
import isSameOrBefore from "dayjs/plugin/isSameOrBefore";

dayjs.extend(isSameOrBefore);

export const customFormSchema = Yup.object({
  subproducto: Yup.object()
    .nullable()
    .required("El subproducto es obligatorio"),
  gastosOtorgamiento: Yup.number()
    .typeError("Debe ser un número")
    .required("El gasto por otorgamiento es obligatorio")
    .min(0, "Debe ser mayor o igual a 0")
    .max(100, "No puede superar el 100%"),
  rangoFechas: Yup.array()
    .of(
      Yup.mixed()
        .nullable()
        .test("is-date", "Fecha inválida", (value) =>
          value ? dayjs(value as string | number | Date).isValid() : true
        )
    )
    .test(
      "start-before-end",
      "La fecha 'Desde' debe ser anterior o igual a 'Hasta'",
      (value) => {
        if (!Array.isArray(value)) return false;
        const [start, end] = value;
        if (!start || !end) return false;
        return dayjs(start as string | number | Date).isSameOrBefore(
          dayjs(end as string | number | Date)
        );
      }
    )
    .required("El rango de fechas es obligatorio"),
});
