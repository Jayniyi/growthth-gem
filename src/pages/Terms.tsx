import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";

export default function Terms() {
  return (
    <div className="min-h-screen bg-background text-foreground flex items-center justify-center px-4 py-10">
      <Card className="w-full max-w-4xl shadow-lg border border-border">
        <CardHeader>
          <CardTitle className="text-3xl font-bold text-primary">
            Terms & Conditions
          </CardTitle>
          <p className="text-sm text-muted-foreground">
            Effective Date: September 4, 2025
          </p>
        </CardHeader>
        <CardContent className="space-y-6 text-sm leading-relaxed">
          <section>
            <p>
              Welcome to <strong>GrowSuite</strong>! These Terms and Conditions
              (“Terms”) govern your use of our platform, services, and tools. By
              signing up, accessing, or using our services, you agree to these
              Terms. If you do not agree, please stop using the platform.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold mt-6">1. Services Provided</h2>
            <p>
              GrowSuite helps small and medium-sized businesses build and manage
              their online presence. Our services include but are not limited
              to:
            </p>
            <ul className="list-disc list-inside mt-2 space-y-1">
              <li>Website creation and hosting</li>
              <li>SEO (Search Engine Optimization) tools</li>
              <li>Business branding (flyers, graphics, marketing materials)</li>
              <li>Advertising campaigns on Google, Meta, YouTube, and more</li>
              <li>Business mapping and digital presence setup</li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-semibold mt-6">2. Eligibility</h2>
            <p>
              To use our services, you must be at least 18 years old or legally
              authorized to act on behalf of a registered business. You must
              also provide accurate and complete business and personal details
              when creating an account.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold mt-6">3. Account Registration</h2>
            <p>
              You are required to provide your name, business name, email, and
              phone number. You are responsible for keeping your login details
              safe and notifying us immediately if you notice unauthorized
              access.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold mt-6">
              4. Payments & Subscriptions
            </h2>
            <p>
              Some services are free, while others require a paid subscription.
              Prices will be displayed within the platform and may change
              occasionally. Payments are non-refundable unless required by law.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold mt-6">5. Business Data & Content</h2>
            <p>
              You retain ownership of any content or business data you upload to
              GrowSuite. By uploading, you grant us permission to use your
              content solely to deliver our services. You are responsible for
              ensuring that your content does not violate any laws or third-party
              rights.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold mt-6">6. Prohibited Uses</h2>
            <ul className="list-disc list-inside mt-2 space-y-1">
              <li>Using GrowSuite for fraudulent, harmful, or unlawful purposes</li>
              <li>Uploading harmful content such as malware or offensive material</li>
              <li>Impersonating another person or business</li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-semibold mt-6">7. Intellectual Property</h2>
            <p>
              All software, tools, branding, and designs provided by GrowSuite
              remain our property. You may not copy, resell, or modify them
              without prior written consent.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold mt-6">8. Limitation of Liability</h2>
            <p>
              We provide our services “as is” and make no guarantees of
              uninterrupted access or specific results. We are not liable for
              any business losses, missed opportunities, or third-party service
              failures.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold mt-6">9. Termination</h2>
            <p>
              We may suspend or terminate your account if you violate these
              Terms. You may request account deletion at any time by contacting
              us.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold mt-6">10. Governing Law</h2>
            <p>
              These Terms are governed by the laws of <strong>Nigeria</strong>.
              Any disputes will be resolved under Nigerian jurisdiction.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold mt-6">11. Changes to Terms</h2>
            <p>
              We may update these Terms from time to time. If we do, we will
              update the “Effective Date” above. Continued use of the platform
              means you accept the updated Terms.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold mt-6">12. Contact Us</h2>
            <p>
              For questions, concerns, or support, reach out to us:
              <br />
              📧 Email:{" "}
              <a
                href="mailto:obasanjoseph9@gmail.com"
                className="text-primary underline"
              >
                obasanjoseph9@gmail.com
              </a>
              <br />
              📞 Phone:{" "}
              <a href="tel:0707988893" className="text-primary underline">
                0707988893
              </a>
            </p>
          </section>

          <div className="pt-8">
            <Link to="/">
              <Button variant="outline" className="flex items-center gap-2">
                <ArrowLeft className="w-4 h-4" />
                Back to Home
              </Button>
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
