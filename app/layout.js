import { Inter } from "next/font/google";
import "./globals.css";
import { ClerkProvider } from "@clerk/nextjs";
import { Toaster } from "sonner";
import Header from "@/components/header";
import { dark } from "@clerk/themes";
import { ThemeProvider } from "@/components/theme-provider";

const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  title: "Doctors Appointment App",
  description: "Connect with doctors anytime, anywhere",
};

export default function RootLayout({ children }) {
  return (
    <ClerkProvider
      appearance={{
        baseTheme: dark,
      }}
    >
      <html lang="en" suppressHydrationWarning>
        <head>
          <link rel="icon" href="/logo.png" sizes="any" />
        </head>
        <body className={`${inter.className}`}>
          <ThemeProvider
            attribute="class"
            defaultTheme="dark"
            enableSystem
            disableTransitionOnChange
          >
            <Header />
            <main className="min-h-screen">{children}</main>
            <Toaster richColors />

            <footer
              style={{ backgroundColor: "#1A2B28" }}
              className=" text-gray-300 py-10"
            >
              <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-8">
                {/* Column 1: Logo/Name */}
                <div>
                  <h2 className="text-xl font-bold text-white">MedCare</h2>
                  <p className="mt-2 text-sm">
                    Empowering healthcare with technology.
                  </p>
                </div>

                {/* Column 2: Navigation */}
                <div>
                  <h3 className="text-sm font-semibold uppercase mb-4 text-white">
                    Navigation
                  </h3>
                  <ul className="space-y-2 text-sm">
                    <li>
                      <a href="/" className="hover:underline">
                        Home
                      </a>
                    </li>
                    <li>
                      <a href="/about" className="hover:underline">
                        About Us
                      </a>
                    </li>
                    <li>
                      <a href="/doctors" className="hover:underline">
                        Find Doctors
                      </a>
                    </li>
                    <li>
                      <a href="/contact" className="hover:underline">
                        Contact
                      </a>
                    </li>
                  </ul>
                </div>

                {/* Column 3: Support */}
                <div>
                  <h3 className="text-sm font-semibold uppercase mb-4 text-white">
                    Support
                  </h3>
                  <ul className="space-y-2 text-sm">
                    <li>
                      <a href="/faq" className="hover:underline">
                        FAQ
                      </a>
                    </li>
                    <li>
                      <a href="/terms" className="hover:underline">
                        Terms of Service
                      </a>
                    </li>
                    <li>
                      <a href="/privacy" className="hover:underline">
                        Privacy Policy
                      </a>
                    </li>
                  </ul>
                </div>

                {/* Column 4: Social (optional) */}
                <div>
                  <h3 className="text-sm font-semibold uppercase mb-4 text-white">
                    Follow Us
                  </h3>
                  <div className="flex space-x-4">
                    <a href="#" className="hover:text-white">
                      Facebook
                    </a>
                    <a href="#" className="hover:text-white">
                      Twitter
                    </a>
                    <a href="#" className="hover:text-white">
                      Instagram
                    </a>
                  </div>
                </div>
              </div>

              <div className="mt-10 text-center text-sm text-gray-500">
                © {new Date().getFullYear()} MedCare. All rights reserved.
              </div>
            </footer>
          </ThemeProvider>
        </body>
      </html>
    </ClerkProvider>
  );
}
