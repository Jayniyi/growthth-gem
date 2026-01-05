import { Card, CardContent } from "@/components/ui/card";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";

export const Privacy = () => {
  return (
    <section className="min-h-screen py-20 bg-gradient-to-b from-white to-muted/50">
      <div className="container mx-auto px-4 max-w-4xl">
        <h1 className="text-4xl font-bold mb-8 text-center">
          Privacy Policy
        </h1>
        <Card className="shadow-md">
          <CardContent className="prose lg:prose-lg max-w-none p-8">
            <p className="text-muted-foreground">
              Effective Date: January 1, 2025
            </p>

            <h2>1. Introduction</h2>
            <p>
              At <strong>GrowthSuite</strong>, we value your privacy and are
              committed to protecting your personal information. This Privacy
              Policy explains how we collect, use, and safeguard your data when
              you use our platform and services.
            </p>

            <h2>2. Information We Collect</h2>
            <ul>
              <li>
                <strong>Account Information:</strong> such as your name, email
                address, and business details.
              </li>
              <li>
                <strong>Usage Data:</strong> information on how you interact
                with our platform (pages visited, tools used).
              </li>
              <li>
                <strong>Cookies:</strong> to improve your browsing experience
                and analyze traffic.
              </li>
            </ul>

            <h2>3. How We Use Your Information</h2>
            <p>We may use your data to:</p>
            <ul>
              <li>Provide and improve our services</li>
              <li>Personalize your dashboard and analytics</li>
              <li>Send important updates, newsletters, or offers</li>
              <li>Maintain security and prevent fraud</li>
            </ul>

            <h2>4. Data Sharing</h2>
            <p>
              We do not sell your personal data. We may share limited
              information with trusted third-party providers (e.g., analytics,
              email delivery, payment processors) who help us operate our
              services.
            </p>

            <h2>5. Data Security</h2>
            <p>
              We use encryption, secure servers, and access controls to protect
              your data. However, no system is 100% secure, and we cannot
              guarantee absolute security.
            </p>

            <h2>6. Your Rights</h2>
            <p>You may have the right to:</p>
            <ul>
              <li>Access, update, or delete your personal data</li>
              <li>Opt out of marketing emails at any time</li>
              <li>Request a copy of the information we hold about you</li>
            </ul>

            <h2>7. Children’s Privacy</h2>
            <p>
              Our services are not intended for individuals under the age of 13.
              We do not knowingly collect data from children.
            </p>

            <h2>8. Changes to This Policy</h2>
            <p>
              We may update this Privacy Policy from time to time. If we make
              significant changes, we will notify you via email or platform
              notice.
            </p>

            <h2>9. Contact Us</h2>
            <p>
              If you have any questions about this Privacy Policy, please
              contact us at:{" "}
              <a
                href="mailto:support@growthsuite.com"
                className="text-primary underline"
              >
                support@growthsuite.com
              </a>
            </p>
          </CardContent>
        </Card>
        <div className="pt-8">
          <Link to="/">
            <Button variant="outline" className="flex items-center gap-2">
              <ArrowLeft className="w-4 h-4" />
              Back to Home
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
};
