import SectionTitle from "@/components/site/SectionTitle";

const ContactMap = () => (
  <section className="bg-grid py-[50px]">
    <div className="mx-auto max-w-[1200px] px-5">
      <SectionTitle>Find Us</SectionTitle>
      <p className="mx-auto mb-8 mt-4 max-w-[640px] text-center font-body text-[15px] font-light text-muted-foreground">
        Visit our ashram in the sacred land of Vrindavan for an immersive spiritual experience.
      </p>
      <div className="overflow-hidden rounded-[5px] border border-saffron bg-card p-2.5">
        <iframe
          title="Vrindavan Ashram Location"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d56616.65877879948!2d77.65!3d27.58!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39736f2b7b1a3e0d%3A0x4b0dce7da9f0d39a!2sVrindavan%2C%20Uttar%20Pradesh!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
          className="w-full h-[400px] border-0"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
        />
      </div>
    </div>
  </section>
);

export default ContactMap;
