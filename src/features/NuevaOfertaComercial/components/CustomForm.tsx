import { useEffect, useState } from "react";

import { Form, Formik } from "formik";
import { Paper } from "@mui/material";
import { customFormSchema } from "../schema/validationSchema";
import { Autocomplete, DatePicker, Input } from "@/components";
import { ENDPOINTS } from "@/constants/endpoints";
import type { Dayjs } from "dayjs";
import type { SubProducto } from "@/interfaces/sub-producto.interface";
import type { Alianza } from "@/interfaces/alianza.interface";

const initialValues = {
  subproducto: null,
  gastosOtorgamiento: "",
  alianza: null,
  nombreYapellido: "",
  rangoFechas: [null, null] as [Dayjs | null, Dayjs | null],
};

const CustomForm = () => {
  const [subproductos, setSubproductos] = useState<SubProducto[]>([]);
  const [alianzas, setAlianzas] = useState<Alianza[]>([]);

  useEffect(() => {
    fetch(ENDPOINTS.subproducto)
      .then((res) => res.json())
      .then((data) => {
        if (data.success) {
          setSubproductos(data.lista);
        }
      })
      .catch(console.error);

    fetch(ENDPOINTS.alianza)
      .then((res) => res.json())
      .then((data) => {
        if (data.success) {
          setAlianzas(data.lista);
        }
      })
      .catch(console.error);
  }, []);

  const handleSubmit = (values: typeof initialValues) => {
    console.log("Enviado:", values);
  };

  return (
    <Paper
      sx={{
        bgcolor: "background.default",
        p: 2,
        mt: 3,
        borderRadius: 3,
      }}
      elevation={0}
    >
      <Formik
        initialValues={initialValues}
        validationSchema={customFormSchema}
        validateOnChange
        validateOnBlur
        onSubmit={handleSubmit}
      >
        {({
          values,
          setFieldValue,
          // setFieldTouched,
          // errors,
          // touched,
          // isSubmitting,
        }) => (
          <Form>
            <Autocomplete<SubProducto>
              value={values.subproducto}
              onChange={(value) => setFieldValue("subproducto", value)}
              options={subproductos}
              label="Subproducto"
              getOptionLabel={(o) => o.subProdDesc}
              getOptionValue={(o) => o.subProdCod}
              // touched={true}
              // error="Este campo es obligatorio"
            />

            <Autocomplete<Alianza>
              value={values.alianza}
              onChange={(value) => setFieldValue("alianza", value)}
              options={alianzas}
              label="Alianza"
              getOptionLabel={(o) => o.alianzaDesc}
              getOptionValue={(o) => o.alianzaCod}
              // touched={true}
              // error="Este campo es obligatorio"
            />

            <Input
              type="number"
              label="Gastos por Otorgamiento (%)"
              value={values.gastosOtorgamiento}
              onChange={(value) => setFieldValue("gastosOtorgamiento", value)}
            />

            <Input
              type="text"
              label="Nombre Y Apellido"
              value={values.nombreYapellido}
              onChange={(value) => setFieldValue("nombreYapellido", value)}
            />

            <DatePicker
              value={values.rangoFechas}
              onChange={(range) => setFieldValue("rangoFechas", range)}
              label="Rango de fechas"
              // touched={touched}
              // error={error}
            />
          </Form>
        )}
      </Formik>
    </Paper>
  );
};

export default CustomForm;
