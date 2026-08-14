import { useState } from "react";

const ContactForm = () => {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        company: "",
        service: "",
        budget: "",
        message: "",
    });

    const handleChange = (event) => {
        setFormData({
            ...formData,
            [event.target.name]: event.target.value,
        });
    };

    const handleSubmit = (event) => {
        event.preventDefault();

        console.log(formData);

        // Connect your backend/API here.
    };

    return (
        <form
            onSubmit={handleSubmit}
            className="rounded-3xl border border-base-300 bg-base-200 p-6 md:p-8"
        >
            <div className="grid gap-6 md:grid-cols-2">
                <label className="form-control">
                    <span className="mb-2 font-medium">Name</span>
                    <input
                        type="text"
                        name="name"
                        placeholder="Your name"
                        value={formData.name}
                        onChange={handleChange}
                        className="input input-bordered w-full"
                        required
                    />
                </label>

                <label className="form-control">
                    <span className="mb-2 font-medium">Email</span>
                    <input
                        type="email"
                        name="email"
                        placeholder="you@example.com"
                        value={formData.email}
                        onChange={handleChange}
                        className="input input-bordered w-full"
                        required
                    />
                </label>

                <label className="form-control">
                    <span className="mb-2 font-medium">Company</span>
                    <input
                        type="text"
                        name="company"
                        placeholder="Company name"
                        value={formData.company}
                        onChange={handleChange}
                        className="input input-bordered w-full"
                    />
                </label>

                <label className="form-control">
                    <span className="mb-2 font-medium">Service</span>

                    <select
                        name="service"
                        value={formData.service}
                        onChange={handleChange}
                        className="select select-bordered w-full"
                    >
                        <option value="">Select service</option>
                        <option value="seo">SEO</option>
                        <option value="local-seo">Local SEO</option>
                        <option value="technical-seo">Technical SEO</option>
                        <option value="google-ads">Google Ads</option>
                        <option value="meta-ads">Meta Ads</option>
                        <option value="other">Other</option>
                    </select>
                </label>

                <label className="form-control md:col-span-2">
                    <span className="mb-2 font-medium">Budget</span>

                    <select
                        name="budget"
                        value={formData.budget}
                        onChange={handleChange}
                        className="select select-bordered w-full"
                    >
                        <option value="">Select budget</option>
                        <option value="500-1000">$500 - $1,000</option>
                        <option value="1000-2500">$1,000 - $2,500</option>
                        <option value="2500-5000">$2,500 - $5,000</option>
                        <option value="5000+">$5,000+</option>
                    </select>
                </label>

                <label className="form-control md:col-span-2">
                    <span className="mb-2 font-medium">Project Details</span>

                    <textarea
                        name="message"
                        rows="6"
                        placeholder="Tell me about your project..."
                        value={formData.message}
                        onChange={handleChange}
                        className="textarea textarea-bordered w-full"
                        required
                    />
                </label>
            </div>

            <button
                type="submit"
                className="btn btn-primary mt-6 w-full rounded-full"
            >
                Send Message
            </button>
        </form>
    );
};

export default ContactForm;