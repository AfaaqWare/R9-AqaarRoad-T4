import ContactImage from "@/modules/guest/contact/atoms/ContactImage";
import ContactLocation from "@/modules/guest/contact/atoms/ContactLocation";
import ContactForm from "@/modules/guest/contact/molecules/ContactForm";
import ContactUs from "@/modules/guest/contact/molecules/ContactUs";

export default function ContactPage() {
  return (
    <div>
      <div>
        <ContactImage />
        <ContactForm />
        <ContactUs />
        <ContactLocation />
      </div>
    </div>
  );
}
