import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { Autocomplete } from "@/components";

const options = [
  {
    alianzaCod: 2633262,
    alianzaDesc: "BETA MOTOR ARG SA BETA MOTOR ARGENTINA",
  },
  {
    alianzaCod: 8359445,
    alianzaDesc: "CORVEN MOTORS ARGENTCORVEN MOTORS ARG",
  },
  { alianzaCod: 24959186, alianzaDesc: "FAMSA FAMSA FABRICA ARGENT" },
  {
    alianzaCod: 6114971,
    alianzaDesc: "GILERA MOTORS ARG GILERA MOTORS ARGENT",
  },
];

describe("Autocomplete", () => {
  it("muestra las opciones al hacer click en el input", () => {
    render(
      <Autocomplete
        value={null}
        onChange={() => {}}
        label="Test"
        options={options}
        getOptionLabel={(o) => o.alianzaDesc}
        getOptionValue={(o) => o.alianzaCod}
      />
    );

    const input = screen.getByRole("textbox");
    fireEvent.focus(input);

    options.forEach((option) => {
      expect(screen.getByText(option.alianzaDesc)).toBeInTheDocument();
    });
  });

  it("selecciona una opción al hacer click", () => {
    const handleChange = vi.fn();
    render(
      <Autocomplete
        value={null}
        onChange={handleChange}
        label="Test"
        options={options}
        getOptionLabel={(o) => o.alianzaDesc}
        getOptionValue={(o) => o.alianzaCod}
      />
    );

    const input = screen.getByRole("textbox");
    fireEvent.focus(input);

    const option = screen.getByText("CORVEN MOTORS ARGENTCORVEN MOTORS ARG");
    fireEvent.click(option);

    expect(handleChange).toHaveBeenCalledWith(options[1]);
  });

  it("navega con teclado y selecciona opción con Enter", () => {
    const handleChange = vi.fn();
    render(
      <Autocomplete
        value={null}
        onChange={handleChange}
        label="Test"
        options={options}
        getOptionLabel={(o) => o.alianzaDesc}
        getOptionValue={(o) => o.alianzaCod}
      />
    );

    const input = screen.getByRole("textbox");
    fireEvent.focus(input);

    fireEvent.keyDown(input, { key: "ArrowDown" });
    fireEvent.keyDown(input, { key: "ArrowDown" });

    fireEvent.keyDown(input, { key: "Enter" });

    expect(handleChange).toHaveBeenCalledWith(options[1]);
  });

  it("cierra el dropdown al presionar Escape", () => {
    render(
      <Autocomplete
        value={null}
        onChange={() => {}}
        label="Test"
        options={options}
        getOptionLabel={(o) => o.alianzaDesc}
      />
    );

    const input = screen.getByRole("textbox");
    fireEvent.focus(input);

    expect(screen.getByText(options[0].alianzaDesc)).toBeInTheDocument();

    fireEvent.keyDown(input, { key: "Escape" });

    expect(screen.queryByText(options[0].alianzaDesc)).toBeNull();
  });

  it("filtra opciones según el input", () => {
    render(
      <Autocomplete
        value={null}
        onChange={() => {}}
        label="Test"
        options={options}
        getOptionLabel={(o) => o.alianzaDesc}
      />
    );

    const input = screen.getByRole("textbox");
    fireEvent.change(input, { target: { value: "FAMSA" } });

    expect(screen.getByText("FAMSA FAMSA FABRICA ARGENT")).toBeInTheDocument();
    expect(
      screen.queryByText("BETA MOTOR ARG SA BETA MOTOR ARGENTINA")
    ).toBeNull();
  });

  it("limpia el input al clickear clear", () => {
    const handleChange = vi.fn();
    render(
      <Autocomplete
        value={options[0]}
        onChange={handleChange}
        label="Test"
        options={options}
        getOptionLabel={(o) => o.alianzaDesc}
      />
    );

    const clearButton = screen.getByText("×");
    fireEvent.click(clearButton);

    expect(handleChange).toHaveBeenCalledWith(null);
    expect(screen.getByRole("textbox")).toHaveValue("");
  });

  it("no abre el dropdown cuando está deshabilitado", () => {
    render(
      <Autocomplete
        value={null}
        onChange={() => {}}
        label="Test"
        options={options}
        getOptionLabel={(o) => o.alianzaDesc}
        disabled
      />
    );

    const input = screen.getByRole("textbox");
    fireEvent.focus(input);

    expect(screen.queryByText(options[0].alianzaDesc)).toBeNull();
  });
});
