import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { CheckCircle, Clock, Loader2, Mail, MapPin, Phone } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";
import { useActor } from "../hooks/useActor";

export default function Contact() {
  const { actor } = useActor();
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!actor) return;
    setLoading(true);
    try {
      await actor.submitContact(
        form.name,
        form.email,
        form.phone,
        form.subject,
        form.message,
      );
      setSuccess(true);
      toast.success("Message sent! We will get back to you shortly.");
      setForm({ name: "", email: "", phone: "", subject: "", message: "" });
    } catch {
      toast.error("Failed to send message. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="pt-[104px] md:pt-[88px]">
      <div className="page-header">
        <div className="max-w-4xl mx-auto">
          <h1 className="font-display text-4xl md:text-5xl font-bold mb-4">
            Contact Us
          </h1>
          <div className="w-16 h-1 bg-gold mx-auto mb-4" />
          <p className="font-body text-white/80 text-lg">
            We&apos;re here to help. Reach out to our team any time.
          </p>
        </div>
      </div>

      {/* Contact cards */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {[
              {
                icon: Phone,
                title: "Manager",
                info: "0788801417",
                sub: "Call or WhatsApp",
                href: "tel:0788801417",
                color: "bg-blue-50 text-blue-600",
              },
              {
                icon: Phone,
                title: "Chairman",
                info: "0772604149",
                sub: "Call for governance",
                href: "tel:0772604149",
                color: "bg-navy/10 text-primary",
              },
              {
                icon: Mail,
                title: "Email Us",
                info: "murukorosacco@gmail.com",
                sub: "We reply within 24hrs",
                href: "mailto:murukorosacco@gmail.com",
                color: "bg-green-50 text-green-600",
              },
              {
                icon: MapPin,
                title: "Our Office",
                info: "Murukoro, Butare",
                sub: "Muko, Rubanda District",
                href: "#map",
                color: "bg-orange-50 text-orange-600",
              },
            ].map((c, i) => (
              <motion.a
                key={c.title}
                href={c.href}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="block bg-white border border-border rounded-2xl p-6 shadow-card card-hover text-center"
                data-ocid={`contact.item.${i + 1}`}
              >
                <div
                  className={`w-14 h-14 rounded-full ${c.color} flex items-center justify-center mx-auto mb-4`}
                >
                  <c.icon size={24} />
                </div>
                <h3 className="font-display font-bold text-lg mb-1">
                  {c.title}
                </h3>
                <p className="font-body font-medium text-foreground text-sm break-all">
                  {c.info}
                </p>
                <p className="font-body text-muted-foreground text-xs">
                  {c.sub}
                </p>
              </motion.a>
            ))}
          </div>

          {/* Form + Map */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            {/* Form */}
            <div>
              <h2 className="section-title mb-3">Send Us a Message</h2>
              <div className="w-16 h-1 bg-gold mb-8" />
              {success ? (
                <div
                  className="text-center py-12 bg-green-50 rounded-2xl border border-green-200"
                  data-ocid="contact.success_state"
                >
                  <CheckCircle
                    size={48}
                    className="text-green-600 mx-auto mb-4"
                  />
                  <h3 className="font-display text-xl font-bold text-green-800 mb-2">
                    Message Sent!
                  </h3>
                  <p className="font-body text-green-700">
                    We will respond within 24 hours.
                  </p>
                  <button
                    type="button"
                    className="mt-6 btn-navy"
                    onClick={() => setSuccess(false)}
                    data-ocid="contact.secondary_button"
                  >
                    Send Another
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="c-name" className="font-body">
                        Full Name *
                      </Label>
                      <Input
                        id="c-name"
                        required
                        value={form.name}
                        onChange={(e) =>
                          setForm((p) => ({ ...p, name: e.target.value }))
                        }
                        placeholder="Your full name"
                        data-ocid="contact.input"
                      />
                    </div>
                    <div>
                      <Label htmlFor="c-email" className="font-body">
                        Email *
                      </Label>
                      <Input
                        id="c-email"
                        type="email"
                        required
                        value={form.email}
                        onChange={(e) =>
                          setForm((p) => ({ ...p, email: e.target.value }))
                        }
                        placeholder="your@email.com"
                        data-ocid="contact.input"
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="c-phone" className="font-body">
                        Phone
                      </Label>
                      <Input
                        id="c-phone"
                        value={form.phone}
                        onChange={(e) =>
                          setForm((p) => ({ ...p, phone: e.target.value }))
                        }
                        placeholder="0788000000"
                        data-ocid="contact.input"
                      />
                    </div>
                    <div>
                      <Label htmlFor="c-subject" className="font-body">
                        Subject *
                      </Label>
                      <Input
                        id="c-subject"
                        required
                        value={form.subject}
                        onChange={(e) =>
                          setForm((p) => ({ ...p, subject: e.target.value }))
                        }
                        placeholder="Loan enquiry / Membership..."
                        data-ocid="contact.input"
                      />
                    </div>
                  </div>
                  <div>
                    <Label htmlFor="c-msg" className="font-body">
                      Message *
                    </Label>
                    <Textarea
                      id="c-msg"
                      required
                      value={form.message}
                      onChange={(e) =>
                        setForm((p) => ({ ...p, message: e.target.value }))
                      }
                      placeholder="How can we help you?"
                      rows={5}
                      data-ocid="contact.textarea"
                    />
                  </div>
                  <Button
                    type="submit"
                    disabled={loading}
                    className="w-full btn-navy"
                    data-ocid="contact.submit_button"
                  >
                    {loading ? (
                      <>
                        <Loader2 size={16} className="animate-spin mr-2" />
                        Sending...
                      </>
                    ) : (
                      "Send Message"
                    )}
                  </Button>
                </form>
              )}
            </div>

            {/* Map placeholder + hours */}
            <div>
              <h2 className="section-title mb-3">Find Us</h2>
              <div className="w-16 h-1 bg-gold mb-8" />
              <div
                id="map"
                className="bg-primary/5 border-2 border-primary/20 rounded-2xl p-8 text-center mb-6"
              >
                <MapPin size={48} className="text-primary mx-auto mb-4" />
                <h3 className="font-display font-bold text-xl mb-2">
                  MURUKORO SACCO Office
                </h3>
                <p className="font-body text-muted-foreground">
                  Murukoro, Butare
                  <br />
                  Muko Sector, Rubanda District
                  <br />
                  Western Province, Rwanda
                </p>
                <div className="mt-4 inline-block bg-primary text-white text-sm px-4 py-2 rounded-full font-body">
                  Reg No: 10203/RC5
                </div>
              </div>
              <div className="bg-muted rounded-2xl p-6">
                <div className="flex items-center gap-2 mb-4">
                  <Clock size={20} className="text-primary" />
                  <h3 className="font-display font-bold text-lg">
                    Office Hours
                  </h3>
                </div>
                <div className="space-y-2 font-body text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">
                      Monday – Friday
                    </span>
                    <span className="font-semibold">8:00 AM – 5:00 PM</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Saturday</span>
                    <span className="font-semibold">9:00 AM – 1:00 PM</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">
                      Sunday &amp; Public Holidays
                    </span>
                    <span className="font-semibold text-red-500">Closed</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
