import { render, screen } from "@testing-library/preact";
import { describe, expect, it } from "vitest";
import { MarketingInfo } from "../components/MarketingInfo.tsx";
import { I18nProvider } from "../i18n/index.tsx";

describe("MarketingInfo", () => {
  it("renders a localized GitHub link in the footer", () => {
    render(
      <I18nProvider>
        <MarketingInfo variant="footer" />
      </I18nProvider>,
    );

    const githubLink = screen.getByText("Code on GitHub");
    expect(githubLink).toHaveAttribute(
      "href",
      "https://github.com/simonneutert/neetings",
    );
    expect(githubLink).toHaveAttribute("target", "_blank");
    expect(githubLink).toHaveAttribute("rel", "noopener noreferrer");
  });

  it("does not render the GitHub footer link in the hero variant", () => {
    render(
      <I18nProvider>
        <MarketingInfo variant="hero" />
      </I18nProvider>,
    );

    expect(screen.queryByText("Code on GitHub")).not.toBeInTheDocument();
  });
});
