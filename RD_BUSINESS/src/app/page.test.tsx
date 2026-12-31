import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import Home from "./page";

afterEach(cleanup);

function open() {
  render(<Home />);
  fireEvent.click(screen.getByRole("button", { name: "Découvrir la gamme Parfums" }));
}

describe("Page des produits", () => {
  it("affiche 3 produits", () => {
    open();
    expect(screen.getAllByRole("article")).toHaveLength(3);
  });

  it("donne une image décrite à chaque produit", () => {
    open();
    expect(screen.getByRole("img", { name: "Nuit Royale" })).toBeDefined();
  });

  it("ajoute un produit au panier", () => {
    open();
    fireEvent.click(screen.getByRole("button", { name: "Ajouter Nuit Royale au panier" }));
    expect(screen.getByRole("link", { name: /Panier \(1\)/ })).toBeDefined();
  });

  it("garde un produit pour plus tard", () => {
    open();
    fireEvent.click(screen.getByRole("button", { name: "Garder Nuit Royale pour plus tard" }));
    expect(screen.getByRole("link", { name: "♡ 1" })).toBeDefined();
  });

  it("simule un paiement Wave", () => {
    open();
    fireEvent.click(screen.getByRole("button", { name: "Ajouter Nuit Royale au panier" }));
    fireEvent.click(screen.getByRole("button", { name: "Payer" }));
    fireEvent.change(screen.getByRole("textbox"), { target: { value: "770000000" } });
    fireEvent.click(screen.getByRole("button", { name: "Payer avec Wave" }));
    expect(screen.getByRole("heading", { name: /réussi/ })).toBeDefined();
  });
});
