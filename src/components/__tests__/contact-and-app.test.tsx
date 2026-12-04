import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import emailjs from "@emailjs/browser";
import { ContactSection } from "@/components/ContactSection";
import App from "@/App";

vi.mock("@emailjs/browser", () => ({
  default: {
    init: vi.fn(),
    sendForm: vi.fn(),
  },
}));

describe("ContactSection EmailJS validation and rate limit", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("rejects empty submission without calling emailjs.sendForm", async () => {
    render(<ContactSection />);

    fireEvent.click(screen.getByRole("button", { name: /Envoyer le message/i }));
    expect(await screen.findByText(/Veuillez remplir tous les champs/i)).toBeInTheDocument();
    expect(emailjs.sendForm).not.toHaveBeenCalled();
  });

  it("rejects invalid email address", async () => {
    render(<ContactSection />);

    fireEvent.change(screen.getByLabelText(/Votre nom/i), { target: { value: "Kouassi" } });
    fireEvent.change(screen.getByLabelText(/Votre email/i), { target: { value: "invalid-email" } });
    fireEvent.change(screen.getByLabelText(/Sujet/i), { target: { value: "Projet" } });
    fireEvent.change(screen.getByLabelText(/Votre message/i), { target: { value: "Bonjour" } });

    fireEvent.click(screen.getByRole("button", { name: /Envoyer le message/i }));
    expect(await screen.findByText(/Adresse email invalide/i)).toBeInTheDocument();
    expect(emailjs.sendForm).not.toHaveBeenCalled();
  });

  it("sends form with EmailJS credentials and blocks rapid resubmission within 30s", async () => {
    vi.mocked(emailjs.sendForm).mockResolvedValue({ status: 200, text: "OK" });
    render(<ContactSection />);

    fireEvent.change(screen.getByLabelText(/Votre nom/i), { target: { value: "Kouassi Amani" } });
    fireEvent.change(screen.getByLabelText(/Votre email/i), { target: { value: "kouassi@example.com" } });
    fireEvent.change(screen.getByLabelText(/Sujet/i), { target: { value: "Site Web" } });
    fireEvent.change(screen.getByLabelText(/Votre message/i), { target: { value: "Besoin d'un devis." } });

    fireEvent.click(screen.getByRole("button", { name: /Envoyer le message/i }));

    await waitFor(() => {
      expect(emailjs.sendForm).toHaveBeenCalledWith(
        "service_5ha6x3n",
        "template_z0ip32b",
        expect.any(HTMLFormElement)
      );
    });
    expect(await screen.findByText(/Message envoyé/i)).toBeInTheDocument();

    fireEvent.change(screen.getByLabelText(/Votre nom/i), { target: { value: "Kouassi Amani" } });
    fireEvent.change(screen.getByLabelText(/Votre email/i), { target: { value: "kouassi@example.com" } });
    fireEvent.change(screen.getByLabelText(/Sujet/i), { target: { value: "Site Web 2" } });
    fireEvent.change(screen.getByLabelText(/Votre message/i), { target: { value: "Encore." } });

    fireEvent.click(screen.getByRole("button", { name: /Envoyer le message/i }));
    expect(await screen.findByText(/Veuillez attendre 30 secondes/i)).toBeInTheDocument();
  });
});

describe("App integration", () => {
  it("renders all primary sections of the portfolio", () => {
    const { container } = render(<App />);
    expect(container.querySelector("#accueil")).toBeInTheDocument();
    expect(container.querySelector("#apropos")).toBeInTheDocument();
    expect(container.querySelector("#competences")).toBeInTheDocument();
    expect(container.querySelector("#experience")).toBeInTheDocument();
    expect(container.querySelector("#badges")).toBeInTheDocument();
    expect(container.querySelector("#projets")).toBeInTheDocument();
    expect(container.querySelector("#portee")).toBeInTheDocument();
    expect(container.querySelector("#contact")).toBeInTheDocument();
  });
});
