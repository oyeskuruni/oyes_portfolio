import { Mail, MapPin, MessageCircle } from "lucide-react";

const ContactInfo = () => {
    return (
        <div>
            <h3 className="text-3xl font-bold">
                Let's discuss your project.
            </h3>

            <p className="mt-5 leading-8 text-base-content/60">
                Whether you need an SEO audit, Local SEO strategy, Google Business
                Profile optimization, or a complete digital marketing strategy,
                I'd love to hear about your goals.
            </p>

            <div className="mt-10 space-y-6">
                <div className="flex gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                        <Mail size={22} />
                    </div>

                    <div>
                        <p className="font-semibold">Email</p>
                        <p className="text-base-content/60">
                            hello@yourdomain.com
                        </p>
                    </div>
                </div>

                <div className="flex gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                        <MessageCircle size={22} />
                    </div>

                    <div>
                        <p className="font-semibold">WhatsApp</p>
                        <p className="text-base-content/60">
                            +880 1XXXXXXXXX
                        </p>
                    </div>
                </div>

                <div className="flex gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                        <MapPin size={22} />
                    </div>

                    <div>
                        <p className="font-semibold">Location</p>
                        <p className="text-base-content/60">
                            Bangladesh · Working Worldwide
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ContactInfo;